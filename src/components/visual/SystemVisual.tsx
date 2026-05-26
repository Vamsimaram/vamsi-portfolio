"use client";

import { motion } from "framer-motion";

const variants = [
  {
    label: "Throughput",
    bars: [40, 65, 85, 72, 90, 78, 95],
  },
  {
    label: "Latency",
    bars: [90, 75, 60, 45, 35, 28, 22],
  },
  {
    label: "Reliability",
    bars: [70, 78, 82, 88, 91, 94, 97],
  },
  {
    label: "Scale",
    bars: [30, 45, 58, 70, 82, 88, 92],
  },
];

export function SystemVisual({ index }: { index: number }) {
  const data = variants[index % variants.length];

  return (
    <div className="relative w-full max-w-sm aspect-[4/3] border border-titanium/[0.06] bg-deep-black/40 backdrop-blur-sm p-6 md:p-8">
      <div className="absolute top-4 right-4 flex gap-1">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1 h-1 rounded-full bg-titanium/40"
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
      </div>

      <p className="text-[9px] tracking-[0.3em] uppercase text-titanium/30 mb-6">
        {data.label}
      </p>

      <div className="flex items-end justify-between gap-2 h-32 md:h-40">
        {data.bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 bg-titanium/10 relative overflow-hidden"
            initial={{ height: 0 }}
            whileInView={{ height: `${h}%` }}
            transition={{ delay: i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-titanium/20 to-transparent"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            />
          </motion.div>
        ))}
      </div>

      <div className="mt-6 flex justify-between">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <span key={d} className="text-[8px] text-titanium/20 tracking-wider">
            {d}
          </span>
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-titanium/20 to-transparent" />
    </div>
  );
}
