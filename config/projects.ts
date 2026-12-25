export type Project = {
  slug: string;
  title: string;
  description: string;
  highlights?: string[];
  category: string;
  status?: string;
  technologies: string[];
  preview: "brand" | "commerce" | "feedback" | "recovery" | "blog" | "payments" | "events" | "networking";
  // Use a real capture from public, e.g. /assets/projects/quicklogo.webp.
  screenshot?: { src: string; alt: string };
  links: {
    live?: string;
    // Omit for private repositories or projects without a public source link.
    github?: string;
    screenshots?: string;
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
    technologies: ["TypeScript", "React", "Hono", "Cloudflare D1", "Cloudflare Workers"],
    preview: "brand",
    screenshot: { src: "/assets/projects/quicklogo.webp", alt: "QuickLogo brand identity workspace" },
    links: {
      live: "https://quicklogo.pages.dev/",
      github: "https://github.com/althaf-ka/quick-logo",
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
      "Neon",
      "Model Context Protocol",
    ],
    preview: "recovery",
    screenshot: { src: "/assets/projects/commerce-mcp.webp", alt: "Commerce Operations Recovery MCP project overview" },
    links: {
      live: "https://commerce-ops-recovery-mcp.demostore.workers.dev/",
      github: "https://github.com/althaf-ka/commerce-ops-recovery-mcp",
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
    screenshot: { src: "/assets/projects/hardware.webp", alt: "Hardware store commerce platform" },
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
    screenshot: { src: "/assets/projects/anonymousfeedback.webp", alt: "Anonymous feedback platform" },
    links: {
      live: "https://anonymousfeedback.gt.tc/",
      github: "https://github.com/althaf-ka/anonymous-feedback-system",
    },
    featured: true,
  },
  {
    slug: "bump",
    title: "Bump: Event Networking Passport",
    description:
      "A mobile-first networking passport for in-person events. Attendees scan each other's QR codes, approve connections, and collect stamps matched to their interests and goals.",
    category: "Hackathon project",
    technologies: ["TypeScript", "React", "Hono", "Neon", "Cloudflare Workers"],
    preview: "networking",
    screenshot: { src: "/assets/projects/bump.webp", alt: "Bump event networking app sign-in screen" },
    links: {
      live: "https://app.getbump.workers.dev/",
      github: "https://github.com/althaf-ka/bump",
    },
    featured: false,
  },
  {
    slug: "myblog",
    title: "MyBlog: Full-Stack Publishing Platform",
    description:
      "Built a MERN blogging platform where writers publish rich-text stories and readers discover, appreciate, and save posts.",
    highlights: [
      "Rich-text editing with React Quill, image uploads, and topic-based discovery.",
      "JWT cookie authentication, Google sign-in, and editable user profiles.",
      "Post claps and custom reading lists for reader engagement.",
    ],
    category: "Full-stack application",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    preview: "blog",
    screenshot: { src: "/assets/projects/myblog.webp", alt: "MyBlog publishing platform" },
    links: {
      live: "https://my-blog-app-1kri.onrender.com/",
      github: "https://github.com/althaf-ka/MyBlog-App",
    },
    featured: false,
  },
  {
    slug: "payapp",
    title: "Payapp: Mobile Payments & Finance",
    description:
      "Built a mobile app for peer-to-peer payments, personal expense tracking, and business finance management.",
    highlights: [
      "QR payment workflows with Expo Camera and role-based onboarding.",
      "Expense categorization, monthly reports, and business transaction management.",
      "Sales reporting, profit tracking, and inventory management for businesses.",
      "Firebase Authentication, Firestore, offline persistence with AsyncStorage, and Zustand state management.",
    ],
    category: "Mobile application",
    technologies: ["React Native", "Expo", "Firebase"],
    preview: "payments",
    screenshot: { src: "/assets/projects/payapp.webp", alt: "Payapp mobile payments and finance application" },
    links: {
      screenshots: "https://drive.google.com/drive/folders/12AMkbuBSnPU3iWkgV3s1ku23vhDerfdA",
    },
    featured: false,
  },
  {
    slug: "evently",
    title: "Evently: Event Booking Platform",
    description:
      "Built an event booking app that connects event discovery and management with authenticated checkout and Stripe payments.",
    highlights: [
      "Dynamic event management, search, and categories for discovering events.",
      "Clerk authentication and Stripe checkout for event bookings.",
      "React Hook Form and Zod validation, Uploadthing uploads, and Mongoose data models.",
    ],
    category: "Full-stack application",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Stripe"],
    preview: "events",
    screenshot: { src: "/assets/projects/evently.webp", alt: "Evently event booking platform" },
    links: {
      live: "https://evently-2md4.onrender.com/",
      github: "https://github.com/althaf-ka/evently",
    },
    featured: false,
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter(({ featured }) => featured).slice(0, 4);
