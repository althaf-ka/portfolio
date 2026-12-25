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
  Java,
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
  SpringIcon,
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

// The icon package only has the modern Angular logo, not the AngularJS shield.
const AngularJsIcon: Icon = forwardRef<SVGSVGElement, IconProps>(
  ({ className, "aria-hidden": ariaHidden }, ref) =>
    createElement(
      "svg",
      { ref, className, "aria-hidden": ariaHidden, viewBox: "25 30 200 200" },
      createElement("path", { fill: "#DD0031", d: "M125 30 31.9 63.2l14.2 123.1L125 230l78.9-43.7 14.2-123.1z" }),
      createElement("path", { fill: "#C3002F", d: "M125 30v200l78.9-43.7 14.2-123.1z" }),
      createElement("path", { fill: "#FFF", d: "M125 52.1 66.8 182.6h21.7l11.7-29.2h49.4l11.7 29.2H183zm17 83.3h-34l17-40.9z" }),
    ),
);
AngularJsIcon.displayName = "AngularJsIcon";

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
  {
    name: "AngularJS",
    icon: AngularJsIcon,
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
  {
    name: "Java",
    icon: Java,
  },
  {
    name: "Spring MVC",
    icon: SpringIcon,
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
