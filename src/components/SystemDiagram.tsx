"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, ArrowDownLeft, ArrowUpRight, Radio } from "lucide-react";
import type {
  ArchitectureFlow,
  ArchitectureNode,
  FeaturedSystem,
} from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";

export interface SystemDiagramProps {
  system: FeaturedSystem;
  className?: string;
}

const LAYER_META: Record<
  ArchitectureNode["layer"],
  { label: string; dotClass: string; badgeClass: string }
> = {
  client: {
    label: "CLIENT",
    dotClass: "bg-cyan-500",
    badgeClass:
      "border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  },
  edge: {
    label: "AUTH / EDGE",
    dotClass: "bg-zinc-500 dark:bg-zinc-300",
    badgeClass:
      "border-border bg-muted text-foreground/80",
  },
  orchestration: {
    label: "ORCHESTRATION",
    dotClass: "bg-emerald-500",
    badgeClass:
      "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  ai: {
    label: "LLM ENGINE",
    dotClass: "bg-cyan-500 dark:bg-cyan-400",
    badgeClass:
      "border-cyan-500/35 bg-cyan-500/10 text-cyan-800 dark:text-cyan-200",
  },
  data: {
    label: "DATA LAYER",
    dotClass: "bg-emerald-500 dark:bg-emerald-400",
    badgeClass:
      "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
};

interface ConnectorArrowProps {
  markerId: string;
  orientation: "horizontal" | "vertical";
  state: "idle" | "outgoing" | "incoming";
  protocol?: string;
  latency?: string;
  reducedMotion: boolean;
}

function ConnectorArrow({
  markerId,
  orientation,
  state,
  protocol,
  latency,
  reducedMotion,
}: ConnectorArrowProps) {
  const strokeColor =
    state === "outgoing"
      ? "#10B981"
      : state === "incoming"
        ? "#06B6D4"
        : "#71717A";

  const isHighlighted = state !== "idle";
  const pulseColor = state === "incoming" ? "#06B6D4" : "#10B981";

  if (orientation === "horizontal") {
    return (
      <div className="flex w-20 shrink-0 flex-col items-center justify-center gap-1.5 px-1">
        {protocol && (
          <span
            className={`max-w-full truncate rounded border px-1.5 py-0.5 font-mono text-[9px] transition-colors ${
              state === "outgoing"
                ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200"
                : state === "incoming"
                  ? "border-cyan-500/50 bg-cyan-500/15 text-cyan-800 dark:text-cyan-200"
                  : "border-border bg-card text-muted-foreground"
            }`}
            title={latency ? `${protocol} (${latency})` : protocol}
          >
            {protocol}
          </span>
        )}

        <svg
          viewBox="0 0 72 20"
          className="h-5 w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <marker
              id={markerId}
              markerWidth="7"
              markerHeight="7"
              refX="6"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 7 3.5, 0 7" fill={strokeColor} />
            </marker>
          </defs>

          <line
            x1="2"
            y1="10"
            x2="62"
            y2="10"
            stroke="var(--border)"
            strokeWidth="1.75"
          />

          {!reducedMotion ? (
            <motion.line
              x1="2"
              y1="10"
              x2="62"
              y2="10"
              stroke={isHighlighted ? pulseColor : "#10B981"}
              strokeOpacity={isHighlighted ? 0.95 : 0.45}
              strokeWidth={isHighlighted ? 2.25 : 1.5}
              strokeDasharray="5 5"
              markerEnd={`url(#${markerId})`}
              animate={{ strokeDashoffset: [20, 0] }}
              transition={{
                repeat: Infinity,
                duration: isHighlighted ? 0.9 : 2.1,
                ease: "linear",
              }}
            />
          ) : (
            <line
              x1="2"
              y1="10"
              x2="62"
              y2="10"
              stroke={isHighlighted ? pulseColor : "#71717A"}
              strokeWidth={isHighlighted ? 2.25 : 1.5}
              markerEnd={`url(#${markerId})`}
            />
          )}
        </svg>

        {latency && (
          <span className="font-mono text-[9px] text-muted-foreground">{latency}</span>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-3 py-1">
      <svg
        viewBox="0 0 24 44"
        className="h-11 w-6 shrink-0 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <marker
            id={markerId}
            markerWidth="7"
            markerHeight="7"
            refX="3.5"
            refY="6"
            orient="auto"
          >
            <polygon points="0 0, 7 0, 3.5 7" fill={strokeColor} />
          </marker>
        </defs>

        <line
          x1="12"
          y1="2"
          x2="12"
          y2="36"
          stroke="var(--border)"
          strokeWidth="1.75"
        />

        {!reducedMotion ? (
          <motion.line
            x1="12"
            y1="2"
            x2="12"
            y2="36"
            stroke={isHighlighted ? pulseColor : "#10B981"}
            strokeOpacity={isHighlighted ? 0.95 : 0.45}
            strokeWidth={isHighlighted ? 2.25 : 1.5}
            strokeDasharray="5 5"
            markerEnd={`url(#${markerId})`}
            animate={{ strokeDashoffset: [20, 0] }}
            transition={{
              repeat: Infinity,
              duration: isHighlighted ? 0.9 : 2.1,
              ease: "linear",
            }}
          />
        ) : (
          <line
            x1="12"
            y1="2"
            x2="12"
            y2="36"
            stroke={isHighlighted ? pulseColor : "#71717A"}
            strokeWidth={isHighlighted ? 2.25 : 1.5}
            markerEnd={`url(#${markerId})`}
          />
        )}
      </svg>

      {(protocol || latency) && (
        <div className="flex flex-wrap items-center gap-1.5">
          {protocol && (
            <span
              className={`rounded border px-2 py-0.5 font-mono text-[10px] ${
                state === "outgoing"
                  ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200"
                  : state === "incoming"
                    ? "border-cyan-500/50 bg-cyan-500/15 text-cyan-800 dark:text-cyan-200"
                    : "border-border bg-card text-muted-foreground"
              }`}
            >
              {protocol}
            </span>
          )}
          {latency && (
            <span className="font-mono text-[10px] text-muted-foreground">
              {latency}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export function SystemDiagram({ system, className = "" }: SystemDiagramProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { nodes, flows, overview } = system.architecture;

  const [pinnedNodeId, setPinnedNodeId] = useState<string>(nodes[0]?.id ?? "");
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const activeNodeId = hoveredNodeId ?? pinnedNodeId ?? nodes[0]?.id ?? "";
  const activeNode = nodes.find((n) => n.id === activeNodeId) ?? nodes[0];

  const incomingFlows = flows.filter((f) => f.toNodeId === activeNodeId);
  const outgoingFlows = flows.filter((f) => f.fromNodeId === activeNodeId);

  const connectedIncomingNodeIds = new Set(incomingFlows.map((f) => f.fromNodeId));
  const connectedOutgoingNodeIds = new Set(outgoingFlows.map((f) => f.toNodeId));

  const sequentialPairs = new Set(
    nodes.slice(0, -1).map((node, idx) => `${node.id}->${nodes[idx + 1].id}`)
  );
  const returnOrBranchFlows = flows.filter(
    (flow) => !sequentialPairs.has(`${flow.fromNodeId}->${flow.toNodeId}`)
  );

  function getConnectorState(
    fromId: string,
    toId: string,
    flow?: ArchitectureFlow
  ): "idle" | "outgoing" | "incoming" {
    if (!flow) return "idle";
    if (flow.fromNodeId === activeNodeId && flow.toNodeId === toId) {
      return "outgoing";
    }
    if (flow.toNodeId === activeNodeId && flow.fromNodeId === fromId) {
      return "incoming";
    }
    return "idle";
  }

  const sanitizedSysId = system.id.replace(/[^a-zA-Z0-9_-]/g, "");

  return (
    <div
      className={`rounded-xl border border-border bg-muted/25 p-4 sm:p-5 ${className}`}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
            <Activity className="size-3.5" />
            <span>{`SYSTEM_TOPOLOGY // ${system.slug}`}</span>
          </div>
          <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground">
            {overview}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-1 text-emerald-700 dark:text-emerald-300">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Outgoing / Active
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/35 bg-cyan-500/10 px-2 py-1 text-cyan-700 dark:text-cyan-300">
            <span className="size-1.5 rounded-full bg-cyan-500" />
            Incoming Path
          </span>
        </div>
      </div>

      {/* Desktop Horizontal Flow */}
      <div className="hidden lg:block">
        <div className="flex items-stretch justify-between overflow-x-auto pb-2">
          {nodes.map((node, index) => {
            const isActive = node.id === activeNodeId;
            const isIncomingNeighbor = connectedIncomingNodeIds.has(node.id);
            const isOutgoingNeighbor = connectedOutgoingNodeIds.has(node.id);
            const meta = LAYER_META[node.layer];

            const nextNode = nodes[index + 1];
            const directFlow = nextNode
              ? flows.find(
                  (f) => f.fromNodeId === node.id && f.toNodeId === nextNode.id
                )
              : undefined;

            const connectorState = nextNode
              ? getConnectorState(node.id, nextNode.id, directFlow)
              : "idle";

            return (
              <div key={node.id} className="flex min-w-0 flex-1 items-center">
                <motion.button
                  type="button"
                  onMouseEnter={() => setHoveredNodeId(node.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  onFocus={() => setHoveredNodeId(node.id)}
                  onBlur={() => setHoveredNodeId(null)}
                  onClick={() => setPinnedNodeId(node.id)}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  className={`flex h-full min-w-[162px] flex-1 flex-col justify-between rounded-xl border bg-card p-3.5 text-left transition-all outline-none ${
                    isActive
                      ? "border-emerald-500 shadow-[0_0_24px_-8px_rgba(16,185,129,0.45)] ring-1 ring-emerald-500/40"
                      : isOutgoingNeighbor
                        ? "border-emerald-500/60"
                        : isIncomingNeighbor
                          ? "border-cyan-500/70 shadow-[0_0_20px_-10px_rgba(6,182,212,0.4)]"
                          : "border-border hover:border-foreground/30"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[9px] tracking-wide ${meta.badgeClass}`}
                      >
                        <span className={`size-1.5 rounded-full ${meta.dotClass}`} />
                        {meta.label}
                      </span>
                      {isActive && (
                        <Radio className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                      )}
                    </div>

                    <div className="mt-2.5 text-xs font-semibold leading-snug text-foreground">
                      {node.label}
                    </div>
                    <div className="mt-1 font-mono text-[10px] text-muted-foreground">
                      {node.tech}
                    </div>
                  </div>

                  {(node.protocolBadge || node.latencyBadge) && (
                    <div className="mt-3 flex flex-wrap gap-1 border-t border-border pt-2">
                      {node.protocolBadge && (
                        <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[9px] text-cyan-700 dark:text-cyan-300">
                          {node.protocolBadge}
                        </span>
                      )}
                      {node.latencyBadge && (
                        <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[9px] text-emerald-700 dark:text-emerald-300">
                          {node.latencyBadge}
                        </span>
                      )}
                    </div>
                  )}
                </motion.button>

                {nextNode && (
                  <ConnectorArrow
                    markerId={`arrow-h-${sanitizedSysId}-${index}`}
                    orientation="horizontal"
                    state={connectorState}
                    protocol={directFlow?.protocol}
                    latency={directFlow?.latency}
                    reducedMotion={prefersReducedMotion}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile / Tablet Vertical Flow */}
      <div className="flex flex-col lg:hidden">
        {nodes.map((node, index) => {
          const isActive = node.id === activeNodeId;
          const isIncomingNeighbor = connectedIncomingNodeIds.has(node.id);
          const isOutgoingNeighbor = connectedOutgoingNodeIds.has(node.id);
          const meta = LAYER_META[node.layer];

          const nextNode = nodes[index + 1];
          const directFlow = nextNode
            ? flows.find(
                (f) => f.fromNodeId === node.id && f.toNodeId === nextNode.id
              )
            : undefined;
          const connectorState = nextNode
            ? getConnectorState(node.id, nextNode.id, directFlow)
            : "idle";

          return (
            <div key={node.id} className="flex flex-col">
              <button
                type="button"
                onClick={() => setPinnedNodeId(node.id)}
                className={`w-full rounded-xl border bg-card p-3.5 text-left transition-all ${
                  isActive
                    ? "border-emerald-500 shadow-[0_0_22px_-8px_rgba(16,185,129,0.45)] ring-1 ring-emerald-500/40"
                    : isOutgoingNeighbor
                      ? "border-emerald-500/60"
                      : isIncomingNeighbor
                        ? "border-cyan-500/70"
                        : "border-border"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[9px] ${meta.badgeClass}`}
                  >
                    <span className={`size-1.5 rounded-full ${meta.dotClass}`} />
                    {meta.label}
                  </span>
                  {node.latencyBadge && (
                    <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                      {node.latencyBadge}
                    </span>
                  )}
                </div>
                <div className="mt-2 text-sm font-semibold text-foreground">
                  {node.label}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                  {node.tech}
                </div>
              </button>

              {nextNode && (
                <ConnectorArrow
                  markerId={`arrow-v-${sanitizedSysId}-${index}`}
                  orientation="vertical"
                  state={connectorState}
                  protocol={directFlow?.protocol}
                  latency={directFlow?.latency}
                  reducedMotion={prefersReducedMotion}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Feedback / Non-sequential Return Loops */}
      {returnOrBranchFlows.length > 0 && (
        <div className="mt-4 space-y-2 border-t border-border pt-3">
          <div className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
            Reactive / Return Data Paths
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {returnOrBranchFlows.map((flow, idx) => {
              const isOut = flow.fromNodeId === activeNodeId;
              const isIn = flow.toNodeId === activeNodeId;
              const activeStroke = isOut
                ? "#10B981"
                : isIn
                  ? "#06B6D4"
                  : "#71717A";

              return (
                <div
                  key={`${flow.fromNodeId}-${flow.toNodeId}-${idx}`}
                  className={`flex items-center justify-between gap-3 rounded-lg border bg-card px-3 py-2.5 transition-colors ${
                    isOut
                      ? "border-emerald-500/60 bg-emerald-500/[0.06]"
                      : isIn
                        ? "border-cyan-500/60 bg-cyan-500/[0.06]"
                        : "border-border"
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                      <span className="text-foreground">{flow.from}</span>
                      <span className="text-muted-foreground">→</span>
                      <span className="text-cyan-700 dark:text-cyan-300">
                        {flow.to}
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      {flow.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <Badge
                      variant="outline"
                      className="border-cyan-500/40 bg-cyan-500/10 font-mono text-[10px] text-cyan-800 dark:text-cyan-200"
                    >
                      {flow.protocol}
                    </Badge>
                    <svg
                      viewBox="0 0 48 10"
                      className="h-2.5 w-12"
                      aria-hidden="true"
                    >
                      {!prefersReducedMotion ? (
                        <motion.line
                          x1="2"
                          y1="5"
                          x2="46"
                          y2="5"
                          stroke={activeStroke}
                          strokeWidth="1.75"
                          strokeDasharray="4 4"
                          animate={{ strokeDashoffset: [16, 0] }}
                          transition={{
                            repeat: Infinity,
                            duration: isOut || isIn ? 0.9 : 2,
                            ease: "linear",
                          }}
                        />
                      ) : (
                        <line
                          x1="2"
                          y1="5"
                          x2="46"
                          y2="5"
                          stroke={activeStroke}
                          strokeWidth="1.75"
                        />
                      )}
                    </svg>
                    {flow.latency && (
                      <span className="font-mono text-[9px] text-muted-foreground">
                        {flow.latency}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Active Node & Path Inspector */}
      {activeNode && (
        <div className="mt-4 rounded-xl border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {`NODE_INSPECTOR // ${activeNode.label}`}
              </span>
              {activeNode.protocolBadge && (
                <Badge
                  variant="outline"
                  className="border-cyan-500/35 bg-cyan-500/10 font-mono text-[10px] text-cyan-700 dark:text-cyan-300"
                >
                  {activeNode.protocolBadge}
                </Badge>
              )}
              {activeNode.latencyBadge && (
                <Badge
                  variant="outline"
                  className="border-emerald-500/35 bg-emerald-500/10 font-mono text-[10px] text-emerald-700 dark:text-emerald-300"
                >
                  {activeNode.latencyBadge}
                </Badge>
              )}
            </div>
            <span className="font-mono text-[11px] text-muted-foreground">
              Hover or click any node to trace paths
            </span>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-foreground/85 sm:text-sm">
            {activeNode.detail}
          </p>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-muted/35 p-3">
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] text-cyan-700 uppercase dark:text-cyan-400">
                <ArrowDownLeft className="size-3.5" />
                Incoming Data Paths ({incomingFlows.length})
              </div>
              {incomingFlows.length > 0 ? (
                <ul className="space-y-1.5">
                  {incomingFlows.map((flow) => (
                    <li
                      key={`${flow.fromNodeId}->${flow.toNodeId}`}
                      className="flex flex-wrap items-center justify-between gap-1.5 text-xs text-foreground/85"
                    >
                      <span>From {flow.from}</span>
                      <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[10px] text-cyan-800 dark:text-cyan-200">
                        {flow.protocol}
                        {flow.latency ? ` • ${flow.latency}` : ""}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-mono text-[11px] text-muted-foreground">
                  Entry boundary (user-initiated)
                </p>
              )}
            </div>

            <div className="rounded-lg border border-border bg-muted/35 p-3">
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] text-emerald-700 uppercase dark:text-emerald-400">
                <ArrowUpRight className="size-3.5" />
                Outgoing Data Paths ({outgoingFlows.length})
              </div>
              {outgoingFlows.length > 0 ? (
                <ul className="space-y-1.5">
                  {outgoingFlows.map((flow) => (
                    <li
                      key={`${flow.fromNodeId}->${flow.toNodeId}`}
                      className="flex flex-wrap items-center justify-between gap-1.5 text-xs text-foreground/85"
                    >
                      <span>To {flow.to}</span>
                      <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] text-emerald-800 dark:text-emerald-200">
                        {flow.protocol}
                        {flow.latency ? ` • ${flow.latency}` : ""}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-mono text-[11px] text-muted-foreground">
                  Terminal persistence sink
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SystemDiagram;
