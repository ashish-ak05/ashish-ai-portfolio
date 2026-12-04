"use client";

import { useSyncExternalStore } from "react";
import {
  ArrowDownRight,
  Clock,
  Download,
  ExternalLink,
  MapPin,
  MessageSquare,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { useAskAI } from "./PortfolioShell";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

function subscribeClock(onStoreChange: () => void) {
  const interval = setInterval(onStoreChange, 30_000);
  return () => clearInterval(interval);
}

function getFormattedIstTime(): string {
  // Minute-precision snapshot avoids rapid re-renders while staying live
  const now = new Date();
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(now);
}

function getServerSnapshot(): string {
  return "";
}

export function HeroSection() {
  const { openAskAI } = useAskAI();
  const { personal, experience, featuredSystems } = PORTFOLIO_DATA;
  const primaryEdu = personal.education[0];
  const latestExp = experience[0];

  const istTime = useSyncExternalStore(
    subscribeClock,
    getFormattedIstTime,
    getServerSnapshot
  );

  return (
    <section
      id="hero"
      className="relative scroll-mt-24 border-b border-border pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start">
        <div className="min-w-0 space-y-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <MapPin className="size-3.5 text-primary" />
              New Delhi, India • {istTime ? `${istTime} IST` : "IST"}
            </span>
            <span className="hidden text-border sm:inline">/</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5 text-primary" />
              Currently building / revising:{" "}
              <span className="font-medium text-foreground">
                {personal.currentFocus}
              </span>
            </span>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-xs font-medium tracking-wider text-primary uppercase">
              {personal.role}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl lg:leading-[1.1]">
              Ashish Kumar — Software Engineer building full-stack products &amp;
              practical AI systems.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              I completed my B.Tech in Computer Science Engineering from{" "}
              <span className="font-medium text-foreground">
                Bharati Vidyapeeth&apos;s College of Engineering, New Delhi
              </span>{" "}
              in May 2026 and recently interned at{" "}
              <span className="font-medium text-foreground">
                Solid State Physics Laboratory (DRDO)
              </span>
              . I enjoy building full-stack web software, database-backed APIs,
              and reliable AI tools.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              nativeButton={false}
              size="lg"
              className="bg-primary px-4 font-medium text-primary-foreground hover:bg-primary/90"
              render={<a href="#systems" />}
            >
              Explore System Architecture
              <ArrowDownRight className="size-4" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => openAskAI()}
              className="border-border bg-card px-4 font-medium text-foreground hover:border-primary/50 hover:bg-muted"
            >
              <MessageSquare className="size-4 text-primary" />
              Ask Ashish&apos;s AI
            </Button>

            <Button
              nativeButton={false}
              variant="outline"
              size="lg"
              className="border-border bg-card px-4 text-foreground hover:bg-muted"
              render={
                <a
                  href={personal.contact.resumePath}
                  download="Ashish_Kumar_Resume.pdf"
                />
              }
            >
              <Download className="size-4 text-primary" />
              Download Resume
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-muted-foreground">
            <a
              href={personal.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm text-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <GithubIcon className="size-3.5" />
              github.com/ashish-ak05
              <ExternalLink className="size-3 text-muted-foreground" />
            </a>
            <span className="text-border">/</span>
            <a
              href={personal.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm text-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <LinkedinIcon className="size-3.5 text-primary" />
              linkedin.com/in/ashish-ak05/
              <ExternalLink className="size-3 text-muted-foreground" />
            </a>
          </div>
        </div>

        <aside className="min-w-0 lg:col-span-5">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <span className="font-mono text-xs text-muted-foreground">
                status // current_snapshot
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-primary">
                <span className="inline-block size-1.5 rounded-full bg-primary" />
                {personal.availability}
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="rounded-lg border border-border bg-muted/40 p-3">
                <div className="text-[10px] tracking-wider text-muted-foreground uppercase">
                  Recent Internship
                </div>
                <div className="mt-1 text-sm font-medium text-foreground">
                  {latestExp.shortName} — {latestExp.role}
                </div>
                <div className="mt-0.5 text-muted-foreground">
                  {latestExp.period} • {latestExp.location}
                </div>
              </div>

              <div className="rounded-lg border border-border bg-muted/40 p-3">
                <div className="text-[10px] tracking-wider text-muted-foreground uppercase">
                  Education
                </div>
                <div className="mt-1 text-sm font-medium text-foreground">
                  {primaryEdu.degree}
                </div>
                <div className="mt-0.5 text-muted-foreground">
                  {primaryEdu.institution} ({primaryEdu.boardOrUniversity}) •{" "}
                  {primaryEdu.period}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <div className="rounded-lg border border-border bg-muted/40 p-2.5">
                  <div className="text-lg font-semibold text-primary">
                    {featuredSystems.length}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    Systems Built
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-muted/40 p-2.5">
                  <div className="text-lg font-semibold text-foreground">
                    200+
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    NSS Volunteers
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-muted/40 p-2.5">
                  <div className="text-lg font-semibold text-foreground">2</div>
                  <div className="text-[10px] text-muted-foreground">
                    Internships
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
