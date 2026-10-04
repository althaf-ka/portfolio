import {
  AstroIcon,
  AwsS3,
  BashIcon,
  Bun,
  CloudflareIcon,
  CloudflareWorkersIcon,
  DockerIcon,
  FirebaseIcon,
  GitIcon,
  GithubActions,
  Hono,
  Javascript,
  McpIcon,
  MongodbIcon,
  Mysql,
  Nestjs,
  NextjsIcon,
  NodejsIcon,
  Php,
  Pnpm,
  Postgresql,
  RedisIcon,
  TailwindIcon,
  Tauri,
  Trpc,
  TurborepoIcon,
  TypescriptIcon,
  Vite,
  Vitest,
  Webhooks,
  _React as ReactIcon,
} from "@dev.icons/react";
import type { Icon, IconProps } from "@dev.icons/react";
import {
  DrizzleOrm,
  ExpoIcon,
  Express,
  GithubIcon,
  LinuxTux,
  Prisma,
} from "@dev.icons/react/mono";
import { createElement, forwardRef } from "react";

import { cn } from "@/lib/utils";

// Keep multicolor logos intact while adapting their dark details to the theme.
// Define wrappers once so every section sharing STACK gets the same correction.
function withThemeClasses(IconComponent: Icon, themeClasses: string): Icon {
  const ThemedIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) =>
    createElement(IconComponent, {
      ...props,
      ref,
      className: cn(themeClasses, props.className),
    }),
  );
  ThemedIcon.displayName = `Themed${IconComponent.displayName ?? "Icon"}`;
  return ThemedIcon;
}

const ThemedNextjsIcon = withThemeClasses(NextjsIcon, "dark:invert");
const ThemedAstroIcon = withThemeClasses(
  AstroIcon,
  "dark:[&_path[fill='#000']]:fill-current",
);
const ThemedTurborepoIcon = withThemeClasses(
  TurborepoIcon,
  "dark:[&_path[fill='#000']]:fill-current",
);
const ThemedPnpm = withThemeClasses(
  Pnpm,
  "dark:[&_path[fill='#4E4E4E']]:fill-current",
);
const ThemedWebhooks = withThemeClasses(
  Webhooks,
  "dark:[&_path[fill='#4B4B4B']]:fill-current dark:[&_path[fill='#4A4A4A']]:fill-current",
);

export const STACK = [
  // Core Languages & Frontend
  {
    name: "TypeScript",
    icon: TypescriptIcon,
  },
  {
    name: "JavaScript",
    icon: Javascript,
  },
  {
    name: "React",
    icon: ReactIcon,
  },
  {
    name: "Next.js",
    icon: ThemedNextjsIcon,
  },
  {
    name: "Astro",
    icon: ThemedAstroIcon,
  },
  {
    name: "Tailwind CSS",
    icon: TailwindIcon,
  },

  // Cross-Platform & Desktop / Mobile
  {
    name: "Expo",
    icon: ExpoIcon,
  },
  {
    name: "Tauri",
    icon: Tauri,
  },

  // Backend & Runtimes & Frameworks
  {
    name: "Node.js",
    icon: NodejsIcon,
  },
  {
    name: "Bun",
    icon: Bun,
  },
  {
    name: "Hono",
    icon: Hono,
  },
  {
    name: "Express",
    icon: Express,
  },
  {
    name: "NestJS",
    icon: Nestjs,
  },
  {
    name: "tRPC",
    icon: Trpc,
  },
  {
    name: "PHP",
    icon: Php,
  },

  // Databases, ORMs & BaaS
  {
    name: "PostgreSQL",
    icon: Postgresql,
  },
  {
    name: "MySQL",
    icon: Mysql,
  },
  {
    name: "MongoDB",
    icon: MongodbIcon,
  },
  {
    name: "Redis",
    icon: RedisIcon,
  },
  {
    name: "Prisma",
    icon: Prisma,
  },
  {
    name: "Drizzle ORM",
    icon: DrizzleOrm,
  },
  {
    name: "Firebase",
    icon: FirebaseIcon,
  },

  // Cloud, Infrastructure & DevOps
  {
    name: "Docker",
    icon: DockerIcon,
  },
  {
    name: "Cloudflare",
    icon: CloudflareIcon,
  },
  {
    name: "Cloudflare Workers",
    icon: CloudflareWorkersIcon,
  },
  {
    name: "AWS S3",
    icon: AwsS3,
  },
  {
    name: "Linux",
    icon: LinuxTux,
  },
  {
    name: "Bash",
    icon: BashIcon,
  },
  {
    name: "Git",
    icon: GitIcon,
  },
  {
    name: "GitHub",
    icon: GithubIcon,
  },
  {
    name: "GitHub Actions",
    icon: GithubActions,
  },

  // Tooling, Testing & Ecosystem
  {
    name: "Vite",
    icon: Vite,
  },
  {
    name: "Vitest",
    icon: Vitest,
  },
  {
    name: "Turborepo",
    icon: ThemedTurborepoIcon,
  },
  {
    name: "pnpm",
    icon: ThemedPnpm,
  },
  {
    name: "Webhooks",
    icon: ThemedWebhooks,
  },
  {
    name: "Model Context Protocol",
    icon: McpIcon,
  },
] as const;
