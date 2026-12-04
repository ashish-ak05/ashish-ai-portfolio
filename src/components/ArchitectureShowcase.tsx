"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BookOpenCheck,
  Check,
  Copy,
  Database,
  ExternalLink,
  GitBranch,
  Globe,
  Monitor,
  MessageSquare,
  Scale,
  Server,
  Terminal,
} from "lucide-react";
import { PORTFOLIO_DATA, type FeaturedSystem, type SystemEndpoint } from "@/data/portfolio";
import { SystemDiagram } from "@/components/SystemDiagram";
import { EditorialSectionHeader } from "@/components/portfolio/EditorialSectionHeader";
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
  GET: "border-border bg-muted text-foreground",
  POST: "border-primary/40 bg-primary/10 text-primary",
  PUT: "border-primary/40 bg-primary/10 text-primary",
  PATCH: "border-primary/40 bg-primary/10 text-primary",
  DELETE: "border-destructive/40 bg-destructive/10 text-destructive",
  WEBHOOK: "border-primary/40 bg-primary/10 text-primary",
  QUERY: "border-border bg-muted text-foreground",
  MUTATION: "border-primary/40 bg-primary/10 text-primary",
};

interface ProjectArchitectureCardProps {
  system: FeaturedSystem;
  index: number;
}

function ProjectArchitectureCard({ system, index }: ProjectArchitectureCardProps) {
  const [copiedSchemaId, setCopiedSchemaId] = useState<string | null>(null);
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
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
      className="scroll-mt-24 border border-border bg-card ring-0 transition-colors hover:border-primary/40"
    >
      <CardHeader className="border-b border-border pb-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs text-primary">
                {`SYS_0${index + 1}`}
              </span>
              <Badge
                variant="outline"
                className="border-primary/35 bg-primary/10 font-mono text-[11px] text-primary"
              >
                {system.classification}
              </Badge>
            </div>

            <CardTitle className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              <h3>{system.title}</h3>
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
                  href={system.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <GithubIcon className="size-3.5" />
              GitHub Repo
              <ExternalLink className="size-3 text-muted-foreground" />
            </Button>

            {system.liveUrl ? (
              <Button
                nativeButton={false}
                variant="outline"
                size="sm"
                className="border-primary/40 bg-primary/10 font-mono text-xs text-primary hover:bg-primary/15"
                render={
                  <a
                    href={system.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <Globe className="size-3.5" />
                Live Demo
                <ExternalLink className="size-3" />
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setCaseStudyOpen(true)}
                className="border-border bg-background font-mono text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <Globe className="size-3.5 text-primary" />
                Live Demo / Walkthrough
              </Button>
            )}

            <Dialog open={caseStudyOpen} onOpenChange={setCaseStudyOpen}>
              <DialogTrigger
                render={
                  <Button
                    size="sm"
                    className="bg-primary font-mono text-xs font-medium text-primary-foreground hover:bg-primary/90"
                  />
                }
              >
                <BookOpenCheck className="size-3.5" />
                Case Study
              </DialogTrigger>

              <DialogContent className="border-border bg-card text-foreground sm:max-w-xl">
                <DialogHeader>
                  <div className="font-mono text-xs text-primary">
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
                            metric.accent === "emerald" || metric.accent === "cyan"
                              ? "text-primary"
                              : "text-foreground"
                          }`}
                        >
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-lg border border-border bg-muted/40 p-3.5">
                    <div className="mb-2 font-mono text-[11px] text-primary uppercase">
                      User-Facing Capabilities
                    </div>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/85">
                      {system.pipelineHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {!system.liveUrl && (
                    <p className="rounded-md border border-border bg-muted/30 px-3 py-2 font-mono text-[11px] text-muted-foreground">
                      Source code and schema details are linked via GitHub; live
                      hosted demo URL can be attached in{" "}
                      <span className="text-foreground">src/data/portfolio.ts</span>.
                    </p>
                  )}
                </div>

                <DialogFooter className="border-border bg-muted/40">
                  <Button
                    nativeButton={false}
                    variant="outline"
                    size="sm"
                    className="border-border bg-card text-foreground hover:bg-muted"
                    render={
                      <a
                        href={system.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <GithubIcon className="size-3.5" />
                    GitHub Repo
                  </Button>
                  <Button
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => {
                      setCaseStudyOpen(false);
                      openAskAI(
                        `Explain the architecture and trade-offs of ${system.title}`
                      );
                    }}
                  >
                    <MessageSquare className="size-3.5" />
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
              className="border border-border bg-muted/60 font-mono text-[11px] text-foreground"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-5">
        {/* 10-Second Product Preview + Summary Strip */}
        <div className="grid gap-6 rounded-xl border border-border bg-muted/20 p-4 sm:p-5 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-muted/50">
              {system.imageUrl && !imageError ? (
                <Image
                  src={system.imageUrl}
                  alt={`${system.title} preview screenshot`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  onError={() => setImageError(true)}
                  className="object-cover object-top"
                />
              ) : (
                <div className="flex size-full flex-col justify-between p-4">
                  <div className="flex items-center justify-between border-b border-border pb-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-primary uppercase">
                      <Monitor className="size-3.5" />
                      Product Preview
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      16:10
                    </span>
                  </div>

                  <div className="space-y-1.5 py-2">
                    <div className="text-sm font-semibold text-foreground">
                      {system.title}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {system.stack.slice(0, 4).map((item) => (
                        <span
                          key={item}
                          className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="font-mono text-[10px] text-muted-foreground">
                    Screenshot slot:{" "}
                    <span className="text-foreground">
                      {system.imageUrl || "/projects/preview.png"}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="min-w-0 space-y-3 lg:col-span-7">
            <div className="font-mono text-[11px] tracking-wider text-primary uppercase">
              10-Second Summary
            </div>
            <p className="text-sm leading-relaxed text-foreground/90">
              {system.summary}
            </p>
            <ul className="space-y-1.5 pt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {system.pipelineHighlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive Technical Tabs */}
        <Tabs defaultValue="architecture" className="w-full gap-5">
          <TabsList className="grid h-auto w-full grid-cols-1 gap-1 rounded-lg border border-border bg-muted/50 p-1 sm:inline-flex sm:w-fit sm:grid-cols-none">
            <TabsTrigger
              value="architecture"
              className="gap-1.5 px-3 py-1.5 font-mono text-xs data-active:bg-background data-active:text-primary"
            >
              <GitBranch className="size-3.5" />
              Architecture Flow
            </TabsTrigger>
            <TabsTrigger
              value="tradeoffs"
              className="gap-1.5 px-3 py-1.5 font-mono text-xs data-active:bg-background data-active:text-primary"
            >
              <Scale className="size-3.5" />
              Trade-offs &amp; Decisions
            </TabsTrigger>
            <TabsTrigger
              value="schema"
              className="gap-1.5 px-3 py-1.5 font-mono text-xs data-active:bg-background data-active:text-primary"
            >
              <Database className="size-3.5" />
              Schema &amp; Contracts
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Architecture Flow */}
          <TabsContent value="architecture" className="min-w-0 space-y-5">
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
                    <div className="font-mono text-xs text-primary">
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
          <TabsContent value="tradeoffs" className="min-w-0 space-y-3.5">
            {system.tradeoffs.map((item) => (
              <div
                key={item.topic}
                className="rounded-xl border border-border bg-muted/25 p-4 sm:p-5"
              >
                <div className="font-mono text-xs text-primary uppercase">
                  {item.topic}
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-primary/35 bg-primary/[0.06] p-3.5">
                    <div className="font-mono text-[10px] text-primary uppercase">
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
          <TabsContent value="schema" className="min-w-0 space-y-5">
            {system.schemas.map((schema) => (
              <div
                key={schema.id}
                className="overflow-hidden rounded-xl border border-border bg-[#181817] text-[#EDEDEC]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A2A28] bg-[#111110] px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <div className="hidden items-center gap-1.5 sm:flex">
                      <span className="size-2.5 rounded-full bg-zinc-700" />
                      <span className="size-2.5 rounded-full bg-zinc-700" />
                      <span className="size-2.5 rounded-full bg-zinc-700" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 font-mono text-xs font-medium text-amber-400">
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
                    className="border-[#2A2A28] bg-[#181817] font-mono text-[11px] text-[#EDEDEC] hover:border-amber-500/40 hover:bg-[#222220]"
                  >
                    {copiedSchemaId === schema.id ? (
                      <>
                        <Check className="size-3 text-amber-400" />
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

                <p className="border-b border-[#2A2A28] bg-[#141413] px-4 py-2 text-xs text-zinc-400">
                  {schema.description}
                </p>

                <ScrollArea className="h-[340px] w-full">
                  <pre className="p-4 font-mono text-xs leading-relaxed text-[#EDEDEC]">
                    <code>{schema.code}</code>
                  </pre>
                </ScrollArea>
              </div>
            ))}

            {system.endpoints.length > 0 && (
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-2.5 font-mono text-xs text-primary">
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
      className="scroll-mt-24 border-b border-border py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <EditorialSectionHeader
          indexLabel="02 / Systems & Architecture"
          title="Featured Systems & Architecture"
          description="What each application does for users, how it is wired, and the database schemas behind it."
        />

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
