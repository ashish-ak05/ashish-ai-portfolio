"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, MapPin, MessageSquare } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MotionSection } from "./MotionSection";
import { useAskAI } from "./PortfolioShell";

const QUICK_HIGHLIGHTS = [
  "B.Tech CSE (May 2026)",
  "GATE 2027 CS & Distributed Systems",
  "Open to Software Developer Roles",
] as const;

export function AboutMe() {
  const { personal } = PORTFOLIO_DATA;
  const { openAskAI } = useAskAI();
  const [imageError, setImageError] = useState(false);

  return (
    <MotionSection id="about" className="scroll-mt-24 border-b border-border py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Card className="overflow-hidden border border-border bg-card ring-0">
          <CardContent className="p-6 sm:p-8 lg:p-10">
            <div className="grid items-center gap-8 md:grid-cols-12">
              {/* Portrait Frame */}
              <div className="flex justify-center md:col-span-4 md:justify-start">
                <div className="relative aspect-square w-56 overflow-hidden rounded-2xl border border-border bg-muted sm:w-64 lg:w-72">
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
                    <div className="flex size-full flex-col items-center justify-center bg-muted">
                      <span className="font-mono text-4xl font-bold tracking-tight text-primary">
                        AK
                      </span>
                      <span className="mt-1 font-mono text-[11px] text-muted-foreground">
                        {personal.name}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Personal Engineering Summary */}
              <div className="space-y-5 md:col-span-8">
                <div className="flex items-center gap-4">
                  <span className="shrink-0 font-mono text-xs tracking-wider text-primary uppercase">
                    About
                  </span>
                  <div aria-hidden="true" className="h-px flex-1 bg-border" />
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-muted-foreground">
                    <MapPin className="size-3 text-primary" />
                    {personal.location}
                  </span>
                </div>

                <div className="space-y-3">
                  <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    Background &amp; Engineering Focus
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
                      className="border border-border bg-muted/60 px-2.5 py-1 font-mono text-[11px] text-foreground"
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
                    className="bg-primary font-mono text-xs font-medium text-primary-foreground hover:bg-primary/90"
                  >
                    <MessageSquare className="size-3.5" />
                    Ask Ashish&apos;s AI
                  </Button>

                  <Button
                    nativeButton={false}
                    variant="outline"
                    className="border-border bg-background font-mono text-xs text-foreground hover:bg-muted"
                    render={<a href="#systems" />}
                  >
                    Explore Systems
                    <ArrowUpRight className="size-3.5 text-primary" />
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
