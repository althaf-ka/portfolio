import type { Metadata } from "next";
import { ProjectGrid } from "@/components/projects/project-grid";
import { PROJECTS } from "@/config/projects";

const description =
  "Selected product, commerce, full-stack, and developer infrastructure projects built by Althaf K.A.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | Althaf K.A",
    description,
    url: "/projects",
    siteName: "Althaf K.A",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Althaf K.A — Full-Stack and Product Engineer",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Althaf K.A",
    description,
    images: [
      {
        url: "/twitter-image",
        width: 1200,
        height: 630,
        alt: "Althaf K.A — Full-Stack and Product Engineer",
      },
    ],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <header className="flex flex-col gap-3 py-8 sm:py-10">
        <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Selected work
        </p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Projects</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          Products and systems I have built across AI, commerce, full-stack web development,
          and cloud infrastructure.
        </p>
      </header>
      <section aria-label="All projects" className="pb-10">
        <ProjectGrid projects={PROJECTS} />
      </section>
    </>
  );
}
