"use client";

import { useState } from "react";
import { FileText, Menu, MessageSquare, Terminal } from "lucide-react";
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
  { label: "Experience", href: "#experience" },
  { label: "Systems", href: "#systems" },
  { label: "Notes", href: "#notes" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { openAskAI } = useAskAI();
  const { personal } = PORTFOLIO_DATA;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <a
            href="#hero"
            className="flex items-center gap-2.5 rounded-md text-sm font-medium tracking-tight text-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <span className="flex size-8 items-center justify-center rounded-md border border-border bg-card text-primary">
              <Terminal className="size-4" />
            </span>
            <span className="font-mono text-xs sm:text-sm">
              ashish<span className="text-primary">.dev</span>
            </span>
          </a>

          <span className="hidden items-center gap-1.5 border-l border-border pl-4 font-mono text-[11px] text-muted-foreground xl:inline-flex">
            <span className="inline-block size-1.5 rounded-full bg-primary" />
            New Delhi, India • IST
          </span>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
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

          <Button
            nativeButton={false}
            variant="outline"
            size="sm"
            className="border-border bg-card font-mono text-xs text-foreground hover:bg-muted"
            render={
              <a
                href={personal.contact.resumePath}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <FileText className="size-3.5 text-primary" />
            Resume
          </Button>

          <ThemeToggle />

          <Button
            variant="outline"
            size="sm"
            onClick={() => openAskAI()}
            className="border-primary/40 bg-primary/10 font-mono text-xs text-primary hover:bg-primary/15"
          >
            <MessageSquare className="size-3.5" />
            Ask AI
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />

          <Button
            variant="outline"
            size="xs"
            onClick={() => openAskAI()}
            className="border-primary/40 bg-primary/10 font-mono text-[11px] text-primary"
          >
            <MessageSquare className="size-3" />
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
                <SheetTitle className="font-mono text-sm text-primary">
                  {"ashish.dev // navigation"}
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1 px-4 py-2">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2.5 text-sm text-foreground/85 transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
                  <Button
                    nativeButton={false}
                    variant="outline"
                    className="w-full justify-start border-border bg-background font-mono text-xs"
                    render={
                      <a
                        href={personal.contact.resumePath}
                        download="Ashish_Kumar_Resume.pdf"
                      />
                    }
                  >
                    <FileText className="size-4 text-primary" />
                    Download Resume
                  </Button>
                  <div className="grid grid-cols-2 gap-2">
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
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
