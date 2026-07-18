"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { contact, siteConfig } from "@/data/content";

/**
 * Contact — near-empty, huge type, one sentence. The email is the interaction;
 * external links appear only if a real URL exists (honest by construction).
 */

const EASE = [0.16, 1, 0.3, 1] as const;

export function Contact() {
  const [copied, setCopied] = useState(false);
  const socials = siteConfig.socials as {
    github?: string;
    linkedin?: string;
    leetcode?: string;
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(contact.email).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <section id="contact" className="frame scroll-mt-24 py-40">
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: EASE }}
        className="title-hero max-w-[16ch]"
        style={{ fontSize: "clamp(2.6rem, 8vw, 7rem)" }}
      >
        {contact.line}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
        className="mt-16 flex flex-wrap items-center gap-4"
      >
        <a href={`mailto:${contact.email}`} className="play-btn" data-cursor="Compose">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          {contact.email}
        </a>
        <button type="button" onClick={copyEmail} className="ghost-btn" data-cursor="Copy">
          {copied ? "Copied ✓" : "Copy address"}
        </button>
        {socials.linkedin && (
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="ghost-btn" data-cursor="LinkedIn">
            LinkedIn
          </a>
        )}
        {socials.leetcode && (
          <a href={socials.leetcode} target="_blank" rel="noopener noreferrer" className="ghost-btn" data-cursor="LeetCode">
            LeetCode
          </a>
        )}
        {socials.github && (
          <a href={socials.github} target="_blank" rel="noopener noreferrer" className="ghost-btn">
            GitHub
          </a>
        )}
      </motion.div>

      {/* full contact line */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
        className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[13px]"
        style={{ color: "var(--text-dim)" }}
      >
        <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`} className="link-plain" data-cursor="Call">
          {siteConfig.phone}
        </a>
        <span style={{ color: "var(--text-faint)" }}>·</span>
        <a href={`mailto:${contact.email}`} className="link-plain">
          {contact.email}
        </a>
        <span style={{ color: "var(--text-faint)" }}>·</span>
        <a href={siteConfig.portfolio} target="_blank" rel="noopener noreferrer" className="link-plain">
          vamsimaram.com
        </a>
      </motion.div>

      <div className="mt-20 flex items-center justify-between border-t pt-8 font-mono text-xs" style={{ borderColor: "var(--border)", color: "var(--text-faint)" }}>
        <span>{siteConfig.name}</span>
        <span>Open to opportunities</span>
      </div>
    </section>
  );
}
