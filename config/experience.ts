export type Experience = {
  id: string;
  title: string;
  organization: string;
  location: string;
  startDate: string;
  startLabel: string;
  endLabel?: string;
  highlights: string[];
  technologies: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    id: "freelance",
    title: "Freelance Full Stack Engineer",
    organization: "Self-employed",
    location: "Remote",
    startDate: "2023-09",
    startLabel: "Sep 2023",
    endLabel: "Present",
    highlights: [
      "Build web applications for direct clients and agencies, translating business requirements into working software.",
      "Develop responsive interfaces, backend APIs, and databases for customer-facing applications and internal tools.",
      "Implement authentication, role-based access, and business workflows such as inventory and order management.",
      "Collaborate with clients and agency teams to clarify requirements, deliver features, and support deployment.",
    ],
    technologies: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "NestJS",
      "PostgreSQL",
      "Cloudflare Workers",
    ],
  },
  {
    id: "open-source",
    title: "Open Source Contributor",
    organization: "Community contributions",
    location: "Remote",
    startDate: "2026-06",
    startLabel: "Jun 2026",
    highlights: [
      "Contributed bug fixes and developer tooling to existing open-source projects.",
      "Investigated issues and implemented changes that followed each project's architecture and conventions.",
      "Worked through pull requests and maintainer feedback to get contributions reviewed and merged.",
    ],
    technologies: ["TypeScript", "GitHub Actions"],
  },
];
