"use client";

import { ArrowUpRight, Briefcase, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MotionSection } from "./MotionSection";

export function ExperienceSection() {
  const { experience } = PORTFOLIO_DATA;

  return (
    <MotionSection id="experience" className="border-b border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-emerald-600 uppercase dark:text-emerald-400">
              {"03 // Work Experience"}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Production Engineering Internships
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Backend architecture and AI evaluation pipelines at DRDO (SSPL) and
            responsive frontend engineering at CIMSME.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {experience.map((exp, index) => (
            <Card
              key={exp.id}
              className="flex flex-col justify-between border border-border bg-card/80 backdrop-blur-md ring-0 transition-colors hover:border-emerald-500/35"
            >
              <div>
                <CardHeader className="border-b border-border/70 pb-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                        <Briefcase className="size-3.5" />
                        <span>{`0${index + 1} // ${exp.period}`}</span>
                      </div>
                      <CardTitle className="text-lg text-foreground">
                        {exp.organization}
                      </CardTitle>
                      <CardDescription className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
                        {exp.role}
                      </CardDescription>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-md border border-border bg-muted/50 px-2.5 py-1 font-mono text-xs text-muted-foreground">
                      <MapPin className="size-3" />
                      {exp.location}
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 pt-4">
                  <p className="text-sm leading-relaxed text-foreground/85">{exp.summary}</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-6 pt-2 pb-5">
                <div className="flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="border border-border bg-muted/60 font-mono text-[11px] text-foreground/90"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {exp.relatedSystemId && (
                  <a
                    href={`#${exp.relatedSystemId}`}
                    className="inline-flex items-center gap-1 font-mono text-xs text-emerald-600 transition-colors hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
                  >
                    Inspect Prototype
                    <ArrowUpRight className="size-3.5" />
                  </a>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
