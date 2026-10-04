"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { navbar_config } from "@/config/navbar";
import { SoundToggle } from "@/components/common/sound-toggle";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between py-3 sm:py-6 px-4 -mx-4 backdrop-blur-md bg-background/60 border-y border-border/40">
      <nav className="flex items-center gap-4 sm:gap-6 text-sm font-medium">
        {navbar_config.map((item, index) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={index}
              href={item.href}
              className={`transition-colors ${
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.title}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-1 sm:gap-3">
        <SoundToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}
