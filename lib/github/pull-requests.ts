import "server-only";

import { githubConfig } from "@/config/github";
import {
  fallbackMergedPullRequests,
  openSourceConfig,
  type SavedMergedPullRequest,
} from "@/config/open-source";

export interface MergedPullRequest extends SavedMergedPullRequest {
  url: string;
}

const PAGE_SIZE = 100;
const SEARCH_RESULT_LIMIT = 1_000;
const REPOSITORY_URL_PATTERN =
  /^https:\/\/api\.github\.com\/repos\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)$/;

class PullRequestMetadataError extends Error {}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parsePullRequest(value: unknown): MergedPullRequest {
  if (
    !isRecord(value) ||
    typeof value.number !== "number" ||
    !Number.isSafeInteger(value.number) ||
    value.number <= 0 ||
    typeof value.title !== "string" ||
    value.title.trim().length === 0 ||
    !isRecord(value.user) ||
    typeof value.user.login !== "string" ||
    value.user.login.toLowerCase() !== githubConfig.username.toLowerCase() ||
    typeof value.repository_url !== "string" ||
    !isRecord(value.pull_request) ||
    typeof value.pull_request.merged_at !== "string" ||
    !Number.isFinite(Date.parse(value.pull_request.merged_at))
  ) {
    throw new PullRequestMetadataError("Unexpected merged pull request metadata");
  }

  const repository = REPOSITORY_URL_PATTERN.exec(value.repository_url)?.[1];
  if (
    !repository ||
    repository.split("/")[0].toLowerCase() === githubConfig.username.toLowerCase()
  ) {
    throw new PullRequestMetadataError("Unexpected contribution repository");
  }

  const url = `https://github.com/${repository}/pull/${value.number}`;
  if (value.html_url !== url) {
    throw new PullRequestMetadataError("Unexpected pull request URL");
  }

  return {
    repository,
    number: value.number,
    url,
    title: value.title,
    mergedAt: value.pull_request.merged_at,
  };
}

function latestPullRequests(
  pullRequests: readonly MergedPullRequest[],
): MergedPullRequest[] {
  const excluded = new Set<string>(
    openSourceConfig.excludedRepositories.map((repository) => repository.toLowerCase()),
  );
  const eligible = pullRequests.filter(
    (pr) => !excluded.has(pr.repository.toLowerCase()),
  );
  const unique = new Map(eligible.map((pr) => [pr.url, pr]));
  return [...unique.values()]
    .sort((a, b) => Date.parse(b.mergedAt) - Date.parse(a.mergedAt))
    .slice(0, openSourceConfig.displayLimit);
}

export async function getLatestMergedPullRequests(): Promise<MergedPullRequest[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2026-03-10",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    // One deadline bounds the entire discovery, including pagination.
    const signal = AbortSignal.timeout(15_000);
    const pullRequests: MergedPullRequest[] = [];
    let totalCount = 0;

    for (let page = 1; ; page += 1) {
      const url = new URL("https://api.github.com/search/issues");
      url.searchParams.set(
        "q",
        [
          "is:pr is:merged is:public",
          `author:${githubConfig.username}`,
          `-user:${githubConfig.username}`,
          ...openSourceConfig.excludedRepositories.map((repository) => `-repo:${repository}`),
        ].join(" "),
      );
      url.searchParams.set("per_page", String(PAGE_SIZE));
      url.searchParams.set("page", String(page));
      url.searchParams.set("sort", "updated");
      url.searchParams.set("order", "desc");

      const response = await fetch(url, {
        headers,
        // Refresh even when the host restores Next's fetch cache between builds.
        cache: "no-store",
        signal,
      });
      if (!response.ok) {
        throw new PullRequestMetadataError(`GitHub returned HTTP ${response.status}`);
      }

      const payload: unknown = await response.json();
      if (
        !isRecord(payload) ||
        !Array.isArray(payload.items) ||
        typeof payload.total_count !== "number" ||
        !Number.isSafeInteger(payload.total_count) ||
        payload.total_count < 0 ||
        payload.incomplete_results !== false
      ) {
        throw new PullRequestMetadataError("Invalid or incomplete GitHub search");
      }

      if (page === 1) totalCount = payload.total_count;
      if (totalCount > SEARCH_RESULT_LIMIT) {
        throw new PullRequestMetadataError("GitHub search result limit exceeded");
      }

      pullRequests.push(...payload.items.map(parsePullRequest));
      if (page * PAGE_SIZE >= totalCount) break;
      if (payload.items.length === 0) {
        throw new PullRequestMetadataError("GitHub pagination ended early");
      }
    }

    // Search sorts by updates, not merges. Sort the full result by merge date.
    return latestPullRequests(pullRequests);
  } catch (error) {
    const reason =
      error instanceof PullRequestMetadataError
        ? error.message
        : error instanceof Error
          ? error.name
          : "Unknown error";
    console.warn(`[open-source] Using saved contributions (${reason}).`);

    return latestPullRequests(
      fallbackMergedPullRequests.map((pr) => ({
        ...pr,
        url: `https://github.com/${pr.repository}/pull/${pr.number}`,
      })),
    );
  }
}
