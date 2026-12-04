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
import { EditorialSectionHeader } from "./EditorialSectionHeader";
import { MotionSection } from "./MotionSection";

export function ExperienceSection() {
  const { experience } = PORTFOLIO_DATA;

  return (
    <MotionSection id="experience" className="scroll-mt-24 border-b border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <EditorialSectionHeader
          indexLabel="01 / Experience"
          title="Internships & Engineering Work"
          description="Hands-on contributions from my internships at DRDO (SSPL) and Chamber of India MSME (CIMSME)."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {experience.map((exp, index) => (
            <Card
              key={exp.id}
              className="flex flex-col justify-between border border-border bg-card ring-0 transition-colors hover:border-primary/40"
            >
              <div>
                <CardHeader className="border-b border-border pb-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 font-mono text-xs text-primary">
                        <Briefcase className="size-3.5" />
                        <span>{`0${index + 1} // ${exp.period}`}</span>
                      </div>
                      <CardTitle className="text-lg text-foreground">
                        <h3>{exp.organization}</h3>
                      </CardTitle>
                      <CardDescription className="text-sm font-medium text-muted-foreground">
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
                  <p className="text-sm leading-relaxed text-foreground/90">{exp.summary}</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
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
                      className="border border-border bg-muted/60 font-mono text-[11px] text-foreground"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {exp.relatedSystemId && (
                  <a
                    href={`#${exp.relatedSystemId}`}
                    className="inline-flex items-center gap-1 rounded-sm font-mono text-xs text-primary transition-colors hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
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
