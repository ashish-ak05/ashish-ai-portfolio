"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Cpu,
  Download,
  MapPin,
  Sparkles,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAskAI } from "./PortfolioShell";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { openAskAI } = useAskAI();
  const { personal, experience, featuredSystems } = PORTFOLIO_DATA;
  const primaryEdu = personal.education[0];
  const latestExp = experience[0];

  const containerProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
        <motion.div className="space-y-6 lg:col-span-7" {...containerProps}>
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge
              variant="outline"
              className="border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-300"
            >
              <span className="status-dot-emerald mr-1.5 inline-block size-1.5 rounded-full" />
              {personal.name} • {personal.role}
            </Badge>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <MapPin className="size-3.5 text-cyan-600 dark:text-cyan-400" />
              {personal.location}
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              Building Scalable Full-Stack Systems &amp; AI Workflows
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Former Web Development Intern at{" "}
              <span className="font-medium text-foreground">
                Solid State Physics Laboratory (DRDO)
              </span>{" "}
              and B.Tech CSE (&apos;26) engineer at{" "}
              <span className="font-medium text-foreground">
                BVCOE New Delhi (GGSIPU)
              </span>{" "}
              — designing reactive Next.js + Convex backends, decoupled n8n
              &amp; Gemini AI orchestration pipelines, and resilient MERN
              ledgers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              nativeButton={false}
              size="lg"
              className="bg-emerald-600 px-4 font-medium text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
              render={<a href="#systems" />}
            >
              Explore System Architecture
              <ArrowDownRight className="size-4" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => openAskAI()}
              className="border-cyan-500/40 bg-cyan-500/10 px-4 font-medium text-cyan-800 hover:bg-cyan-500/20 dark:text-cyan-200 dark:hover:text-cyan-100"
            >
              <Sparkles className="size-4 text-cyan-600 dark:text-cyan-400" />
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
              <Download className="size-4 text-emerald-600 dark:text-emerald-400" />
              Download Resume
            </Button>
          </div>
        </motion.div>

        <motion.aside
          className="lg:col-span-5"
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <div className="rounded-xl border border-border bg-card/80 p-5 shadow-lg shadow-black/5 backdrop-blur-md transition-colors hover:border-emerald-500/40 dark:shadow-emerald-950/20">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <Cpu className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>profile.telemetry.ts</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-700 ring-1 ring-cyan-500/30 dark:text-cyan-300">
                <span className="status-dot-cyan inline-block size-1.5 rounded-full" />
                RAG-Grounded
              </span>
            </div>

            <div className="space-y-3.5 font-mono text-xs">
              <div className="rounded-lg border border-border bg-muted/40 p-3">
                <div className="text-[11px] text-muted-foreground">LATEST_INTERNSHIP</div>
                <div className="mt-1 text-sm font-medium text-foreground">
                  {latestExp.shortName} — {latestExp.role}
                </div>
                <div className="mt-0.5 text-muted-foreground">
                  {latestExp.period} • {latestExp.location}
                </div>
              </div>

              <div className="rounded-lg border border-border bg-muted/40 p-3">
                <div className="text-[11px] text-muted-foreground">ACADEMIC_TRACK</div>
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
                  <div className="text-lg font-semibold text-emerald-600 dark:text-emerald-400">
                    {featuredSystems.length}
                  </div>
                  <div className="text-[10px] text-muted-foreground">Flagship Systems</div>
                </div>
                <div className="rounded-lg border border-border bg-muted/40 p-2.5">
                  <div className="text-lg font-semibold text-cyan-600 dark:text-cyan-400">
                    200+
                  </div>
                  <div className="text-[10px] text-muted-foreground">NSS Volunteers Led</div>
                </div>
                <div className="rounded-lg border border-border bg-muted/40 p-2.5">
                  <div className="text-lg font-semibold text-foreground">2</div>
                  <div className="text-[10px] text-muted-foreground">Eng. Internships</div>
                </div>
              </div>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
