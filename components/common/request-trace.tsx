"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { navbar_config } from "@/config/navbar";

const subscribe = () => () => {};

// "/project/abc" and "/projcts" both lead to "/projects"; anything else goes home.
function closestPage(path: string) {
  const segment = path.split("/")[1]?.toLowerCase() ?? "";
  return (
    navbar_config.find(({ href }) => href !== "/" && segment.startsWith(href.slice(1, 5))) ??
    navbar_config[0]
  );
}

/** Shows the address that failed. One 404.html serves every URL, so it is read in the browser. */
export function RequestTrace() {
  const path = useSyncExternalStore(subscribe, () => window.location.pathname, () => "/…");
  const suggestion = closestPage(path);

  const rows = [
    { step: "Request", detail: `GET ${path}`, result: "Received" },
    { step: "Edge", detail: "Cloudflare Pages", result: "Reached" },
    { step: "Router", detail: `${navbar_config.length} pages checked`, result: "No match" },
  ];

  return (
    <section aria-label="Request trace" className="border border-border text-xs">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-3">
        <h2 className="font-medium">Request trace</h2>
        <span className="font-mono text-destructive">404 Not Found</span>
      </div>
      <dl className="divide-y divide-border font-mono leading-5">
        {rows.map(({ step, detail, result }) => (
          <div key={step} className="flex gap-3 px-4 py-2.5">
            <dt className="w-16 shrink-0 text-muted-foreground sm:w-24">{step}</dt>
            <dd className="line-clamp-2 min-w-0 flex-1 break-all">{detail}</dd>
            <dd className="shrink-0 text-muted-foreground">{result}</dd>
          </div>
        ))}
        <div className="flex gap-3 px-4 py-2.5">
          <dt className="w-16 shrink-0 text-muted-foreground sm:w-24">Recovery</dt>
          <dd className="min-w-0 flex-1">
            Try{" "}
            <Link
              href={suggestion.href}
              className="underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {suggestion.title}
            </Link>
          </dd>
          <dd className="shrink-0 text-muted-foreground">
            {suggestion.href === "/" ? "Fallback" : "Closest page"}
          </dd>
        </div>
      </dl>
    </section>
  );
}
