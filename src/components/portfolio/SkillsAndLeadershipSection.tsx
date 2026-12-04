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
import { EditorialSectionHeader } from "./EditorialSectionHeader";
import { MotionSection } from "./MotionSection";

export function SkillsSection() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <MotionSection id="skills" className="scroll-mt-24 border-b border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <EditorialSectionHeader
          indexLabel="Skills / Core Stack"
          title="Core Technologies"
          description="Languages, frameworks, databases, and developer tools I use regularly and can defend in technical interviews."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <Card
              key={group.id}
              className="border border-border bg-card ring-0 transition-colors hover:border-primary/40"
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-base text-foreground">
                    <Layers className="size-4 text-primary" />
                    <h3>{group.category}</h3>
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
                      className="border-border bg-muted/40 px-2.5 py-1 font-mono text-[11px] text-foreground"
                    >
                      <Code2 className="mr-1 size-3 text-primary" />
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
