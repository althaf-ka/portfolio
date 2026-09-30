import {
  ArrowUpRightIcon,
  GitMergeIcon,
} from "@phosphor-icons/react/dist/ssr";

import { Section } from "@/components/common/section";
import { getLatestMergedPullRequests } from "@/lib/github/pull-requests";

const mergeDateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export async function OpenSource() {
  const pullRequests = await getLatestMergedPullRequests();
  if (pullRequests.length === 0) return null;

  return (
    <Section id="open-source" title="Open source contributions" className="pt-0 sm:pt-0">
      <ul className="divide-y divide-border">
        {pullRequests.map((pullRequest) => (
          <li key={pullRequest.url} className="group/row">
            <a
              href={pullRequest.url}
              target="_blank"
              rel="noopener noreferrer"
              data-feedback="navigation"
              className="group flex items-center gap-3 rounded-sm py-3.5 transition-colors hover:bg-muted/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring group-first/row:pt-0 group-last/row:pb-0 motion-reduce:transition-none"
            >
              <GitMergeIcon
                className="size-4 shrink-0 text-merged"
                weight="bold"
                aria-hidden="true"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-sm leading-5 font-medium break-words group-hover:underline underline-offset-4">
                  {pullRequest.title}
                </span>
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                  <span className="break-all">
                    {pullRequest.repository} #{pullRequest.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Merged{" "}
                    <time dateTime={pullRequest.mergedAt}>
                      {mergeDateFormatter.format(new Date(pullRequest.mergedAt))}
                    </time>
                  </span>
                </span>
              </div>
              <ArrowUpRightIcon
                className="size-4 shrink-0 text-muted-foreground group-hover:text-merged"
                aria-hidden="true"
              />
              <span className="sr-only">Opens in a new tab</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
