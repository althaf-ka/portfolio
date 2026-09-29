export type Project = {
  slug: string;
  title: string;
  description: string;
  category: string;
  status?: string;
  technologies: string[];
  preview: "brand" | "commerce" | "feedback" | "recovery";
  // Use a real capture from public, e.g. /assets/projects/quicklogo.webp.
  screenshot?: { src: string; alt: string };
  links: {
    live?: string;
    // Omit for private repositories or projects without a public source link.
    github?: string;
  };
  featured: boolean;
};

// Project copy and links live here so cards and listing pages stay presentational.
export const PROJECTS: Project[] = [
  {
    slug: "quicklogo",
    title: "QuickLogo: AI Brand Identity Workspace",
    description:
      "An AI-powered product for generating, refining, editing, and organizing logos and reusable brand assets.",
    category: "Personal product",
    status: "In development",
    technologies: ["TypeScript", "React", "Hono", "PostgreSQL", "Cloudflare Workers"],
    preview: "brand",
    links: {
      live: "https://quicklogo.pages.dev/",
      github: "https://github.com/althaf-ka/quick-logo",
    },
    featured: true,
  },
  {
    slug: "hardware-shop",
    title: "Hardware Store Commerce Platform",
    description:
      "A client commerce platform with a Next.js storefront, separate admin application, inventory workflows, and role-based access.",
    category: "Client work",
    technologies: ["Next.js", "Hono", "Cloudflare Workers", "Turborepo"],
    preview: "commerce",
    links: {
      live: "https://nithyahardwares.vercel.app/",
    },
    featured: true,
  },
  {
    slug: "anonymous-feedback",
    title: "Anonymous Feedback Platform",
    description:
      "A framework-free PHP application with anonymous submissions, voting, moderation tools, and a custom MVC architecture.",
    category: "Full-stack application",
    technologies: ["PHP", "MySQL"],
    preview: "feedback",
    links: {
      live: "https://anonymousfeedback.gt.tc/",
      github: "https://github.com/althaf-ka/anonymous-feedback-system",
    },
    featured: true,
  },
  {
    slug: "commerce-ops-recovery-mcp",
    title: "Commerce Operations Recovery MCP",
    description:
      "A remote MCP server that investigates failed commerce webhooks and safely recovers eligible orders through approved, idempotent transactions.",
    category: "Developer infrastructure",
    technologies: [
      "TypeScript",
      "Hono",
      "Cloudflare Workers",
      "PostgreSQL",
      "Drizzle ORM",
      "Model Context Protocol",
    ],
    preview: "recovery",
    links: {
      live: "https://commerce-ops-recovery-mcp.demostore.workers.dev/",
      github: "https://github.com/althaf-ka/commerce-ops-recovery-mcp",
    },
    featured: true,
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter(({ featured }) => featured).slice(0, 4);
