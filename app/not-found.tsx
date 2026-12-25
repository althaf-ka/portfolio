import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import { RequestTrace } from "@/components/common/request-trace";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist.",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <>
      <header className="relative flex flex-col justify-center gap-3 py-8 sm:min-h-60 sm:pr-56">
        <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          404 · Page not found
        </p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Nothing is true. <br />
          Neither is this page.
        </h1>
        <p className="text-sm leading-6 text-muted-foreground">
          The link may be old, or the address may have a typo.
        </p>
        {/* The SVGs are masks, so the dots take the theme's text color. Each theme needs its own
            because the shading is inverted. */}
        <div
          aria-hidden="true"
          className="absolute right-6 bottom-0 hidden aspect-[74/93] h-52 bg-foreground mask-[url(/assets/404-light.svg)] mask-contain mask-bottom mask-no-repeat sm:block dark:mask-[url(/assets/404-dark.svg)]"
        />
      </header>
      <RequestTrace />
      <div className="mt-6 flex flex-wrap gap-3">
        <Button nativeButton={false} size="lg" className="px-4" render={<Link href="/" />}>
          <ArrowLeftIcon data-icon="inline-start" aria-hidden="true" />
          Back to home
        </Button>
        <Button
          nativeButton={false}
          variant="outline"
          size="lg"
          className="px-4"
          render={<Link href="/projects" />}
        >
          View projects
        </Button>
      </div>
    </>
  );
}
