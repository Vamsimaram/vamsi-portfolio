"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/content";

export function SystemMap() {
  return (
    <section id="system-map" className="relative py-24 md:py-36 bg-white">
      <div className="absolute top-0 left-0 right-0 h-px bg-border" />

      <div className="px-6 md:px-16 lg:px-24 max-w-[1400px] mx-auto">
        <p className="text-[10px] tracking-[0.4em] uppercase text-text-secondary mb-4">
          Tools & Skills
        </p>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] tracking-[-0.02em] text-text-primary mb-4">
          What I reach for
        </h2>
        <p className="text-sm text-text-secondary max-w-lg mb-16 leading-relaxed">
          Grouped by area. The resume has the full list tailored to each role.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: gi * 0.08, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <p className="text-[10px] tracking-[0.25em] uppercase text-text-secondary mb-5 pb-3 border-b border-border">
                {group.label}
              </p>
              <ul className="space-y-3">
                {group.items.map((item, ii) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: gi * 0.08 + ii * 0.04, duration: 0.4 }}
                    viewport={{ once: true }}
                    className="text-base text-text-primary font-medium tracking-wide"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
