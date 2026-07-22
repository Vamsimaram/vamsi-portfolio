"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { labItems } from "@/data/content";
import { startLenis, stopLenis } from "@/lib/lenis";

/**
 * LabModal — a centered panel that hosts a real, in-browser interactive demo.
 * Each demo below implements genuine logic (a token bucket, exponential
 * backoff, a cache), so the "INTERACTIVE" badge is honest.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

export function LabModal({
  openId,
  onClose,
}: {
  openId: string | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    stopLenis();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      startLenis();
    };
  }, [openId, onClose]);

  // Portal to <body> so the fixed overlay escapes <motion.main>'s transform
  // (a transformed ancestor makes position:fixed relative to it, not the viewport).
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const item = labItems.find((l) => l.id === openId);
  const accent = item?.accent ?? "#c66a3c";

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {openId && item && (
        <motion.div
          className="fixed inset-0 z-[1100] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <div className="absolute inset-0" style={{ background: "rgba(6,6,8,0.72)", backdropFilter: "blur(6px)" }} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl"
            style={{ background: "var(--surface)", border: "1px solid var(--border-hi)", boxShadow: "var(--shadow-float)" }}
          >
            {/* header */}
            <div className="flex items-start justify-between gap-4 border-b p-6" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-center gap-3">
                <span
                  className="grid h-10 w-10 place-items-center rounded-xl"
                  style={{ background: `${accent}1f`, color: accent }}
                >
                  <DemoIcon id={item.id} />
                </span>
                <div>
                  <h3 className="font-display text-[20px]" style={{ letterSpacing: "-0.02em" }}>
                    {item.title}
                  </h3>
                  <p className="text-[12.5px]" style={{ color: "var(--text-dim)" }}>
                    {item.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="grid h-8 w-8 place-items-center rounded-full"
                style={{ border: "1px solid var(--border-hi)", color: "var(--text-dim)" }}
                data-cursor="Close"
                aria-label="Close demo"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* body */}
            <div className="p-6">
              {openId === "ratelimiter" && <RateLimiterDemo accent={accent} />}
              {openId === "backoff" && <BackoffDemo accent={accent} />}
              {openId === "cache" && <CacheDemo accent={accent} />}
              {openId === "hashing" && <ConsistentHashingDemo accent={accent} />}
              {openId === "loadbalancer" && <LoadBalancerDemo accent={accent} />}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

/* ---------------- demo icon ---------------- */
function DemoIcon({ id }: { id: string }) {
  const p = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (id === "backoff")
    return <svg {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" /></svg>;
  if (id === "cache")
    return <svg {...p}><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14a8 3 0 0 0 16 0V5" /><path d="M4 12a8 3 0 0 0 16 0" /></svg>;
  if (id === "hashing")
    return <svg {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="3" r="1.2" fill="currentColor" /><circle cx="20" cy="15" r="1.2" fill="currentColor" /><circle cx="6" cy="19" r="1.2" fill="currentColor" /></svg>;
  if (id === "loadbalancer")
    return <svg {...p}><path d="M12 3v18" /><path d="M3 8h18" /><path d="M3 8l-2 5a3 3 0 0 0 6 0z" /><path d="M21 8l-2 5a3 3 0 0 0 6 0z" /></svg>;
  return <svg {...p}><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /><circle cx="12" cy="12" r="4" /></svg>;
}

/* ================= RATE LIMITER (token bucket) ================= */
function RateLimiterDemo({ accent }: { accent: string }) {
  const MAX = 5;
  const REFILL_MS = 1200;
  const tokensRef = useRef(MAX);
  const idRef = useRef(0);
  const [tokens, setTokens] = useState(MAX);
  const [log, setLog] = useState<{ id: number; ok: boolean }[]>([]);
  const [stats, setStats] = useState({ allowed: 0, denied: 0 });

  useEffect(() => {
    const t = setInterval(() => {
      tokensRef.current = Math.min(MAX, tokensRef.current + 1);
      setTokens(tokensRef.current);
    }, REFILL_MS);
    return () => clearInterval(t);
  }, []);

  const send = () => {
    const ok = tokensRef.current > 0;
    if (ok) tokensRef.current -= 1;
    setTokens(tokensRef.current);
    idRef.current += 1;
    setLog((l) => [{ id: idRef.current, ok }, ...l].slice(0, 12));
    setStats((s) => ({ allowed: s.allowed + (ok ? 1 : 0), denied: s.denied + (ok ? 0 : 1) }));
  };
  const burst = () => {
    for (let i = 0; i < 5; i++) send();
  };

  return (
    <div className="flex flex-col gap-5">
      {/* bucket */}
      <div>
        <div className="mb-2 flex items-center justify-between font-mono text-[11px]" style={{ color: "var(--text-faint)" }}>
          <span>BUCKET · {tokens}/{MAX} tokens</span>
          <span>refill 1 / {REFILL_MS / 1000}s</span>
        </div>
        <div className="flex gap-2">
          {Array.from({ length: MAX }).map((_, i) => (
            <div
              key={i}
              className="h-9 flex-1 rounded-lg transition-all duration-300"
              style={{
                background: i < tokens ? accent : "transparent",
                border: `1px solid ${i < tokens ? accent : "var(--border-hi)"}`,
                opacity: i < tokens ? 1 : 0.5,
              }}
            />
          ))}
        </div>
      </div>

      {/* controls */}
      <div className="flex flex-wrap gap-2.5">
        <button type="button" onClick={send} className="rec-btn-primary" data-cursor="Send">
          Send request
        </button>
        <button type="button" onClick={burst} className="rec-btn-ghost" data-cursor="Burst">
          Burst ×5
        </button>
        <span className="ml-auto flex items-center gap-3 font-mono text-[11px]" style={{ color: "var(--text-dim)" }}>
          <span style={{ color: "var(--emerald)" }}>✓ {stats.allowed}</span>
          <span style={{ color: "#c0564a" }}>✕ {stats.denied}</span>
        </span>
      </div>

      {/* log */}
      <div className="flex flex-wrap gap-1.5">
        {log.length === 0 && (
          <span className="text-[12px]" style={{ color: "var(--text-faint)" }}>
            Send requests — allowed while tokens remain, denied when the bucket is empty.
          </span>
        )}
        {log.map((r) => (
          <span
            key={r.id}
            className="grid h-6 w-6 place-items-center rounded-md font-mono text-[11px]"
            style={{
              background: r.ok ? `${accent}22` : "rgba(192,86,74,0.16)",
              color: r.ok ? accent : "#c0564a",
              border: `1px solid ${r.ok ? `${accent}55` : "rgba(192,86,74,0.5)"}`,
            }}
          >
            {r.ok ? "✓" : "✕"}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ================= EXPONENTIAL BACKOFF ================= */
function BackoffDemo({ accent }: { accent: string }) {
  // delays are the wait BEFORE each attempt (attempt 1 is immediate)
  const PLAN = [
    { n: 1, delay: 0 },
    { n: 2, delay: 1 },
    { n: 3, delay: 2 },
    { n: 4, delay: 4 },
  ];
  const SCALE = 550; // ms per "second"
  const [status, setStatus] = useState<Record<number, "idle" | "pending" | "fail" | "success">>({});
  const [running, setRunning] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => clearTimeout(t)), []);

  const run = () => {
    if (running) return;
    timers.current.forEach((t) => clearTimeout(t));
    setRunning(true);
    setStatus(Object.fromEntries(PLAN.map((p) => [p.n, "idle"])));
    let cum = 0;
    PLAN.forEach((p, i) => {
      cum += p.delay;
      const last = i === PLAN.length - 1;
      // mark "pending" as the attempt fires
      timers.current.push(
        window.setTimeout(() => setStatus((s) => ({ ...s, [p.n]: "pending" })), cum * SCALE)
      );
      // resolve shortly after
      timers.current.push(
        window.setTimeout(() => {
          setStatus((s) => ({ ...s, [p.n]: last ? "success" : "fail" }));
          if (last) setRunning(false);
        }, cum * SCALE + 400)
      );
    });
  };

  const color = (st?: string) =>
    st === "success" ? "var(--emerald)" : st === "fail" ? "#c0564a" : st === "pending" ? accent : "var(--border-hi)";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end gap-1 pt-2">
        {PLAN.map((p, i) => (
          <div key={p.n} className="flex items-center" style={{ flexGrow: i === 0 ? 0 : p.delay }}>
            {i > 0 && (
              <div className="flex flex-1 flex-col items-center">
                <span className="mb-1 font-mono text-[10px]" style={{ color: "var(--text-faint)" }}>
                  +{p.delay}s
                </span>
                <div className="h-px w-full" style={{ background: "var(--border-hi)" }} />
              </div>
            )}
            <div className="flex flex-col items-center gap-1.5" style={{ minWidth: 44 }}>
              <span
                className="grid h-9 w-9 place-items-center rounded-full font-mono text-[12px] transition-all duration-300"
                style={{
                  border: `1.5px solid ${color(status[p.n])}`,
                  color: color(status[p.n]),
                  background: status[p.n] === "success" ? "rgba(92,154,124,0.16)" : "transparent",
                  transform: status[p.n] === "pending" ? "scale(1.12)" : "scale(1)",
                }}
              >
                {status[p.n] === "success" ? "✓" : status[p.n] === "fail" ? "✕" : p.n}
              </span>
              <span className="font-mono text-[9px]" style={{ color: "var(--text-faint)" }}>
                try {p.n}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button type="button" onClick={run} className="rec-btn-primary" data-cursor="Run" disabled={running}>
          {running ? "Retrying…" : "Simulate a flaky call"}
        </button>
        <p className="text-[12px] leading-snug" style={{ color: "var(--text-dim)" }}>
          Each failure waits twice as long before trying again — so a struggling
          service isn&apos;t hammered while it recovers.
        </p>
      </div>
    </div>
  );
}

/* ================= CACHE vs ORIGIN ================= */
function CacheDemo({ accent }: { accent: string }) {
  const KEYS = ["/user/42", "/feed", "/config", "/product/7"];
  const cacheRef = useRef<Set<string>>(new Set());
  const [cached, setCached] = useState<string[]>([]);
  const [log, setLog] = useState<{ id: number; key: string; hit: boolean; ms: number }[]>([]);
  const [stats, setStats] = useState({ total: 0, hits: 0 });
  const idRef = useRef(0);

  const req = (key: string) => {
    const hit = cacheRef.current.has(key);
    // deterministic-ish latencies; random only in event handler (never in render)
    const ms = hit ? 6 + Math.floor(Math.random() * 6) : 160 + Math.floor(Math.random() * 80);
    if (!hit) {
      cacheRef.current.add(key);
      setCached(Array.from(cacheRef.current));
    }
    idRef.current += 1;
    setLog((l) => [{ id: idRef.current, key, hit, ms }, ...l].slice(0, 8));
    setStats((s) => ({ total: s.total + 1, hits: s.hits + (hit ? 1 : 0) }));
  };
  const random = () => {
    for (let i = 0; i < 8; i++) req(KEYS[Math.floor(Math.random() * KEYS.length)]);
  };
  const reset = () => {
    cacheRef.current = new Set();
    setCached([]);
    setLog([]);
    setStats({ total: 0, hits: 0 });
  };
  const hitRate = stats.total ? Math.round((stats.hits / stats.total) * 100) : 0;

  return (
    <div className="flex flex-col gap-5">
      {/* keys */}
      <div className="flex flex-wrap gap-2">
        {KEYS.map((k) => {
          const isCached = cached.includes(k);
          return (
            <button
              key={k}
              type="button"
              onClick={() => req(k)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 font-mono text-[12px] transition-colors"
              style={{
                background: "rgba(243,238,228,0.05)",
                border: `1px solid ${isCached ? `${accent}66` : "var(--border-hi)"}`,
                color: "var(--text)",
              }}
              data-cursor="Request"
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: isCached ? accent : "var(--text-faint)" }} />
              {k}
            </button>
          );
        })}
      </div>

      {/* controls + hit rate */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button type="button" onClick={random} className="rec-btn-primary" data-cursor="Run">
          Random ×8
        </button>
        <button type="button" onClick={reset} className="rec-btn-ghost" data-cursor="Reset">
          Clear cache
        </button>
        <div className="ml-auto flex items-center gap-2">
          <div className="h-2 w-24 overflow-hidden rounded-full" style={{ background: "var(--border-hi)" }}>
            <div className="h-full rounded-full transition-all duration-300" style={{ width: `${hitRate}%`, background: accent }} />
          </div>
          <span className="font-mono text-[11px]" style={{ color: "var(--text-dim)" }}>
            {hitRate}% hit
          </span>
        </div>
      </div>

      {/* log */}
      <div className="flex flex-col gap-1">
        {log.length === 0 && (
          <span className="text-[12px]" style={{ color: "var(--text-faint)" }}>
            Request a key. First time it misses (slow, from origin); after that it&apos;s a cache hit (fast).
          </span>
        )}
        {log.map((r) => (
          <div key={r.id} className="flex items-center justify-between rounded-md px-2 py-1 font-mono text-[11.5px]" style={{ background: "rgba(243,238,228,0.03)" }}>
            <span style={{ color: "var(--text-dim)" }}>{r.key}</span>
            <span className="flex items-center gap-3">
              <span style={{ color: r.hit ? accent : "var(--text-faint)" }}>{r.hit ? "HIT" : "MISS"}</span>
              <span style={{ color: r.hit ? "var(--emerald)" : "#c0564a", width: 52, textAlign: "right" }}>{r.ms} ms</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= CONSISTENT HASHING ================= */
function hashDeg(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 3600) / 10; // 0..360
}
const PALETTE = ["#c66a3c", "#5f7fa8", "#5c9a7c", "#8a6cc4", "#b8503f", "#4f8a99"];
const ringPos = (angle: number, r: number, cx = 130, cy = 130) => {
  const a = ((angle - 90) * Math.PI) / 180;
  return { x: +(cx + r * Math.cos(a)).toFixed(2), y: +(cy + r * Math.sin(a)).toFixed(2) };
};

function ConsistentHashingDemo({ accent }: { accent: string }) {
  const KEYS = ["/u/1", "/cart", "/feed", "/cfg", "/img/9", "/api", "/sess", "/pay", "/log", "/q/3", "/u/7", "/x"];
  const [nodes, setNodes] = useState(["A", "B", "C"]);
  const [moved, setMoved] = useState<string[]>([]);

  const sorted = [...nodes].map((n) => ({ n, a: hashDeg("node:" + n) })).sort((x, y) => x.a - y.a);
  const ownerWith = (list: { n: string; a: number }[], a: number) => {
    for (const s of list) if (s.a >= a) return s.n;
    return list[0]?.n;
  };
  const owners = Object.fromEntries(KEYS.map((k) => [k, ownerWith(sorted, hashDeg("key:" + k))]));
  const nodeColor = (n: string) => PALETTE[nodes.indexOf(n) % PALETTE.length];

  const change = (next: string[]) => {
    const ns = [...next].map((n) => ({ n, a: hashDeg("node:" + n) })).sort((x, y) => x.a - y.a);
    const m = KEYS.filter((k) => owners[k] !== ownerWith(ns, hashDeg("key:" + k)));
    setNodes(next);
    setMoved(m);
    window.setTimeout(() => setMoved([]), 1700);
  };
  const addNode = () => nodes.length < 6 && change([...nodes, String.fromCharCode(65 + nodes.length)]);
  const removeNode = () => nodes.length > 1 && change(nodes.slice(0, -1));

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
      <svg viewBox="0 0 260 260" width="240" className="mx-auto shrink-0">
        <circle cx={130} cy={130} r={100} fill="none" stroke="var(--border-hi)" strokeWidth="1.5" />
        {/* keys */}
        {KEYS.map((k) => {
          const p = ringPos(hashDeg("key:" + k), 100);
          const isMoved = moved.includes(k);
          return (
            <g key={k}>
              {isMoved && <circle cx={p.x} cy={p.y} r={7} fill="none" stroke={accent} strokeWidth="1.5" opacity="0.9" />}
              <circle cx={p.x} cy={p.y} r={3.5} fill={nodeColor(owners[k])} />
            </g>
          );
        })}
        {/* nodes */}
        {nodes.map((n) => {
          const p = ringPos(hashDeg("node:" + n), 100);
          const lp = ringPos(hashDeg("node:" + n), 118);
          return (
            <g key={n}>
              <circle cx={p.x} cy={p.y} r={7} fill={nodeColor(n)} stroke="#0a0a0c" strokeWidth="2" />
              <text x={lp.x} y={lp.y} textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700" fill={nodeColor(n)} fontFamily="var(--font-jetbrains-mono), monospace">
                {n}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="flex flex-col gap-4">
        <p className="text-[13px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
          Each key is owned by the next node clockwise on the ring. Add or remove a
          node and only the keys between it and its neighbour move — not the whole map.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <button type="button" onClick={addNode} className="rec-btn-primary" data-cursor="Add node">
            + Add node
          </button>
          <button type="button" onClick={removeNode} className="rec-btn-ghost" data-cursor="Remove">
            − Remove node
          </button>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px]" style={{ color: "var(--text-faint)" }}>
          <span>{nodes.length} nodes · {KEYS.length} keys</span>
          {moved.length > 0 && <span style={{ color: accent }}>{moved.length} keys moved</span>}
        </div>
      </div>
    </div>
  );
}

/* ================= LOAD BALANCER ================= */
function LoadBalancerDemo({ accent }: { accent: string }) {
  const N = 4;
  const make = () => Array.from({ length: N }, (_, i) => ({ id: `srv-${i + 1}`, active: 0, total: 0 }));
  const [servers, setServers] = useState(make);
  const [strategy, setStrategy] = useState<"rr" | "lc">("rr");
  const [pick, setPick] = useState<number | null>(null);
  const serversRef = useRef(servers);
  const rr = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    serversRef.current = servers;
  }, [servers]);
  useEffect(() => () => timers.current.forEach((t) => clearTimeout(t)), []);

  const send = () => {
    const cur = serversRef.current;
    let idx: number;
    if (strategy === "rr") {
      idx = rr.current % cur.length;
      rr.current += 1;
    } else {
      idx = cur.reduce((best, s, i) => (s.active < cur[best].active ? i : best), 0);
    }
    setPick(idx);
    setServers((prev) => prev.map((s, i) => (i === idx ? { ...s, active: s.active + 1, total: s.total + 1 } : s)));
    const dur = 900 + Math.floor(Math.random() * 1700);
    timers.current.push(
      window.setTimeout(() => {
        setServers((prev) => prev.map((s, i) => (i === idx ? { ...s, active: Math.max(0, s.active - 1) } : s)));
      }, dur)
    );
  };
  const burst = () => {
    for (let i = 0; i < 8; i++) timers.current.push(window.setTimeout(send, i * 110));
  };
  const reset = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
    rr.current = 0;
    setServers(make());
    setPick(null);
  };

  const maxActive = Math.max(4, ...servers.map((s) => s.active));

  return (
    <div className="flex flex-col gap-5">
      {/* strategy toggle */}
      <div className="flex items-center gap-1 rounded-full p-1" style={{ background: "rgba(243,238,228,0.05)", width: "fit-content" }}>
        {(["rr", "lc"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStrategy(s)}
            className="rounded-full px-3 py-1 text-[12px] font-medium transition-colors"
            style={{
              background: strategy === s ? accent : "transparent",
              color: strategy === s ? "#141416" : "var(--text-dim)",
            }}
          >
            {s === "rr" ? "Round-robin" : "Least-connections"}
          </button>
        ))}
      </div>

      {/* servers */}
      <div className="flex items-end justify-between gap-3" style={{ height: 150 }}>
        {servers.map((s, i) => (
          <div key={s.id} className="flex flex-1 flex-col items-center justify-end gap-2">
            <span className="font-mono text-[12px]" style={{ color: s.active > 0 ? accent : "var(--text-faint)" }}>
              {s.active}
            </span>
            <div className="flex w-full items-end justify-center" style={{ height: 96 }}>
              <div
                className="w-8 rounded-t-md transition-all duration-300"
                style={{
                  height: `${(s.active / maxActive) * 96}px`,
                  minHeight: 4,
                  background: accent,
                  opacity: pick === i ? 1 : 0.55,
                  boxShadow: pick === i ? `0 0 0 2px ${accent}55` : "none",
                }}
              />
            </div>
            <span className="font-mono text-[10px]" style={{ color: "var(--text-faint)" }}>
              {s.id}
            </span>
            <span className="font-mono text-[10px]" style={{ color: "var(--text-dim)" }}>
              {s.total} total
            </span>
          </div>
        ))}
      </div>

      {/* controls */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button type="button" onClick={send} className="rec-btn-primary" data-cursor="Send">
          Send request
        </button>
        <button type="button" onClick={burst} className="rec-btn-ghost" data-cursor="Burst">
          Burst ×8
        </button>
        <button type="button" onClick={reset} className="rec-btn-ghost" data-cursor="Reset">
          Reset
        </button>
      </div>
      <p className="text-[12px] leading-snug" style={{ color: "var(--text-dim)" }}>
        Round-robin spreads requests evenly in order; least-connections sends the
        next request to whichever server is least busy right now. Requests finish
        after a random delay and free their connection.
      </p>
    </div>
  );
}
