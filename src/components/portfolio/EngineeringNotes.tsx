"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  GitCommitHorizontal,
  Terminal,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { EditorialSectionHeader } from "./EditorialSectionHeader";
import { MotionSection } from "./MotionSection";

export function EngineeringNotes() {
  const { engineeringNotes } = PORTFOLIO_DATA;
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleCopyCode(id: string, code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr));
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <MotionSection
      id="notes"
      className="scroll-mt-24 border-b border-border py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <EditorialSectionHeader
          indexLabel="03 / Engineering Notes"
          title="Engineering Log & Bugs Fixed"
          description="Debugging notes structured as Problem -> Root Cause -> Fix -> Outcome with the actual code used."
        />

        <div className="space-y-6">
          {engineeringNotes.map((note) => (
            <article
              key={note.id}
              className="overflow-hidden rounded-xl border border-border bg-card"
            >
              {/* Note Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/35 px-5 py-3.5 sm:px-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary">
                    <GitCommitHorizontal className="size-4" />
                    {note.logNumber}
                  </span>
                  <span className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-foreground">
                    {note.systemTag}
                  </span>
                </div>

                <Button
                  nativeButton={false}
                  variant="outline"
                  size="xs"
                  className="border-border bg-background font-mono text-[11px] text-foreground hover:bg-muted"
                  render={<a href={`#${note.relatedAnchorId}`} />}
                >
                  Inspect System
                  <ArrowUpRight className="size-3 text-primary" />
                </Button>
              </div>

              {/* Body: Problem -> Root Cause -> Fix -> Outcome + Code Snippet */}
              <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:items-start">
                <div className="min-w-0 space-y-4 lg:col-span-6">
                  <h3 className="text-lg font-semibold leading-snug text-foreground">
                    {note.title}
                  </h3>

                  <dl className="divide-y divide-border rounded-lg border border-border bg-muted/20 text-sm">
                    <div className="grid gap-1 px-3.5 py-2.5 sm:grid-cols-[105px_1fr] sm:gap-3">
                      <dt className="font-mono text-[11px] font-medium text-muted-foreground uppercase">
                        Problem
                      </dt>
                      <dd className="min-w-0 text-xs leading-relaxed text-foreground/90 sm:text-[13px]">
                        {note.problem}
                      </dd>
                    </div>

                    <div className="grid gap-1 px-3.5 py-2.5 sm:grid-cols-[105px_1fr] sm:gap-3">
                      <dt className="font-mono text-[11px] font-medium text-muted-foreground uppercase">
                        Root Cause
                      </dt>
                      <dd className="min-w-0 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                        {note.rootCause}
                      </dd>
                    </div>

                    <div className="grid gap-1 px-3.5 py-2.5 sm:grid-cols-[105px_1fr] sm:gap-3">
                      <dt className="font-mono text-[11px] font-medium text-primary uppercase">
                        Fix
                      </dt>
                      <dd className="min-w-0 text-xs leading-relaxed text-foreground/90 sm:text-[13px]">
                        {note.fix}
                      </dd>
                    </div>

                    <div className="grid gap-1 px-3.5 py-2.5 sm:grid-cols-[105px_1fr] sm:gap-3">
                      <dt className="font-mono text-[11px] font-medium text-foreground uppercase">
                        Outcome
                      </dt>
                      <dd className="min-w-0 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                        {note.outcome}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="min-w-0 lg:col-span-6">
                  <div className="overflow-hidden rounded-lg border border-border bg-[#181817] text-[#EDEDEC]">
                    <div className="flex items-center justify-between gap-2 border-b border-[#2A2A28] bg-[#111110] px-3.5 py-2">
                      <span className="flex items-center gap-1.5 font-mono text-[11px] text-amber-400">
                        <Terminal className="size-3.5" />
                        {note.codeSnippet.filename}
                      </span>

                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        onClick={() =>
                          handleCopyCode(note.id, note.codeSnippet.code)
                        }
                        className="border-[#2A2A28] bg-[#181817] font-mono text-[10px] text-[#EDEDEC] hover:border-amber-500/40 hover:bg-[#222220]"
                      >
                        {copiedId === note.id ? (
                          <>
                            <Check className="size-3 text-amber-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="size-3" />
                            Copy
                          </>
                        )}
                      </Button>
                    </div>

                    <pre className="overflow-x-auto p-3.5 font-mono text-[11.5px] leading-relaxed text-[#EDEDEC]">
                      <code>{note.codeSnippet.code}</code>
                    </pre>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

export default EngineeringNotes;
