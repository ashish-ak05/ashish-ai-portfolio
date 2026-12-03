"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Cpu,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ImpactTag {
  id: string;
  label: string;
  layer: string;
  impact: string;
}

const DRDO_IMPACT_TAGS: ImpactTag[] = [
  {
    id: "clerk-convex",
    label: "Next.js + Clerk + Convex Auth",
    layer: "Backend & Session Sync",
    impact:
      "Engineered backend architecture with Next.js, Clerk, and Convex for authenticated identity boundaries and real-time interview session tracking.",
  },
  {
    id: "imagekit-pipeline",
    label: "Convex Schemas + ImageKit",
    layer: "Persistent Resume Storage",
    impact:
      "Designed normalized Convex schemas (`interviews`, `sessions`, `evaluations`) paired with ImageKit pipelines for durable resume persistence.",
  },
  {
    id: "n8n-gemini",
    label: "n8n + Gemini AI Orchestration",
    layer: "Async Evaluation Pipeline",
    impact:
      "Decoupled LLM question synthesis and transcript scoring behind n8n webhooks to isolate latency from Next.js request paths.",
  },
  {
    id: "scientist-briefing",
    label: "DRDO Scientist Architecture Review",
    layer: "Technical Delivery",
    impact:
      "Presented the end-to-end AI evaluation architecture and real-time analytics flow directly to DRDO scientists at SSPL, New Delhi.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function BentoGridSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTagId, setActiveTagId] = useState<string>(DRDO_IMPACT_TAGS[0].id);

  const drdoExp = PORTFOLIO_DATA.experience[0];
  const { skills, leadership, personal } = PORTFOLIO_DATA;
  const activeTag =
    DRDO_IMPACT_TAGS.find((tag) => tag.id === activeTagId) ?? DRDO_IMPACT_TAGS[0];

  const coreSkills = skills.filter((group) => group.id !== "skills-core");
  const primaryEdu = personal.education[0];
  const secondaryEdu = personal.education[1];
  const coreCsGroup = skills.find((group) => group.id === "skills-core");

  return (
    <section id="bento" className="border-b border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-emerald-600 uppercase dark:text-emerald-400">
              {"01 // Engineering Bento"}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Verified Impact, Stack &amp; CS Foundations
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Production architecture from DRDO (SSPL), categorized systems tooling,
            operational leadership, and core computer science fundamentals.
          </p>
        </div>

        <motion.div
          className="grid gap-5 md:grid-cols-12"
          variants={prefersReducedMotion ? undefined : containerVariants}
          initial={prefersReducedMotion ? undefined : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.12 }}
        >
          {/* Card 1 (Large): DRDO (SSPL) Experience Highlight */}
          <motion.div
            variants={prefersReducedMotion ? undefined : cardVariants}
            className="md:col-span-7"
          >
            <Card className="group h-full border border-border bg-card/80 backdrop-blur-md ring-0 transition-all duration-300 hover:border-emerald-500/45 hover:shadow-[0_0_32px_-12px_rgba(16,185,129,0.35)]">
              <CardHeader className="border-b border-border/70 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                    <Briefcase className="size-3.5" />
                    <span>{`FLAGSHIP_INTERNSHIP // ${drdoExp.period}`}</span>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-emerald-500/35 bg-emerald-500/10 font-mono text-[11px] text-emerald-700 dark:text-emerald-300"
                  >
                    {drdoExp.location}
                  </Badge>
                </div>
                <CardTitle className="pt-1 text-xl text-foreground">
                  {drdoExp.organization}
                </CardTitle>
                <CardDescription className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
                  {drdoExp.role}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-4">
                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-foreground/85">
                    {drdoExp.summary}
                  </p>

                  <div className="space-y-2">
                    <div className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                      Interactive Architectural Impact Tags
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {DRDO_IMPACT_TAGS.map((tag) => {
                        const isSelected = tag.id === activeTag.id;
                        return (
                          <button
                            key={tag.id}
                            type="button"
                            onClick={() => setActiveTagId(tag.id)}
                            className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-all ${
                              isSelected
                                ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-800 shadow-[0_0_16px_-6px_rgba(16,185,129,0.45)] dark:text-emerald-200"
                                : "border-border bg-muted/50 text-muted-foreground hover:border-foreground/25 hover:text-foreground"
                            }`}
                          >
                            {tag.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-lg border border-emerald-500/30 bg-muted/40 p-3.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                      <span>{`IMPACT // ${activeTag.layer}`}</span>
                      <ShieldCheck className="size-3.5" />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-foreground/85 sm:text-sm">
                      {activeTag.impact}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border/70 pt-3">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Next.js • Clerk • Convex • ImageKit
                  </span>
                  <a
                    href="#system-mock-interview"
                    className="inline-flex items-center gap-1 font-mono text-xs text-emerald-600 transition-colors hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
                  >
                    Deep-Dive Architecture
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Card 2: Core Engineering Stack */}
          <motion.div
            variants={prefersReducedMotion ? undefined : cardVariants}
            className="md:col-span-5"
          >
            <Card className="group h-full border border-border bg-card/80 backdrop-blur-md ring-0 transition-all duration-300 hover:border-cyan-500/45 hover:shadow-[0_0_32px_-12px_rgba(6,182,212,0.35)]">
              <CardHeader className="border-b border-border/70 pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-600 dark:text-cyan-400">
                  <Layers className="size-3.5" />
                  <span>CORE_ENGINEERING_STACK</span>
                </div>
                <CardTitle className="text-lg text-foreground">
                  Categorized Systems Tooling
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  Production languages, frameworks, reactive databases &amp; cloud automation
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3.5 pt-4">
                {coreSkills.map((group) => (
                  <div key={group.id} className="space-y-1.5">
                    <div className="font-mono text-[11px] text-muted-foreground">
                      {group.category}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <Badge
                          key={item}
                          variant="outline"
                          className="border-border bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-foreground/90"
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Card 3: Leadership & Scale */}
          <motion.div
            variants={prefersReducedMotion ? undefined : cardVariants}
            className="md:col-span-5"
          >
            <Card className="group h-full border border-border bg-card/80 backdrop-blur-md ring-0 transition-all duration-300 hover:border-emerald-500/45 hover:shadow-[0_0_32px_-12px_rgba(16,185,129,0.35)]">
              <CardHeader className="border-b border-border/70 pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  <Users className="size-3.5" />
                  <span>LEADERSHIP_AND_SCALE</span>
                </div>
                <CardTitle className="text-lg text-foreground">
                  200+ NSS Team, NYF 2025 &amp; BVEST
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  Large-scale student operations, technical fests &amp; national representation
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3.5 pt-4">
                {leadership.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-border bg-muted/35 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-medium text-foreground">
                        {item.title}
                      </h3>
                      <Award className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-cyan-700 dark:text-cyan-300">
                      {item.scope}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.metrics.map((metric) => (
                        <Badge
                          key={metric}
                          variant="secondary"
                          className="border border-emerald-500/25 bg-emerald-500/10 font-mono text-[10px] text-emerald-700 dark:text-emerald-300"
                        >
                          {metric}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Card 4: Education & CS Fundamentals */}
          <motion.div
            variants={prefersReducedMotion ? undefined : cardVariants}
            className="md:col-span-7"
          >
            <Card className="group h-full border border-border bg-card/80 backdrop-blur-md ring-0 transition-all duration-300 hover:border-cyan-500/45 hover:shadow-[0_0_32px_-12px_rgba(6,182,212,0.35)]">
              <CardHeader className="border-b border-border/70 pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-600 dark:text-cyan-400">
                  <BookOpen className="size-3.5" />
                  <span>EDUCATION_AND_CS_FUNDAMENTALS</span>
                </div>
                <CardTitle className="text-lg text-foreground">
                  BVCOE (GGSIPU) &apos;26 &amp; Core Computer Science
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  DSA in Java, Object-Oriented Programming (OOP), and formal CSE foundation
                </CardDescription>
              </CardHeader>

              <CardContent className="grid gap-4 pt-4 sm:grid-cols-2">
                <div className="space-y-3">
                  <div className="rounded-lg border border-border bg-muted/35 p-3.5">
                    <div className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                      {primaryEdu.period}
                    </div>
                    <h3 className="mt-1 text-sm font-semibold text-foreground">
                      {primaryEdu.degree}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {primaryEdu.institution} ({primaryEdu.boardOrUniversity})
                    </p>
                  </div>

                  <div className="rounded-lg border border-border bg-muted/35 p-3.5">
                    <div className="font-mono text-[11px] text-cyan-600 dark:text-cyan-400">
                      {secondaryEdu.period}
                    </div>
                    <h3 className="mt-1 text-sm font-semibold text-foreground">
                      {secondaryEdu.degree}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {secondaryEdu.institution}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-lg border border-border bg-muted/35 p-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 font-mono text-xs text-foreground">
                      <Cpu className="size-3.5 text-cyan-600 dark:text-cyan-400" />
                      <span>CS_FUNDAMENTALS</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <Badge
                        variant="outline"
                        className="border-cyan-500/35 bg-cyan-500/10 font-mono text-[11px] text-cyan-800 dark:text-cyan-200"
                      >
                        DSA in Java
                      </Badge>
                      {coreCsGroup?.items.map((item) => (
                        <Badge
                          key={item}
                          variant="outline"
                          className="border-border bg-background/60 font-mono text-[11px] text-foreground/90"
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
                    Applying algorithmic problem-solving, clean OOP boundaries, and
                    relational/document schema design across backend &amp; AI systems.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
