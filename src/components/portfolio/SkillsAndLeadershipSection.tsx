"use client";

import { Code2, Layers } from "lucide-react";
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

export function SkillsSection() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <MotionSection id="skills" className="border-b border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-emerald-600 uppercase dark:text-emerald-400">
              {"04 // Technical Matrix"}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Engineering Stack &amp; Core CS
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Grouped across systems languages, modern web frameworks, reactive
            and relational/document databases, and workflow tooling.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <Card
              key={group.id}
              className="border border-border bg-card/80 backdrop-blur-md ring-0 transition-colors hover:border-cyan-500/35"
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-base text-foreground">
                    <Layers className="size-4 text-emerald-600 dark:text-emerald-400" />
                    {group.category}
                  </CardTitle>
                  <span className="font-mono text-xs text-muted-foreground">
                    {group.items.length}
                  </span>
                </div>
                <CardDescription className="text-xs text-muted-foreground">
                  {group.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Badge
                      key={item}
                      variant="outline"
                      className="border-border bg-muted/40 px-2.5 py-1 font-mono text-[11px] text-foreground/90"
                    >
                      <Code2 className="mr-1 size-3 text-cyan-600 dark:text-cyan-400" />
                      {item}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
