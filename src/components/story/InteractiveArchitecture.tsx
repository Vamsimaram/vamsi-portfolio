"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * InteractiveArchitecture — an animated system diagram.
 *
 * Nodes are laid out on two lanes and connected by curved edges. A request
 * pulse travels the `flow` path on a loop to show how a request moves through
 * the system. Hovering a node lifts it and shows a quick tooltip; selecting a
 * node opens a detail panel below with its purpose and the reasoning behind it.
 */

type Node = {
  id: string;
  label: string;
  tech: string;
  row: number;
  purpose: string;
  why: string;
};

type Arch = {
  nodes: readonly Node[];
  edges: readonly (readonly [string, string])[];
  flow: readonly string[];
};

const VB = { w: 1000, h: 340 };
const LANE_Y = [116, 246];
const r2 = (n: number) => Math.round(n * 100) / 100;

export function InteractiveArchitecture({ arch, accent }: { arch: Arch; accent: string }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const positioned = useMemo(() => {
    const byRow = new Map<number, Node[]>();
    arch.nodes.forEach((n) => {
      const a = byRow.get(n.row) ?? [];
      a.push(n);
      byRow.set(n.row, a);
    });
    const pos = new Map<string, { x: number; y: number }>();
    byRow.forEach((rowNodes, row) => {
      const n = rowNodes.length;
      rowNodes.forEach((node, i) => {
        const x = n === 1 ? VB.w / 2 : r2(120 + (VB.w - 240) * (i / (n - 1)));
        pos.set(node.id, { x, y: LANE_Y[row] ?? LANE_Y[0] });
      });
    });
    return pos;
  }, [arch]);

  const edgePaths = useMemo(
    () =>
      arch.edges.map(([from, to]) => {
        const a = positioned.get(from)!;
        const b = positioned.get(to)!;
        const mx = r2((a.x + b.x) / 2);
        return { d: `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`, from, to };
      }),
    [arch, positioned]
  );

  const flowPath = useMemo(() => {
    const pts = arch.flow.map((id) => positioned.get(id)!).filter(Boolean);
    if (pts.length === 0) return "";
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const cur = pts[i];
      const mx = r2((prev.x + cur.x) / 2);
      d += ` C ${mx} ${prev.y}, ${mx} ${cur.y}, ${cur.x} ${cur.y}`;
    }
    return d;
  }, [arch, positioned]);

  const selectedNode = arch.nodes.find((n) => n.id === selected) ?? null;

  return (
    <div>
      <div
        className="relative w-full overflow-hidden rounded-2xl"
        style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
      >
        <svg viewBox={`0 0 ${VB.w} ${VB.h}`} className="w-full" style={{ display: "block" }}>
          <defs>
            <linearGradient id="arch-flow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={accent} stopOpacity="0" />
              <stop offset="50%" stopColor={accent} stopOpacity="0.9" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* edges */}
          <g fill="none">
            {edgePaths.map((e, i) => {
              const lit = hovered === e.from || hovered === e.to || selected === e.from || selected === e.to;
              return (
                <path
                  key={i}
                  d={e.d}
                  stroke={lit ? accent : "var(--border-hi)"}
                  strokeWidth={lit ? 1.6 : 1}
                  style={{ transition: "stroke 0.3s var(--ease), stroke-width 0.3s var(--ease)" }}
                />
              );
            })}
          </g>

          {/* traveling request pulse */}
          {flowPath && (
            <>
              <circle r="8" fill={accent} opacity="0.18">
                <animateMotion dur="6s" repeatCount="indefinite" path={flowPath} />
              </circle>
              <circle r="3.5" fill={accent}>
                <animateMotion dur="6s" repeatCount="indefinite" path={flowPath} />
              </circle>
            </>
          )}

          {/* nodes */}
          {arch.nodes.map((n) => {
            const p = positioned.get(n.id)!;
            const isHot = hovered === n.id || selected === n.id;
            return (
              <g
                key={n.id}
                transform={`translate(${p.x} ${p.y})`}
                onMouseEnter={() => setHovered(n.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => setSelected((s) => (s === n.id ? null : n.id))}
                style={{ cursor: "pointer" }}
              >
                <rect
                  x={-64}
                  y={-26}
                  width={128}
                  height={52}
                  rx={12}
                  fill={isHot ? "var(--surface-hi)" : "var(--surface-2)"}
                  stroke={isHot ? accent : "var(--border-hi)"}
                  strokeWidth={isHot ? 1.5 : 1}
                  style={{ transition: "all 0.3s var(--ease)" }}
                />
                <text
                  textAnchor="middle"
                  y={-3}
                  fill="var(--text)"
                  fontFamily="var(--font-bricolage), sans-serif"
                  fontSize="15"
                  fontWeight="600"
                  letterSpacing="-0.01em"
                >
                  {n.label}
                </text>
                <text
                  textAnchor="middle"
                  y={13}
                  fill="var(--text-faint)"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                  fontSize="9.5"
                  letterSpacing="0.04em"
                >
                  {n.tech}
                </text>
              </g>
            );
          })}
        </svg>

        {/* hover tooltip */}
        <div className="pointer-events-none absolute left-4 top-4">
          <AnimatePresence>
            {hovered && !selected && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="max-w-xs rounded-lg px-3 py-2"
                style={{ background: "var(--ceramic-hi)", border: "1px solid var(--border-hi)", backdropFilter: "blur(8px)" }}
              >
                <p className="text-[12px] leading-snug" style={{ color: "var(--text-dim)" }}>
                  {arch.nodes.find((n) => n.id === hovered)?.purpose}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="pointer-events-none absolute bottom-3 right-4 font-mono text-[10px]" style={{ color: "var(--text-faint)" }}>
          hover a node · click for detail
        </div>
      </div>

      {/* selected detail panel */}
      <AnimatePresence mode="wait">
        {selectedNode && (
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div
              className="mt-4 rounded-2xl p-6"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <div className="flex items-baseline gap-3">
                <h4 className="font-display text-[22px]" style={{ letterSpacing: "-0.02em" }}>
                  {selectedNode.label}
                </h4>
                <span className="pill" style={{ color: accent, borderColor: "var(--border-hi)" }}>
                  {selectedNode.tech}
                </span>
              </div>
              <div className="mt-4 grid gap-5 md:grid-cols-2">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--text-faint)" }}>
                    Purpose
                  </div>
                  <p className="mt-1.5 text-[14px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
                    {selectedNode.purpose}
                  </p>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--text-faint)" }}>
                    Why it's here
                  </div>
                  <p className="mt-1.5 text-[14px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
                    {selectedNode.why}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
