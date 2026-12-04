"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import {
  AlertCircle,
  Bot,
  Mail,
  MessageSquare,
  RotateCcw,
  Send,
  Square,
  User,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const RECRUITER_STARTER_PROMPTS = [
  "Walk me through your DRDO AI Mock Interview architecture",
  "Why did you choose Convex + n8n over traditional REST?",
  "Summarize Ashish's backend & database stack",
  "Tell me about his leadership roles at BVCOE",
] as const;

export interface AskAiDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pendingPrompt?: string | null;
  onClearPendingPrompt?: () => void;
}

export function AskAiDrawer({
  open,
  onOpenChange,
  pendingPrompt,
  onClearPendingPrompt,
}: AskAiDrawerProps) {
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/chat" }),
    []
  );

  const {
    messages,
    sendMessage,
    status,
    error,
    stop,
    setMessages,
    clearError,
  } = useChat({ transport });

  const isGenerating = status === "streaming" || status === "submitted";

  useEffect(() => {
    if (!open || !pendingPrompt) return;
    clearError();
    void sendMessage({ text: pendingPrompt });
    onClearPendingPrompt?.();
  }, [open, pendingPrompt, sendMessage, clearError, onClearPendingPrompt]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  function handleSend(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isGenerating) return;
    clearError();
    void sendMessage({ text: trimmed });
    setInput("");
  }

  function handleResetChat() {
    if (isGenerating) {
      stop();
    }
    clearError();
    setMessages([]);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col border-border bg-background p-0 text-foreground sm:max-w-lg"
      >
        <SheetHeader className="border-b border-border bg-card px-5 py-4 pr-12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge
              variant="outline"
              className="border-primary/35 bg-primary/10 font-mono text-[10px] text-primary"
            >
              <MessageSquare className="size-3" />
              PORTFOLIO_ASSISTANT // GEMINI
            </Badge>

            {isGenerating ? (
              <Badge
                variant="outline"
                className="border-primary/40 bg-primary/10 font-mono text-[10px] text-primary"
              >
                <span className="mr-1.5 inline-block size-1.5 rounded-full bg-primary" />
                Streaming...
              </Badge>
            ) : messages.length > 0 ? (
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={handleResetChat}
                className="font-mono text-[11px] text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="size-3" />
                Reset
              </Button>
            ) : null}
          </div>

          <SheetTitle className="mt-1 flex items-center gap-2 text-base text-foreground">
            <Bot className="size-4 text-primary" />
            Ask Ashish&apos;s AI
          </SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">
            Answers questions grounded directly in{" "}
            <code className="font-mono text-foreground">src/data/portfolio.ts</code>.
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="min-h-0 flex-1 px-5 py-4">
          {messages.length === 0 ? (
            <div className="space-y-5 py-2">
              <div className="rounded-xl border border-border bg-card p-4">
                <div className="font-mono text-[11px] text-primary uppercase">
                  Verified Profile Assistant
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Ask about Ashish&apos;s DRDO (SSPL) internship, CIMSME
                  frontend work, B.Tech CSE (BVCOE) education, NSS &amp; BVPCSI
                  leadership, or architectural trade-offs across his 3 systems.
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                  Starter Prompts
                </div>
                <div className="grid gap-2">
                  {RECRUITER_STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      disabled={isGenerating}
                      onClick={() => handleSend(prompt)}
                      className="flex items-center justify-between gap-2 rounded-xl border border-border bg-card px-3.5 py-2.5 text-left font-mono text-xs text-foreground transition-colors hover:border-primary/50 hover:bg-muted disabled:pointer-events-none disabled:opacity-50"
                    >
                      <span>{prompt}</span>
                      <MessageSquare className="size-3.5 shrink-0 text-primary" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => {
                const isUser = message.role === "user";
                const textParts = message.parts.filter(
                  (part): part is Extract<typeof part, { type: "text" }> =>
                    part.type === "text"
                );

                return (
                  <div
                    key={message.id}
                    className={`flex flex-col gap-1.5 ${
                      isUser ? "items-end" : "items-start"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {isUser ? (
                        <>
                          <span>You</span>
                          <User className="size-3 text-foreground" />
                        </>
                      ) : (
                        <>
                          <Bot className="size-3 text-primary" />
                          <span>Ashish&apos;s AI</span>
                        </>
                      )}
                    </div>

                    <div
                      className={`max-w-[92%] rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                        isUser
                          ? "border-primary/40 bg-primary/10 text-foreground"
                          : "border-border bg-card text-foreground"
                      }`}
                    >
                      {textParts.length > 0 ? (
                        <div className="space-y-2 whitespace-pre-wrap">
                          {textParts.map((part, idx) => (
                            <p key={`${message.id}-text-${idx}`}>{part.text}</p>
                          ))}
                        </div>
                      ) : (
                        <span className="font-mono text-[11px] text-muted-foreground">
                          Thinking...
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}

              {isGenerating && (
                <div className="flex items-center gap-2 font-mono text-[11px] text-primary">
                  <span className="inline-block size-2 rounded-full bg-primary" />
                  <span>Streaming response...</span>
                </div>
              )}

              {error && (
                <div className="rounded-xl border border-destructive/35 bg-destructive/10 p-3 text-xs text-destructive">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium">
                    <AlertCircle className="size-3.5" />
                    Stream Error
                  </div>
                  <p className="mt-1 opacity-90">
                    {error.message || "Unable to connect to /api/chat right now."}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <Button
                      nativeButton={false}
                      variant="outline"
                      size="xs"
                      className="border-destructive/40 bg-background font-mono text-[11px] text-foreground hover:bg-muted"
                      render={
                        <a href={`mailto:${PORTFOLIO_DATA.personal.contact.email}`} />
                      }
                    >
                      <Mail className="size-3" />
                      {PORTFOLIO_DATA.personal.contact.email}
                    </Button>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>
          )}
        </ScrollArea>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="flex items-center gap-2 border-t border-border bg-card p-4"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about DRDO, Convex, n8n, CoinPath, DSA..."
            aria-label="Ask Ashish's AI"
            disabled={isGenerating}
            className="h-9 border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary"
          />

          {isGenerating ? (
            <Button
              type="button"
              size="icon-lg"
              variant="outline"
              onClick={() => stop()}
              aria-label="Stop streaming"
              className="border-primary/40 bg-primary/10 text-primary hover:bg-primary/20"
            >
              <Square className="size-3.5 fill-current" />
            </Button>
          ) : (
            <Button
              type="submit"
              size="icon-lg"
              disabled={!input.trim()}
              aria-label="Send message"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Send className="size-4" />
            </Button>
          )}
        </form>
      </SheetContent>
    </Sheet>
  );
}

export default AskAiDrawer;
