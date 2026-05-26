"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const headline = headlineRef.current;
    if (!headline) return;

    const lines = headline.querySelectorAll(".contact-line");
    gsap.fromTo(
      lines,
      { y: "100%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: headline,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      name ? `Portfolio message from ${name}` : "Portfolio message"
    );
    const body = encodeURIComponent(
      `${message}\n\nFrom: ${name}\nReply to: ${email}`
    );

    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-32 md:py-48 lg:py-64 bg-white min-h-screen flex flex-col justify-center"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-border" />

      <div className="px-6 md:px-16 lg:px-24 max-w-[1400px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-end">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-text-secondary mb-8">
              Contact
            </p>
            <h2
              ref={headlineRef}
              className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] tracking-[-0.02em] text-text-primary"
            >
              <span className="block overflow-hidden">
                <span className="contact-line inline-block">Let&apos;s talk.</span>
              </span>
            </h2>

            <p className="mt-6 text-sm text-text-secondary">
              {siteConfig.email}
            </p>

            <div className="mt-10">
              <MagneticButton href={`mailto:${siteConfig.email}`}>
                Open Email
              </MagneticButton>
            </div>
          </div>

          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="What's on your mind?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
            <MagneticButton type="submit" className="w-full sm:w-auto">
              Send Message
            </MagneticButton>
            <p className="text-xs text-text-secondary">
              Opens your email app with the message pre filled.
            </p>
          </form>
        </div>

        <footer className="mt-32 pt-8 border-t border-border flex flex-col sm:flex-row justify-between gap-4">
          <p className="text-[10px] tracking-[0.2em] uppercase text-text-secondary/60">
            Vamsi Maram · {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </section>
  );
}
