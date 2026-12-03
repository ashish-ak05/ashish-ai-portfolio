"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bot } from "lucide-react";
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
  const prefersReducedMotion = useReducedMotion();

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

      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.96 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6"
          >
            <Button
              type="button"
              onClick={() => openAskAI()}
              aria-label="Ask Ashish's AI Assistant"
              className="h-10 rounded-full border border-emerald-500/40 bg-card/95 px-4 font-mono text-xs font-medium text-emerald-700 shadow-lg shadow-black/10 backdrop-blur-md transition-all hover:border-emerald-500/70 hover:bg-card hover:text-emerald-800 dark:text-emerald-200 dark:shadow-[0_0_28px_-8px_rgba(16,185,129,0.65)] dark:hover:text-emerald-100"
            >
              <span className="status-dot-emerald mr-0.5 inline-block size-1.5 rounded-full" />
              <Bot className="size-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Ask Ashish&apos;s AI ✨</span>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <AskAiDrawer
        open={isOpen}
        onOpenChange={setIsOpen}
        pendingPrompt={pendingPrompt}
        onClearPendingPrompt={clearPendingPrompt}
      />
    </AskAIContext.Provider>
  );
}
