"use client";

import { useState } from "react";
import { Menu, Sparkles, Terminal } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAskAI } from "./PortfolioShell";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Overview", href: "#bento" },
  { label: "Systems", href: "#systems" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { openAskAI } = useAskAI();
  const { personal } = PORTFOLIO_DATA;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-sm font-medium tracking-tight text-foreground transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
        >
          <span className="flex size-8 items-center justify-center rounded-lg border border-emerald-500/35 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Terminal className="size-4" />
          </span>
          <span className="font-mono text-xs sm:text-sm">
            ashish<span className="text-emerald-600 dark:text-emerald-400">.dev</span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            nativeButton={false}
            variant="ghost"
            size="icon-sm"
            aria-label="GitHub profile"
            render={
              <a
                href={personal.contact.github}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <GithubIcon className="size-4" />
          </Button>
          <Button
            nativeButton={false}
            variant="ghost"
            size="icon-sm"
            aria-label="LinkedIn profile"
            render={
              <a
                href={personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <LinkedinIcon className="size-4" />
          </Button>

          <ThemeToggle />

          <Button
            variant="outline"
            size="sm"
            onClick={() => openAskAI()}
            className="border-emerald-500/40 bg-emerald-500/10 font-mono text-xs text-emerald-700 hover:bg-emerald-500/20 hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-emerald-200"
          >
            <Sparkles className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            Ask AI
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />

          <Button
            variant="outline"
            size="xs"
            onClick={() => openAskAI()}
            className="border-emerald-500/40 bg-emerald-500/10 font-mono text-[11px] text-emerald-700 dark:text-emerald-300"
          >
            <Sparkles className="size-3" />
            Ask AI
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon-sm" aria-label="Open navigation menu" />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="border-border bg-card">
              <SheetHeader>
                <SheetTitle className="font-mono text-sm text-emerald-600 dark:text-emerald-400">
                  {"ashish.dev // navigation"}
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1 px-4 py-2">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm text-foreground/85 transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-4">
                  <Button
                    nativeButton={false}
                    variant="outline"
                    render={
                      <a
                        href={personal.contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <GithubIcon className="size-4" />
                    GitHub
                  </Button>
                  <Button
                    nativeButton={false}
                    variant="outline"
                    render={
                      <a
                        href={personal.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <LinkedinIcon className="size-4" />
                    LinkedIn
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
