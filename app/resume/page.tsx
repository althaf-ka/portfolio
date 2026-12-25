import type { Metadata } from "next";
import { ArrowUpRightIcon, DownloadSimpleIcon, FilePdfIcon } from "@phosphor-icons/react/dist/ssr";
import { buttonVariants } from "@/components/ui/button";
import { ResumePreview } from "@/components/resume-preview";
import { SOCIAL_IMAGE } from "@/config/site";

const resumeUrl = "/assets/resume.pdf";
const description = "View and download Althaf K.A's resume.";

export const metadata: Metadata = {
  title: "Resume",
  description,
  alternates: { canonical: "/resume" },
  openGraph: {
    title: "Resume | Althaf K.A",
    description,
    url: "/resume",
    siteName: "Althaf K.A",
    locale: "en_US",
    images: [SOCIAL_IMAGE],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume | Althaf K.A",
    description,
    images: [SOCIAL_IMAGE],
  },
};

export default function ResumePage() {
  return (
    <>
      <header className="flex flex-col gap-3 py-8 sm:py-10">
        <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Professional background
        </p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Resume</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          My experience, technical skills, and selected projects. View the resume below or download a copy.
        </p>
      </header>
      <section aria-label="Resume document" className="overflow-hidden border border-border bg-muted/30">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-background px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <FilePdfIcon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
            <div className="flex flex-col gap-0.5">
              <p className="text-xs font-medium">Althaf K.A</p>
              <p className="text-[11px] text-muted-foreground">Resume · PDF</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "ghost", size: "lg" })} aria-label="Open resume PDF in a new tab">
            Open PDF
            <ArrowUpRightIcon aria-hidden="true" className="size-4" />
          </a>
          <a href={resumeUrl} download="Althaf-KA-Resume.pdf" className={buttonVariants({ size: "lg" })}>
            <DownloadSimpleIcon aria-hidden="true" className="size-4" />
            Download
          </a>
          </div>
        </div>
        <ResumePreview src={resumeUrl} />
      </section>
      <p className="py-4 text-center text-xs leading-5 text-muted-foreground">
        Having trouble viewing the resume?{" "}
        <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4">
          Open the PDF in a new tab.
        </a>
      </p>
    </>
  );
}
