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
import { EditorialSectionHeader } from "./EditorialSectionHeader";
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
        className="scroll-mt-24 border-b border-border py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <EditorialSectionHeader
            indexLabel="04 / Leadership & Education"
            title="Leadership & Education"
            description="Student leadership with NSS BVCOE and BVPCSI, NYF 2025 coordination, and academic background."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Leadership & Impact Timeline */}
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                Leadership &amp; Impact Timeline
              </div>

              <div className="relative space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[9px] before:w-px before:bg-border">
                {leadership.map((item, idx) => (
                  <div key={item.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute top-5 -left-6 flex size-5 items-center justify-center rounded-full border font-mono text-[9px] ${
                        idx === 0
                          ? "border-primary bg-background text-primary"
                          : "border-border bg-background text-muted-foreground"
                      }`}
                    >
                      {idx + 1}
                    </span>

                    <Card className="border border-border bg-card ring-0 transition-colors hover:border-primary/40">
                      <CardHeader className="border-b border-border pb-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-primary">
                            <Award className="size-3.5" />
                            {item.scope}
                          </span>
                          <span className="font-mono text-[10px] text-muted-foreground">
                            {`ROLE_0${idx + 1}`}
                          </span>
                        </div>
                        <CardTitle className="pt-1 text-lg text-foreground">
                          <h3>{item.title}</h3>
                        </CardTitle>
                        <CardDescription className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Users className="size-3.5 text-primary" />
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
                              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {item.metrics.map((metric) => (
                            <Badge
                              key={metric}
                              variant="secondary"
                              className="border border-border bg-muted/60 font-mono text-[10px] text-foreground"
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
            <div id="education" className="min-w-0 scroll-mt-24 space-y-4 lg:col-span-5">
              <div className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                Academic Foundation
              </div>

              <div className="space-y-4">
                {personal.education.map((edu, idx) => (
                  <Card
                    key={edu.id}
                    className="border border-border bg-card ring-0 transition-colors hover:border-primary/40"
                  >
                    <CardHeader className="border-b border-border pb-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-primary">
                          <GraduationCap className="size-4" />
                          {edu.period}
                        </span>
                        {edu.boardOrUniversity && (
                          <Badge
                            variant="outline"
                            className="border-border bg-muted/50 font-mono text-[10px] text-foreground"
                          >
                            {edu.boardOrUniversity}
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="pt-1 text-base text-foreground sm:text-lg">
                        <h3>{edu.degree}</h3>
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
      <footer id="contact" className="scroll-mt-24 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            {/* Terminal Title Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/50 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-border" />
                  <span className="size-2.5 rounded-full bg-border" />
                  <span className="size-2.5 rounded-full bg-border" />
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <Terminal className="size-3.5 text-primary" />
                  <span>{"ashish@bvcoe:~/portfolio$ contact --verify"}</span>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-primary">
                <span className="inline-block size-1.5 rounded-full bg-primary" />
                Open to Software Developer Roles
              </span>
            </div>

            {/* Contact Terminal Body */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="space-y-2.5">
                  <p className="font-mono text-xs tracking-widest text-primary uppercase">
                    {"06 // Contact"}
                  </p>
                  <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    Get in Touch
                  </h2>
                  <p className="max-w-xl text-sm text-muted-foreground">
                    {personal.name} • {personal.role} • {personal.location}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Button
                    type="button"
                    onClick={handleCopyEmail}
                    className="bg-primary font-mono text-xs font-medium text-primary-foreground hover:bg-primary/90"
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
                    className="max-w-full border-border bg-background font-mono text-xs text-foreground hover:border-primary/40 hover:bg-muted"
                    render={<a href={`mailto:${personal.contact.email}`} />}
                  >
                    <Mail className="size-3.5 shrink-0 text-primary" />
                    <span className="truncate">{personal.contact.email}</span>
                  </Button>

                  <Button
                    nativeButton={false}
                    variant="outline"
                    className="border-border bg-background font-mono text-xs text-foreground hover:border-primary/40 hover:bg-muted"
                    render={
                      <a
                        href={personal.contact.resumePath}
                        download="Ashish_Kumar_Resume.pdf"
                      />
                    }
                  >
                    <Download className="size-3.5 text-primary" />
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
                    className="border-border bg-background font-mono text-xs text-foreground hover:bg-muted"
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
                    className="border-border bg-background font-mono text-xs text-foreground hover:bg-muted"
                    render={
                      <a
                        href={personal.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <LinkedinIcon className="size-3.5 text-primary" />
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
                    <Phone className="size-3.5 text-primary" />
                    {personal.contact.phone}
                  </Button>
                </div>

                <div className="font-mono text-[11px] text-muted-foreground">
                  Source:{" "}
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
