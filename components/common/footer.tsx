import Link from "next/link";
import { githubConfig } from "@/config/github";
import { profileConfig } from "@/config/profile";

const linkStyle = "inline-flex min-h-9 items-center underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground";
const linkedInUrl = profileConfig.socials.find(({ icon }) => icon === "linkedin")?.url;

export function Footer() {
  return (
    <footer className="mt-8 flex flex-col gap-2 border-t border-border/40 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} {profileConfig.name}</p>
      <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
        <a href={`mailto:${profileConfig.email}`} className={linkStyle}>Email</a>
        <a href={githubConfig.profileUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)" className={linkStyle}>GitHub</a>
        <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)" className={linkStyle}>LinkedIn</a>
        <Link href="/resume" className={linkStyle}>Resume</Link>
      </nav>
    </footer>
  );
}
