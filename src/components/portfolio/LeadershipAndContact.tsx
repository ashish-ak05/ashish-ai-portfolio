"use client";

import { useState } from "react";
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Terminal,
  Users,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MotionSection } from "./MotionSection";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

export function LeadershipAndContact() {
  const { leadership, personal } = PORTFOLIO_DATA;
  const [copiedEmail, setCopiedEmail] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(personal.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <>
      <MotionSection
        id="leadership"
        className="border-b border-border py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs tracking-widest text-cyan-600 uppercase dark:text-cyan-400">
                {"05 // Leadership & Academic Foundation"}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Leadership Impact &amp; Education
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              Leading 200+ NSS volunteers, orchestrating BVEST &amp; Alumni Meet
              at BVPCSI, managing Rajasthan&apos;s contingent at NYF 2025, and
              completing B.Tech CSE at BVCOE New Delhi.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Leadership & Impact Timeline */}
            <div className="space-y-4 lg:col-span-7">
              <div className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                Leadership &amp; Impact Timeline
              </div>

              <div className="relative space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[9px] before:w-px before:bg-gradient-to-b before:from-emerald-500 before:via-cyan-500 before:to-border">
                {leadership.map((item, idx) => (
                  <div key={item.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute top-5 -left-6 flex size-5 items-center justify-center rounded-full border font-mono text-[9px] ${
                        idx === 0
                          ? "border-emerald-500 bg-background text-emerald-600 shadow-[0_0_12px_rgba(16,185,129,0.4)] dark:text-emerald-400"
                          : "border-cyan-500/70 bg-background text-cyan-600 dark:text-cyan-400"
                      }`}
                    >
                      {idx + 1}
                    </span>

                    <Card className="border border-border bg-card/80 backdrop-blur-md ring-0 transition-colors hover:border-emerald-500/35">
                      <CardHeader className="border-b border-border/70 pb-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                            <Award className="size-3.5" />
                            {item.scope}
                          </span>
                          <span className="font-mono text-[10px] text-muted-foreground">
                            {`ROLE_0${idx + 1}`}
                          </span>
                        </div>
                        <CardTitle className="pt-1 text-lg text-foreground">
                          {item.title}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Users className="size-3.5 text-cyan-600 dark:text-cyan-400" />
                          {item.organization}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="space-y-3.5 pt-3.5">
                        <ul className="space-y-1.5 text-sm text-foreground/85">
                          {item.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm"
                            >
                              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-500" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-1.5 pt-1">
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
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Foundation */}
            <div id="education" className="scroll-mt-24 space-y-4 lg:col-span-5">
              <div className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                Academic Foundation
              </div>

              <div className="space-y-4">
                {personal.education.map((edu, idx) => (
                  <Card
                    key={edu.id}
                    className="border border-border bg-card/80 backdrop-blur-md ring-0 transition-colors hover:border-cyan-500/40"
                  >
                    <CardHeader className="border-b border-border/70 pb-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-600 dark:text-cyan-400">
                          <GraduationCap className="size-4" />
                          {edu.period}
                        </span>
                        {edu.boardOrUniversity && (
                          <Badge
                            variant="outline"
                            className="border-border bg-muted/50 font-mono text-[10px] text-foreground/85"
                          >
                            {edu.boardOrUniversity}
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="pt-1 text-base text-foreground sm:text-lg">
                        {edu.degree}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-2 pt-3.5">
                      <p className="text-sm text-foreground/85">{edu.institution}</p>
                      <div className="flex items-center justify-between pt-1 font-mono text-[11px] text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3" />
                          {edu.location}
                        </span>
                        <span>{idx === 0 ? "Undergraduate CSE" : "Class XII"}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* Interactive Contact Terminal Footer */}
      <footer id="contact" className="scroll-mt-24 bg-muted/25 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-xl border border-border bg-card/80 backdrop-blur-md shadow-lg shadow-black/5 dark:shadow-emerald-950/15">
            {/* Terminal Title Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/50 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-zinc-400/60 dark:bg-zinc-700" />
                  <span className="size-2.5 rounded-full bg-zinc-400/60 dark:bg-zinc-700" />
                  <span className="size-2.5 rounded-full bg-zinc-400/60 dark:bg-zinc-700" />
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <Terminal className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{"ashish@bvcoe:~/portfolio$ contact --verify"}</span>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                <span className="status-dot-emerald inline-block size-1.5 rounded-full" />
                Ready for SWE &amp; AI Systems Roles
              </span>
            </div>

            {/* Contact Terminal Body */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="space-y-2.5">
                  <p className="font-mono text-xs tracking-widest text-cyan-600 uppercase dark:text-cyan-400">
                    {"06 // Contact Terminal"}
                  </p>
                  <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    Let&apos;s Build Resilient Full-Stack &amp; AI Systems
                  </h2>
                  <p className="max-w-xl text-sm text-muted-foreground">
                    {personal.name} • {personal.role} • {personal.location}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Button
                    type="button"
                    onClick={handleCopyEmail}
                    className="bg-emerald-600 font-mono text-xs font-medium text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="size-3.5" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" />
                        Copy Email
                      </>
                    )}
                  </Button>

                  <Button
                    nativeButton={false}
                    variant="outline"
                    className="border-border bg-background font-mono text-xs text-foreground hover:border-cyan-500/40 hover:bg-muted"
                    render={<a href={`mailto:${personal.contact.email}`} />}
                  >
                    <Mail className="size-3.5 text-cyan-600 dark:text-cyan-400" />
                    {personal.contact.email}
                  </Button>

                  <Button
                    nativeButton={false}
                    variant="outline"
                    className="border-emerald-500/40 bg-emerald-500/10 font-mono text-xs text-emerald-700 hover:bg-emerald-500/20 hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-emerald-200"
                    render={
                      <a
                        href={personal.contact.resumePath}
                        download="Ashish_Kumar_Resume.pdf"
                      />
                    }
                  >
                    <Download className="size-3.5" />
                    Download Resume
                  </Button>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Button
                    nativeButton={false}
                    variant="outline"
                    size="sm"
                    className="border-border bg-background font-mono text-xs text-foreground/90 hover:bg-muted"
                    render={
                      <a
                        href={personal.contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <GithubIcon className="size-3.5" />
                    github.com/ashish-ak05
                    <ExternalLink className="size-3 text-muted-foreground" />
                  </Button>

                  <Button
                    nativeButton={false}
                    variant="outline"
                    size="sm"
                    className="border-border bg-background font-mono text-xs text-foreground/90 hover:bg-muted"
                    render={
                      <a
                        href={personal.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <LinkedinIcon className="size-3.5 text-cyan-600 dark:text-cyan-400" />
                    linkedin.com/in/ashish-ak05/
                    <ExternalLink className="size-3 text-muted-foreground" />
                  </Button>

                  <Button
                    nativeButton={false}
                    variant="ghost"
                    size="sm"
                    className="font-mono text-xs text-muted-foreground hover:text-foreground"
                    render={
                      <a
                        href={`tel:${personal.contact.phone.replace(/\s+/g, "")}`}
                      />
                    }
                  >
                    <Phone className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                    {personal.contact.phone}
                  </Button>
                </div>

                <div className="font-mono text-[11px] text-muted-foreground">
                  Single Source of Truth:{" "}
                  <span className="text-foreground">src/data/portfolio.ts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default LeadershipAndContact;
