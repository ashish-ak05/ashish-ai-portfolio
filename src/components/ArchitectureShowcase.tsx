"use client";

import { useState } from "react";
import {
  BookOpenCheck,
  Check,
  Copy,
  Database,
  ExternalLink,
  GitBranch,
  Scale,
  Server,
  Sparkles,
  Terminal,
} from "lucide-react";
import { PORTFOLIO_DATA, type FeaturedSystem, type SystemEndpoint } from "@/data/portfolio";
import { SystemDiagram } from "@/components/SystemDiagram";
import { GithubIcon } from "@/components/portfolio/SocialIcons";
import { MotionSection } from "@/components/portfolio/MotionSection";
import { useAskAI } from "@/components/portfolio/PortfolioShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const METHOD_BADGE_STYLES: Record<SystemEndpoint["method"], string> = {
  GET: "border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  POST: "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  PUT: "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  PATCH: "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  DELETE: "border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300",
  WEBHOOK: "border-emerald-500/40 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200",
  QUERY: "border-cyan-500/40 bg-cyan-500/15 text-cyan-800 dark:text-cyan-200",
  MUTATION: "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
};

interface ProjectArchitectureCardProps {
  system: FeaturedSystem;
  index: number;
}

function ProjectArchitectureCard({ system, index }: ProjectArchitectureCardProps) {
  const [copiedSchemaId, setCopiedSchemaId] = useState<string | null>(null);
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);
  const { openAskAI } = useAskAI();

  async function handleCopySchema(id: string, code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedSchemaId(id);
      setTimeout(() => {
        setCopiedSchemaId((curr) => (curr === id ? null : curr));
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <Card
      id={system.anchorId}
      className="scroll-mt-24 border border-border bg-card/80 backdrop-blur-md ring-0 transition-colors hover:border-emerald-500/35"
    >
      <CardHeader className="border-b border-border pb-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                {`SYS_0${index + 1}`}
              </span>
              <Badge
                variant="outline"
                className="border-emerald-500/35 bg-emerald-500/10 font-mono text-[11px] text-emerald-700 dark:text-emerald-300"
              >
                {system.classification}
              </Badge>
            </div>

            <CardTitle className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {system.title}
            </CardTitle>
            <CardDescription className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {system.tagline}
            </CardDescription>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Button
              nativeButton={false}
              variant="outline"
              size="sm"
              className="border-border bg-background font-mono text-xs text-foreground hover:bg-muted"
              render={
                <a
                  href={system.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <GithubIcon className="size-3.5" />
              GitHub Source
              <ExternalLink className="size-3 text-muted-foreground" />
            </Button>

            <Dialog open={caseStudyOpen} onOpenChange={setCaseStudyOpen}>
              <DialogTrigger
                render={
                  <Button
                    size="sm"
                    className="bg-emerald-600 font-mono text-xs font-medium text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
                  />
                }
              >
                <BookOpenCheck className="size-3.5" />
                Case Study
              </DialogTrigger>

              <DialogContent className="border-border bg-card text-foreground sm:max-w-xl">
                <DialogHeader>
                  <div className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                    {`CASE_STUDY // ${system.classification}`}
                  </div>
                  <DialogTitle className="text-lg text-foreground">
                    {system.title}
                  </DialogTitle>
                  <DialogDescription className="text-sm text-muted-foreground">
                    {system.summary}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-1">
                  <div className="grid grid-cols-2 gap-2.5">
                    {system.previewMetrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border border-border bg-muted/40 p-3"
                      >
                        <div className="font-mono text-[10px] text-muted-foreground uppercase">
                          {metric.label}
                        </div>
                        <div
                          className={`mt-1 font-mono text-xs font-medium ${
                            metric.accent === "emerald"
                              ? "text-emerald-600 dark:text-emerald-400"
                              : metric.accent === "cyan"
                                ? "text-cyan-600 dark:text-cyan-400"
                                : "text-foreground"
                          }`}
                        >
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-lg border border-border bg-muted/40 p-3.5">
                    <div className="mb-2 font-mono text-[11px] text-cyan-600 uppercase dark:text-cyan-400">
                      Key Engineering Outcomes
                    </div>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/85">
                      {system.pipelineHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <DialogFooter className="border-border bg-muted/40">
                  <Button
                    nativeButton={false}
                    variant="outline"
                    size="sm"
                    className="border-border bg-card text-foreground hover:bg-muted"
                    render={
                      <a
                        href={system.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <GithubIcon className="size-3.5" />
                    View GitHub
                  </Button>
                  <Button
                    size="sm"
                    className="bg-cyan-600 text-white hover:bg-cyan-500 dark:bg-cyan-500 dark:text-zinc-950 dark:hover:bg-cyan-400"
                    onClick={() => {
                      setCaseStudyOpen(false);
                      openAskAI(
                        `Explain the architecture and trade-offs of ${system.title}`
                      );
                    }}
                  >
                    <Sparkles className="size-3.5" />
                    Ask Ashish&apos;s AI
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-3">
          {system.stack.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="border border-border bg-muted/60 font-mono text-[11px] text-foreground/90"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </CardHeader>

      <CardContent className="pt-5">
        <Tabs defaultValue="architecture" className="w-full gap-5">
          <TabsList className="grid h-auto w-full grid-cols-1 gap-1 rounded-lg border border-border bg-muted/50 p-1 sm:inline-flex sm:w-fit sm:grid-cols-none">
            <TabsTrigger
              value="architecture"
              className="gap-1.5 px-3 py-1.5 font-mono text-xs data-active:bg-emerald-500/15 data-active:text-emerald-700 dark:data-active:text-emerald-300"
            >
              <GitBranch className="size-3.5" />
              Architecture Flow
            </TabsTrigger>
            <TabsTrigger
              value="tradeoffs"
              className="gap-1.5 px-3 py-1.5 font-mono text-xs data-active:bg-cyan-500/15 data-active:text-cyan-700 dark:data-active:text-cyan-300"
            >
              <Scale className="size-3.5" />
              Trade-offs &amp; Decisions
            </TabsTrigger>
            <TabsTrigger
              value="schema"
              className="gap-1.5 px-3 py-1.5 font-mono text-xs data-active:bg-emerald-500/15 data-active:text-emerald-700 dark:data-active:text-emerald-300"
            >
              <Database className="size-3.5" />
              Schema &amp; Contracts
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Architecture Flow */}
          <TabsContent value="architecture" className="space-y-5">
            <SystemDiagram system={system} />

            <div className="space-y-2.5">
              <div className="font-mono text-xs text-muted-foreground">
                STEP_BY_STEP_DATA_PIPELINE
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {system.previewSteps.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-xl border border-border bg-muted/35 p-4"
                  >
                    <div className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                      {`STAGE_${step.step}`}
                    </div>
                    <h4 className="mt-1.5 text-sm font-medium text-foreground">
                      {step.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Tab 2: Trade-offs & Decisions */}
          <TabsContent value="tradeoffs" className="space-y-3.5">
            {system.tradeoffs.map((item) => (
              <div
                key={item.topic}
                className="rounded-xl border border-border bg-muted/25 p-4 sm:p-5"
              >
                <div className="font-mono text-xs text-cyan-600 uppercase dark:text-cyan-400">
                  {item.topic}
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-emerald-500/35 bg-emerald-500/[0.08] p-3.5">
                    <div className="font-mono text-[10px] text-emerald-700 uppercase dark:text-emerald-400">
                      Chosen Architecture
                    </div>
                    <div className="mt-1 text-sm font-medium text-foreground">
                      {item.decision}
                    </div>
                  </div>
                  <div className="rounded-lg border border-border bg-card p-3.5">
                    <div className="font-mono text-[10px] text-muted-foreground uppercase">
                      Alternative Rejected
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {item.alternativeRejected}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                  {item.rationale}
                </p>
              </div>
            ))}
          </TabsContent>

          {/* Tab 3: Schema & Contracts */}
          <TabsContent value="schema" className="space-y-5">
            {system.schemas.map((schema) => (
              <div
                key={schema.id}
                className="overflow-hidden rounded-xl border border-border bg-zinc-950 text-zinc-100"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900 px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <div className="hidden items-center gap-1.5 sm:flex">
                      <span className="size-2.5 rounded-full bg-zinc-700" />
                      <span className="size-2.5 rounded-full bg-zinc-700" />
                      <span className="size-2.5 rounded-full bg-zinc-700" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-400">
                        <Terminal className="size-3.5" />
                        {schema.filename}
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        {schema.title}
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => handleCopySchema(schema.id, schema.code)}
                    className="border-zinc-700 bg-zinc-950 font-mono text-[11px] text-zinc-200 hover:border-emerald-500/40 hover:bg-zinc-900"
                  >
                    {copiedSchemaId === schema.id ? (
                      <>
                        <Check className="size-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-3" />
                        Copy Schema
                      </>
                    )}
                  </Button>
                </div>

                <p className="border-b border-zinc-800/80 bg-zinc-950 px-4 py-2 text-xs text-zinc-400">
                  {schema.description}
                </p>

                <ScrollArea className="h-[340px] w-full">
                  <pre className="p-4 font-mono text-xs leading-relaxed text-zinc-200">
                    <code>{schema.code}</code>
                  </pre>
                </ScrollArea>
              </div>
            ))}

            {system.endpoints.length > 0 && (
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-2.5 font-mono text-xs text-cyan-600 dark:text-cyan-400">
                  <Server className="size-3.5" />
                  <span>KEY_ENDPOINTS_AND_CONTRACTS</span>
                </div>

                <div className="divide-y divide-border">
                  {system.endpoints.map((ep) => (
                    <div
                      key={`${ep.method}-${ep.path}`}
                      className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Badge
                          variant="outline"
                          className={`font-mono text-[10px] ${METHOD_BADGE_STYLES[ep.method]}`}
                        >
                          {ep.method}
                        </Badge>
                        <code className="font-mono text-xs text-foreground">
                          {ep.path}
                        </code>
                        <span className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                          {ep.auth}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground sm:max-w-md sm:text-right">
                        {ep.purpose}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

export function ArchitectureShowcase() {
  const { featuredSystems } = PORTFOLIO_DATA;

  return (
    <MotionSection
      id="systems"
      className="border-b border-border py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-cyan-600 uppercase dark:text-cyan-400">
              {"02 // Featured Systems & Architecture"}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Featured Systems &amp; Architecture
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Interactive architecture flows, engineering trade-offs, and database
            contracts across my three flagship full-stack and AI systems.
          </p>
        </div>

        <div className="space-y-8">
          {featuredSystems.map((system, index) => (
            <ProjectArchitectureCard
              key={system.id}
              system={system}
              index={index}
            />
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

export default ArchitectureShowcase;
