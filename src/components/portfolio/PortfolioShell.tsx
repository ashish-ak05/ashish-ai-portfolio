"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AskAiDrawer } from "./AskAiDrawer";

interface AskAIContextValue {
  isOpen: boolean;
  openAskAI: (initialPrompt?: string) => void;
  closeAskAI: () => void;
}

const AskAIContext = createContext<AskAIContextValue | null>(null);

export function useAskAI() {
  const ctx = useContext(AskAIContext);
  if (!ctx) {
    throw new Error("useAskAI must be used within PortfolioShell");
  }
  return ctx;
}

export function PortfolioShell({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);

  const openAskAI = useCallback((initialPrompt?: string) => {
    if (initialPrompt?.trim()) {
      setPendingPrompt(initialPrompt.trim());
    }
    setIsOpen(true);
  }, []);

  const closeAskAI = useCallback(() => {
    setIsOpen(false);
  }, []);

  const clearPendingPrompt = useCallback(() => {
    setPendingPrompt(null);
  }, []);

  return (
    <AskAIContext.Provider value={{ isOpen, openAskAI, closeAskAI }}>
      {children}

      {!isOpen && (
        <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
          <Button
            type="button"
            onClick={() => openAskAI()}
            aria-label="Ask Ashish's AI Assistant"
            className="h-9 rounded-full border border-border bg-card px-4 font-mono text-xs font-medium text-foreground shadow-sm transition-colors hover:border-primary/60 hover:bg-muted"
          >
            <span className="inline-block size-1.5 rounded-full bg-primary" />
            <MessageSquare className="size-3.5 text-primary" />
            <span>Ask Ashish&apos;s AI</span>
          </Button>
        </div>
      )}

      <AskAiDrawer
        open={isOpen}
        onOpenChange={setIsOpen}
        pendingPrompt={pendingPrompt}
        onClearPendingPrompt={clearPendingPrompt}
      />
    </AskAIContext.Provider>
  );
}
