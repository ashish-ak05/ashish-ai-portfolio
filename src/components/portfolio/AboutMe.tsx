"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, MapPin, Sparkles, UserCheck } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MotionSection } from "./MotionSection";
import { useAskAI } from "./PortfolioShell";

const QUICK_HIGHLIGHTS = [
  "DRDO SSPL Intern",
  "B.Tech CSE '26",
  "Full-Stack & AI Systems",
] as const;

export function AboutMe() {
  const { personal } = PORTFOLIO_DATA;
  const { openAskAI } = useAskAI();
  const [imageError, setImageError] = useState(false);

  return (
    <MotionSection id="about" className="border-b border-border py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Card className="overflow-hidden border border-border bg-card/80 backdrop-blur-md ring-0 transition-colors hover:border-emerald-500/35">
          <CardContent className="p-6 sm:p-8 lg:p-10">
            <div className="grid items-center gap-8 md:grid-cols-12">
              {/* Portrait Frame */}
              <div className="flex justify-center md:col-span-4 md:justify-start">
                <div className="relative aspect-square w-56 overflow-hidden rounded-2xl border-2 border-emerald-500/40 bg-muted shadow-[0_0_36px_-10px_rgba(16,185,129,0.45)] sm:w-64 lg:w-72">
                  {!imageError ? (
                    <Image
                      src={personal.profileImagePath}
                      alt={personal.name}
                      fill
                      priority
                      sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 288px"
                      onError={() => setImageError(true)}
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex size-full flex-col items-center justify-center bg-gradient-to-br from-emerald-500/15 via-card to-cyan-500/15">
                      <span className="font-mono text-4xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
                        AK
                      </span>
                      <span className="mt-1 font-mono text-[11px] text-muted-foreground">
                        {personal.name}
                      </span>
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/45 to-transparent" />
                  <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-zinc-950/80 px-2.5 py-1 font-mono text-[10px] text-emerald-300 backdrop-blur-sm">
                    <span className="status-dot-emerald inline-block size-1.5 rounded-full" />
                    <span>ashish.dev</span>
                  </div>
                </div>
              </div>

              {/* Personal Engineering Summary */}
              <div className="space-y-5 md:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-emerald-600 uppercase dark:text-emerald-400">
                    <UserCheck className="size-3.5" />
                    <span>{"PROFILE // ABOUT_ME"}</span>
                  </div>

                  <Badge
                    variant="outline"
                    className="border-cyan-500/35 bg-cyan-500/10 font-mono text-[11px] text-cyan-800 dark:text-cyan-300"
                  >
                    <MapPin className="mr-1 size-3 text-cyan-600 dark:text-cyan-400" />
                    {personal.location}
                  </Badge>
                </div>

                <div className="space-y-3">
                  <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    Engineering Ownership From Schema to Shipped UI
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {personal.aboutSummary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {QUICK_HIGHLIGHTS.map((highlight) => (
                    <Badge
                      key={highlight}
                      variant="secondary"
                      className="border border-border bg-muted/60 px-2.5 py-1 font-mono text-[11px] text-foreground/90"
                    >
                      {highlight}
                    </Badge>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button
                    type="button"
                    onClick={() =>
                      openAskAI(
                        "Give me an overview of Ashish Kumar's background, DRDO experience, and core engineering strengths"
                      )
                    }
                    className="bg-emerald-600 font-mono text-xs font-medium text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
                  >
                    <Sparkles className="size-3.5" />
                    Ask Ashish&apos;s AI
                  </Button>

                  <Button
                    nativeButton={false}
                    variant="outline"
                    className="border-border bg-background font-mono text-xs text-foreground hover:bg-muted"
                    render={<a href="#systems" />}
                  >
                    Explore Flagship Systems
                    <ArrowUpRight className="size-3.5 text-cyan-600 dark:text-cyan-400" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MotionSection>
  );
}

export default AboutMe;
