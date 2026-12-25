import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "@/config/projects";

const previewStyles = {
  blog: {
    background: "from-orange-100 via-rose-400 to-rose-950",
    accent: "text-rose-700",
    label: "Writing / Discovery",
  },
  payments: {
    background: "from-cyan-100 via-teal-400 to-teal-950",
    accent: "text-teal-700",
    label: "Payments / Business finance",
  },
  events: {
    background: "from-fuchsia-100 via-purple-400 to-purple-950",
    accent: "text-purple-700",
    label: "Events / Booking",
  },
  networking: {
    background: "from-lime-100 via-green-400 to-green-950",
    accent: "text-green-700",
    label: "Networking / Events",
  },
  brand: {
    background: "from-violet-100 via-violet-400 to-violet-950",
    accent: "text-violet-600",
    label: "Brand studio",
  },
  commerce: {
    background: "from-amber-100 via-amber-400 to-stone-800",
    accent: "text-amber-700",
    label: "Hardware / Supply",
  },
  feedback: {
    background: "from-sky-100 via-blue-400 to-indigo-950",
    accent: "text-blue-600",
    label: "A space for honest thoughts",
  },
  recovery: {
    background: "from-emerald-100 via-teal-500 to-slate-950",
    accent: "text-emerald-700",
    label: "Payment recovery / MCP",
  },
} satisfies Record<Project["preview"], { background: string; accent: string; label: string }>;

// Accents fade in; the screenshot lifts and its separate gradient drifts subtly.
// Fine-pointer hover is explicit so touch taps never leave a sticky hover state.
const reveal = "opacity-0 transition-opacity duration-200 group-focus-within/project:opacity-100 group-focus-within/project:duration-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover/project:opacity-100 [@media(hover:none)]:opacity-100 [@media(pointer:coarse)]:opacity-100";

export function ProjectPreview({ variant, title, screenshot }: {
  variant: Project["preview"];
  title: string;
  screenshot?: Project["screenshot"];
}) {
  const style = previewStyles[variant];

  return (
    <div className="relative isolate aspect-[16/10] overflow-hidden border-b">
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -inset-[8%] bg-linear-to-br transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:motion-safe:group-hover/project:translate-x-[2%] [@media(hover:hover)_and_(pointer:fine)]:motion-safe:group-hover/project:-translate-y-[2%] [@media(hover:hover)_and_(pointer:fine)]:motion-safe:group-hover/project:scale-[1.04]",
          style.background,
        )}
      />
      <span aria-hidden="true" className="absolute top-4 right-5 left-5 truncate text-[9px] leading-4 font-semibold tracking-widest text-slate-900 uppercase">
        {style.label}
      </span>
      <div
        data-project-screen
        className="absolute top-[max(16%,2.75rem)] left-[4%] aspect-[16/10] w-[108%] overflow-hidden border-4 border-white/40 bg-background bg-clip-padding shadow-2xl shadow-black/25 transition-transform duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:motion-safe:group-hover/project:-translate-y-1.5"
      >
        {screenshot ? (
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            fill
            sizes="(max-width: 639px) 92vw, 350px"
            className="object-contain object-top"
          />
        ) : (
          <div className="flex h-[65%] flex-col items-center justify-center gap-2 bg-muted px-6 text-center">
            <span className="text-sm font-medium text-foreground">{title}</span>
            <span className="text-[10px] text-muted-foreground">App screenshot needed</span>
          </div>
        )}
      </div>
      <div aria-hidden="true" className={cn("pointer-events-none absolute top-[max(32%,4rem)] right-5 bottom-5 left-5", style.accent, reveal)}>
        {variant === "brand" ? (
          <BrandAccent />
        ) : variant === "commerce" ? (
          <CommerceAccent />
        ) : variant === "feedback" ? (
          <FeedbackAccent />
        ) : variant === "recovery" ? (
          <RecoveryAccent />
        ) : (
          <div className="absolute right-0 bottom-0 border border-border bg-background px-2.5 py-2 text-foreground shadow-sm">
            <span className="font-mono text-[9px]">{style.label}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function BrandAccent() {
  return (
    <>
      <div className="absolute inset-0 border border-current/70">
        <span className="absolute top-2 left-2 bg-violet-600 px-1.5 py-0.5 font-mono text-[8px] leading-3 text-white">QuickLogo</span>
        {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((position) => (
          <span key={position} className={cn("absolute size-1.5 border border-current bg-white", position)} />
        ))}
      </div>
    </>
  );
}

function CommerceAccent() {
  return (
    <div className="absolute right-0 bottom-0 flex items-center gap-2 border border-amber-900/15 bg-amber-50 px-2.5 py-2 shadow-sm">
      <span className="flex h-4 items-stretch gap-0.5" aria-hidden="true">
        <span className="w-0.5 bg-current" /><span className="w-px bg-current" /><span className="w-1 bg-current" /><span className="w-px bg-current" /><span className="w-0.5 bg-current" />
      </span>
      <span className="font-mono text-[9px]">Hardware / Supply</span>
    </div>
  );
}

function FeedbackAccent() {
  return (
    <div className="absolute right-0 bottom-0 flex items-center gap-2 border border-blue-200 bg-white px-2.5 py-2 shadow-sm">
      <span className="flex gap-0.5">
        <span className="size-1 rounded-full bg-blue-400" />
        <span className="size-1 rounded-full bg-blue-400" />
        <span className="size-1 rounded-full bg-blue-400" />
      </span>
      <span className="font-mono text-[9px]">Anonymous</span>
    </div>
  );
}

function RecoveryAccent() {
  return (
    <div className="absolute right-0 bottom-0 flex items-center gap-2 border border-emerald-900/15 bg-emerald-50 px-2.5 py-2 shadow-sm">
      <span aria-hidden="true" className="font-mono text-[9px]">
        investigate → approve → recover
      </span>
    </div>
  );
}
