"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/content";

export function Projects() {
  return (
    <section id="projects" className="relative bg-white py-24 md:py-32 border-t border-border">
      <div className="px-6 md:px-16 lg:px-24 max-w-[1400px] mx-auto md:pr-32">
        <p className="text-[10px] tracking-[0.4em] uppercase text-text-secondary mb-4">
          Projects
        </p>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] tracking-[-0.02em] text-text-primary mb-4">
          Builds outside the day job
        </h2>
        <p className="text-sm text-text-secondary max-w-lg mb-16 leading-relaxed">
          Personal systems work. Same engineering instincts, smaller scope.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              viewport={{ once: true }}
              className="glass-card flex flex-col p-7 md:p-8"
            >
              <p className="text-[10px] tracking-[0.2em] uppercase text-text-secondary mb-5">
                0{i + 1}
              </p>

              <h3 className="font-display text-xl md:text-2xl tracking-[-0.02em] text-text-primary mb-2 leading-tight">
                {project.title}
              </h3>
              <p className="text-xs tracking-wide text-text-secondary mb-5">
                {project.subtitle}
              </p>

              <p className="text-sm text-text-primary/70 leading-relaxed mb-8 flex-1">
                {project.description}
              </p>

              <div className="space-y-2 mb-8">
                {project.layers.map((layer, li) => (
                  <div
                    key={layer}
                    className="glass-chip flex items-center gap-3 px-4 py-2.5"
                  >
                    <span className="text-[10px] font-mono text-text-secondary">
                      {String(li + 1).padStart(2, "0")}
                    </span>
                    <span className="text-xs font-medium text-text-primary uppercase tracking-wide">
                      {layer}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="glass-chip text-[10px] tracking-wide text-text-secondary px-2.5 py-1"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
