"use client";

import { useId, useMemo } from "react";

/**
 * GenerativeCover — distinct cover art per story.
 *
 * We have no real product screenshots, and faking them would be dishonest.
 * Instead every story gets its OWN motif that echoes what it does:
 *   ledger  — settlement bars over a baseline (payments)
 *   network — a mesh with a gate line (rate limiting)
 *   queue   — jobs moving down a lane with a dead-letter branch (scheduler)
 *   neural  — radiating arcs and a token stream (LLM gateway)
 * All share the graphite field + accent bloom so the set stays cohesive.
 */

type Variant =
  | "ledger"
  | "network"
  | "queue"
  | "neural"
  | "fanout"
  | "vector"
  | "toggle"
  | "stream"
  | "gateway"
  | "logstream";

function seeded(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const r2 = (n: number) => Math.round(n * 100) / 100;

const W = 800;
const H = 450;

export function GenerativeCover({
  id,
  accent,
  variant = "network",
  className,
  animate = true,
}: {
  id: string;
  accent: string;
  variant?: Variant;
  className?: string;
  animate?: boolean;
}) {
  const uid = useId().replace(/:/g, "");

  const motif = useMemo(() => {
    const rnd = seeded(id);
    switch (variant) {
      case "ledger":
        return ledger(rnd, accent, animate);
      case "queue":
        return queue(rnd, accent, animate);
      case "neural":
        return neural(rnd, accent, animate);
      case "fanout":
        return fanout(rnd, accent, animate);
      case "vector":
        return vector(rnd, accent, animate);
      case "toggle":
        return toggle(rnd, accent, animate);
      case "stream":
        return stream(rnd, accent, animate);
      case "gateway":
        return gateway(rnd, accent, animate);
      case "logstream":
        return logstream(rnd, accent, animate);
      default:
        return network(rnd, accent, animate);
    }
  }, [id, accent, variant, animate]);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id={`base-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#17171b" />
          <stop offset="55%" stopColor="#101013" />
          <stop offset="100%" stopColor="#0b0b0d" />
        </linearGradient>
        <radialGradient id={`bloom-${uid}`} cx="30%" cy="26%" r="60%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.4" />
          <stop offset="45%" stopColor={accent} stopOpacity="0.1" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={W} height={H} fill={`url(#base-${uid})`} />
      <rect width={W} height={H} fill={`url(#bloom-${uid})`} />

      {/* faint grid shared across all covers */}
      <g stroke="rgba(243,238,228,0.035)" strokeWidth="1">
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`v${i}`} x1={(W / 8) * i} y1={0} x2={(W / 8) * i} y2={H} />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={`h${i}`} x1={0} y1={(H / 4) * i} x2={W} y2={(H / 4) * i} />
        ))}
      </g>

      {motif}
    </svg>
  );
}

/* ---------------- motifs ---------------- */

type Rnd = () => number;

// PAYMENTS — settlement bars rising from a baseline, one highlighted.
function ledger(rnd: Rnd, accent: string, animate: boolean) {
  const baseY = 340;
  const n = 11;
  const gap = (W - 160) / n;
  const bars = Array.from({ length: n }).map((_, i) => {
    const h = r2(40 + rnd() * 180);
    return { x: r2(96 + i * gap), h, hi: i === Math.floor(n * 0.62) };
  });
  return (
    <g>
      <line x1={80} y1={baseY} x2={W - 60} y2={baseY} stroke="rgba(243,238,228,0.25)" strokeWidth="1.25" />
      {bars.map((b, i) => (
        <g key={i}>
          <rect
            x={b.x}
            y={baseY - b.h}
            width={gap * 0.42}
            height={b.h}
            rx={3}
            fill={b.hi ? accent : "rgba(243,238,228,0.14)"}
            opacity={b.hi ? 0.9 : 1}
          />
          {b.hi && (
            <rect x={b.x} y={baseY - b.h - 14} width={gap * 0.42} height={5} rx={2.5} fill={accent} />
          )}
        </g>
      ))}
      {animate && (
        <circle r="4" fill={accent}>
          <animate attributeName="cx" values={`96;${W - 100};96`} dur="7s" repeatCount="indefinite" />
          <animate attributeName="cy" values={`${baseY};${baseY};${baseY}`} dur="7s" repeatCount="indefinite" />
        </circle>
      )}
    </g>
  );
}

// RATE LIMITER — a node mesh with a vertical gate line through the middle.
function network(rnd: Rnd, accent: string, animate: boolean) {
  const nodes = Array.from({ length: 14 }).map(() => ({
    x: r2(90 + rnd() * (W - 180)),
    y: r2(70 + rnd() * (H - 140)),
  }));
  const edges: [number, number][] = [];
  nodes.forEach((_, i) => {
    const j = (i + 1 + Math.floor(rnd() * 3)) % nodes.length;
    edges.push([i, j]);
  });
  const gateX = W * 0.52;
  return (
    <g>
      <g stroke="rgba(243,238,228,0.12)" strokeWidth="1" fill="none">
        {edges.map(([a, b], i) => (
          <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} />
        ))}
      </g>
      {/* gate */}
      <line x1={gateX} y1={50} x2={gateX} y2={H - 50} stroke={accent} strokeWidth="1.5" strokeDasharray="4 6" opacity="0.7" />
      {nodes.map((nd, i) => (
        <circle key={i} cx={nd.x} cy={nd.y} r={nd.x < gateX ? 3.4 : 4.4} fill={nd.x < gateX ? "rgba(243,238,228,0.5)" : accent} />
      ))}
      {animate &&
        edges.slice(0, 3).map(([a, b], i) => (
          <circle key={`s${i}`} r="2.6" fill={accent}>
            <animate attributeName="cx" values={`${nodes[a].x};${nodes[b].x}`} dur={`${3 + i}s`} repeatCount="indefinite" />
            <animate attributeName="cy" values={`${nodes[a].y};${nodes[b].y}`} dur={`${3 + i}s`} repeatCount="indefinite" />
          </circle>
        ))}
    </g>
  );
}

// SCHEDULER — jobs marching down a lane, one branching to a dead-letter box.
function queue(rnd: Rnd, accent: string, _animate: boolean) {
  const laneY = 190;
  const n = 6;
  const gap = (W - 220) / n;
  const jobs = Array.from({ length: n }).map((_, i) => ({ x: r2(110 + i * gap), fail: i === 3 }));
  const dlY = 330;
  return (
    <g>
      <line x1={90} y1={laneY} x2={W - 80} y2={laneY} stroke="rgba(243,238,228,0.2)" strokeWidth="1.25" />
      {jobs.map((j, i) => (
        <g key={i}>
          <rect x={j.x} y={laneY - 20} width={40} height={40} rx={7} fill={j.fail ? "transparent" : "rgba(243,238,228,0.12)"} stroke={j.fail ? accent : "rgba(243,238,228,0.28)"} strokeWidth={j.fail ? 1.5 : 1} />
          {j.fail && <line x1={j.x + 60} y1={laneY + 20} x2={j.x + 90} y2={dlY - 24} stroke={accent} strokeWidth="1.25" strokeDasharray="3 4" />}
        </g>
      ))}
      {/* dead-letter box */}
      <rect x={W * 0.52} y={dlY - 24} width={120} height={48} rx={8} fill="transparent" stroke={accent} strokeWidth="1.25" opacity="0.85" />
      <circle cx={W * 0.52 + 60} cy={dlY} r={3} fill={accent} />
      {/* traveling job */}
      <rect x={110} y={laneY - 8} width={16} height={16} rx={3} fill={accent}>
        <animate attributeName="x" values={`110;${W - 140};110`} dur="6s" repeatCount="indefinite" />
      </rect>
    </g>
  );
}

// LLM GATEWAY — radiating arcs from a core with tokens streaming outward.
function neural(rnd: Rnd, accent: string, animate: boolean) {
  const cx = W * 0.34;
  const cy = H * 0.5;
  const rays = 9;
  const arcs = [70, 120, 170, 220];
  const tokens = Array.from({ length: 7 }).map((_, i) => ({
    angle: -0.6 + rnd() * 1.2,
    len: 240 + rnd() * 180,
    delay: i * 0.5,
  }));
  return (
    <g>
      {arcs.map((r, i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={i === 1 ? accent : "rgba(243,238,228,0.1)"} strokeWidth="1" opacity={i === 1 ? 0.5 : 1} />
      ))}
      {Array.from({ length: rays }).map((_, i) => {
        const a = (i / rays) * Math.PI - Math.PI / 2;
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={r2(cx + Math.cos(a) * 250)}
            y2={r2(cy + Math.sin(a) * 250)}
            stroke="rgba(243,238,228,0.07)"
            strokeWidth="1"
          />
        );
      })}
      <circle cx={cx} cy={cy} r={9} fill={accent} />
      <circle cx={cx} cy={cy} r={16} fill="none" stroke={accent} strokeWidth="1" opacity="0.5" />
      {/* streaming tokens */}
      {tokens.map((t, i) => {
        const x2 = r2(cx + Math.cos(t.angle) * t.len);
        const y2 = r2(cy + Math.sin(t.angle) * t.len);
        return (
          <g key={i}>
            <line x1={cx} y1={cy} x2={x2} y2={y2} stroke={accent} strokeWidth="1" opacity="0.15" />
            {animate && (
              <circle r="2.4" fill={accent}>
                <animate attributeName="cx" values={`${cx};${x2}`} dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" begin={`${t.delay}s`} />
                <animate attributeName="cy" values={`${cy};${y2}`} dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" begin={`${t.delay}s`} />
                <animate attributeName="opacity" values="1;0" dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" begin={`${t.delay}s`} />
              </circle>
            )}
          </g>
        );
      })}
    </g>
  );
}

// NOTIFICATIONS — one source fanning out to many channels.
function fanout(rnd: Rnd, accent: string, animate: boolean) {
  const sx = 180;
  const sy = H / 2;
  const targets = Array.from({ length: 5 }).map((_, i) => ({
    x: r2(560 + rnd() * 90),
    y: r2(90 + i * ((H - 180) / 4)),
  }));
  return (
    <g>
      <g stroke={accent} strokeWidth="1" fill="none" opacity="0.3">
        {targets.map((t, i) => (
          <path key={i} d={`M ${sx} ${sy} C ${(sx + t.x) / 2} ${sy}, ${(sx + t.x) / 2} ${t.y}, ${t.x} ${t.y}`} />
        ))}
      </g>
      {animate &&
        targets.map((t, i) => (
          <circle key={`d${i}`} r="2.6" fill={accent}>
            <animateMotion dur={`${2.6 + i * 0.4}s`} repeatCount="indefinite" path={`M ${sx} ${sy} C ${(sx + t.x) / 2} ${sy}, ${(sx + t.x) / 2} ${t.y}, ${t.x} ${t.y}`} />
          </circle>
        ))}
      <circle cx={sx} cy={sy} r={11} fill={accent} />
      <circle cx={sx} cy={sy} r={18} fill="none" stroke={accent} strokeWidth="1" opacity="0.4" />
      {targets.map((t, i) => (
        <rect key={i} x={t.x - 16} y={t.y - 12} width={32} height={24} rx={5} fill="rgba(243,238,228,0.12)" stroke="rgba(243,238,228,0.28)" strokeWidth="1" />
      ))}
    </g>
  );
}

// RAG — an embedding cloud with a highlighted query and its nearest neighbors.
function vector(rnd: Rnd, accent: string, _animate: boolean) {
  const pts = Array.from({ length: 40 }).map(() => ({
    x: r2(120 + rnd() * (W - 240)),
    y: r2(70 + rnd() * (H - 140)),
  }));
  const q = { x: W * 0.42, y: H * 0.5 };
  const near = pts
    .map((p) => ({ p, d: Math.hypot(p.x - q.x, p.y - q.y) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 5);
  return (
    <g>
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={2} fill="rgba(243,238,228,0.32)" />
      ))}
      <g stroke={accent} strokeWidth="1" opacity="0.5">
        {near.map((n, i) => (
          <line key={i} x1={q.x} y1={q.y} x2={n.p.x} y2={n.p.y} />
        ))}
      </g>
      {near.map((n, i) => (
        <circle key={`n${i}`} cx={n.p.x} cy={n.p.y} r={3.4} fill={accent} />
      ))}
      <circle cx={q.x} cy={q.y} r={6} fill={accent} />
      <circle cx={q.x} cy={q.y} r={13} fill="none" stroke={accent} strokeWidth="1" opacity="0.5" />
    </g>
  );
}

// FEATURE FLAGS — rows of toggle switches, some on.
function toggle(rnd: Rnd, accent: string, _animate: boolean) {
  const rows = 5;
  const y0 = 110;
  const gap = 50;
  return (
    <g>
      {Array.from({ length: rows }).map((_, i) => {
        const on = rnd() > 0.5 || i === 1;
        const y = y0 + i * gap;
        return (
          <g key={i}>
            <rect x={200} y={y - 4} width={200} height={8} rx={4} fill="rgba(243,238,228,0.08)" />
            <rect x={440} y={y - 13} width={58} height={26} rx={13} fill={on ? accent : "rgba(243,238,228,0.1)"} opacity={on ? 0.9 : 1} />
            <circle cx={on ? 485 : 453} cy={y} r={9} fill={on ? "#141416" : "rgba(243,238,228,0.5)"} />
          </g>
        );
      })}
    </g>
  );
}

// ANALYTICS — a flowing area/waveform with a moving read head.
function stream(rnd: Rnd, accent: string, animate: boolean) {
  const midY = 250;
  const n = 24;
  const step = (W - 120) / n;
  const pts = Array.from({ length: n + 1 }).map((_, i) => {
    const y = r2(midY - Math.sin(i * 0.7) * 60 - rnd() * 30);
    return { x: r2(60 + i * step), y };
  });
  let d = `M ${pts[0].x} ${pts[0].y}`;
  pts.slice(1).forEach((p, i) => {
    const prev = pts[i];
    const mx = r2((prev.x + p.x) / 2);
    d += ` C ${mx} ${prev.y}, ${mx} ${p.y}, ${p.x} ${p.y}`;
  });
  const area = `${d} L ${pts[n].x} ${H} L ${pts[0].x} ${H} Z`;
  return (
    <g>
      <path d={area} fill={accent} opacity="0.1" />
      <path d={d} fill="none" stroke={accent} strokeWidth="1.75" />
      {/* rollup bars beneath */}
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={80 + i * 82} y={330} width={40} height={r2(14 + rnd() * 50)} rx={3} fill="rgba(243,238,228,0.1)" />
      ))}
      {animate && (
        <circle r="4" fill={accent}>
          <animateMotion dur="6s" repeatCount="indefinite" path={d} />
        </circle>
      )}
    </g>
  );
}

// API GATEWAY — many routes converging into one bar, then out to services.
function gateway(rnd: Rnd, accent: string, animate: boolean) {
  const gx = W / 2;
  const ins = Array.from({ length: 5 }).map((_, i) => ({ x: 120, y: r2(90 + i * ((H - 180) / 4)) }));
  const outs = Array.from({ length: 4 }).map((_, i) => ({ x: W - 120, y: r2(120 + i * ((H - 240) / 3)) }));
  return (
    <g>
      <g stroke="rgba(243,238,228,0.16)" strokeWidth="1" fill="none">
        {ins.map((p, i) => (
          <path key={i} d={`M ${p.x} ${p.y} C ${(p.x + gx) / 2} ${p.y}, ${(p.x + gx) / 2} ${H / 2}, ${gx - 18} ${H / 2}`} />
        ))}
        {outs.map((p, i) => (
          <path key={i} d={`M ${gx + 18} ${H / 2} C ${(p.x + gx) / 2} ${H / 2}, ${(p.x + gx) / 2} ${p.y}, ${p.x} ${p.y}`} stroke={accent} opacity="0.4" />
        ))}
      </g>
      {ins.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.4} fill="rgba(243,238,228,0.4)" />
      ))}
      {/* gateway bar */}
      <rect x={gx - 18} y={H / 2 - 70} width={36} height={140} rx={10} fill={accent} opacity="0.9" />
      {outs.map((p, i) => (
        <rect key={i} x={p.x - 16} y={p.y - 12} width={32} height={24} rx={5} fill="rgba(243,238,228,0.12)" stroke="rgba(243,238,228,0.28)" strokeWidth="1" />
      ))}
      {animate &&
        outs.slice(0, 2).map((p, i) => (
          <circle key={`d${i}`} r="2.6" fill={accent}>
            <animateMotion dur={`${3 + i}s`} repeatCount="indefinite" path={`M ${gx + 18} ${H / 2} C ${(p.x + gx) / 2} ${H / 2}, ${(p.x + gx) / 2} ${p.y}, ${p.x} ${p.y}`} />
          </circle>
        ))}
    </g>
  );
}

// LOG SEARCH — stacked log lines with one highlighted match.
function logstream(rnd: Rnd, accent: string, animate: boolean) {
  const rows = 11;
  const y0 = 70;
  const gap = 28;
  const hit = 5;
  return (
    <g>
      {Array.from({ length: rows }).map((_, i) => {
        const w = r2(180 + rnd() * 380);
        const isHit = i === hit;
        return (
          <g key={i}>
            <rect x={120} y={y0 + i * gap} width={10} height={10} rx={2} fill={isHit ? accent : "rgba(243,238,228,0.2)"} />
            <rect x={144} y={y0 + i * gap + 1} width={w} height={8} rx={4} fill={isHit ? accent : "rgba(243,238,228,0.12)"} opacity={isHit ? 0.85 : 1} />
          </g>
        );
      })}
      {/* search scan line */}
      {animate && (
        <rect x={110} y={y0 - 6} width={W - 220} height={20} rx={4} fill="none" stroke={accent} strokeWidth="1" opacity="0.5">
          <animate attributeName="y" values={`${y0 - 6};${y0 + (rows - 1) * gap - 6};${y0 - 6}`} dur="7s" repeatCount="indefinite" />
        </rect>
      )}
    </g>
  );
}
