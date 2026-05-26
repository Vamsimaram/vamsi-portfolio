"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}

export function MagneticButton({
  children,
  className,
  href,
  type = "button",
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.25, y: y * 0.25 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  const motionProps = {
    animate: { x: position.x, y: position.y },
    transition: { type: "spring" as const, stiffness: 150, damping: 15, mass: 0.1 },
  };

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        className={cn(
          "inline-flex items-center justify-center border border-titanium/25 bg-titanium/5 px-10 py-4 text-sm tracking-wide text-warm-white transition-colors duration-500 hover:border-titanium/50 hover:bg-titanium/10",
          className
        )}
        onMouseMove={handleMouse}
        onMouseLeave={reset}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center border border-titanium/25 bg-titanium/5 px-10 py-4 text-sm tracking-wide text-warm-white transition-colors duration-500 hover:border-titanium/50 hover:bg-titanium/10",
        className
      )}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
