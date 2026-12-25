export interface SavedMergedPullRequest {
  repository: string;
  number: number;
  title: string;
  mergedAt: string;
}

export const openSourceConfig = {
  displayLimit: 3,
  excludedRepositories: ["madhavbiju/ParkTrack", "JetBrains/swot"],
} as const;

// Used only when GitHub discovery fails. This list does not control live results.
// Verified public contributions; builds do not rewrite this emergency snapshot.
export const fallbackMergedPullRequests: readonly SavedMergedPullRequest[] = [
  {
    repository: "madhavbiju/ParkTrack",
    number: 1,
    title: "fix(worker): provide accurate feedback for /remove command",
    mergedAt: "2026-07-30T07:34:54Z",
  },
  {
    repository: "dodopayments/dualmark",
    number: 58,
    title: "feat(actions): add composite verify action for AEO conformance (#17)",
    mergedAt: "2026-06-22T19:35:57Z",
  },
  {
    repository: "dodopayments/dualmark-verify-action",
    number: 1,
    title: "feat: add Dualmark Verify GitHub Action",
    mergedAt: "2026-06-22T13:29:17Z",
  },
  {
    repository: "dodopayments/context-mcp",
    number: 61,
    title: "fix: pass configured dimensions to OpenAI embedding API",
    mergedAt: "2026-06-02T14:51:32Z",
  },
];
