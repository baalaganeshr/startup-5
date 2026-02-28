"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface CounterProps {
  value: string;
  label?: string;
  delay?: number;
  className?: string;
}

export default function AnimatedCounter({ value, label, delay = 0, className }: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState("0");

  // Extract numeric part and suffix (e.g., "200+" -> 200, "+")
  const numericMatch = value.match(/^[\$]?(\d+\.?\d*)/);
  const numericPart = numericMatch ? parseFloat(numericMatch[1]) : 0;
  const prefix = value.startsWith("$") ? "$" : "";
  const suffix = value.replace(/^[\$]?\d+\.?\d*/, "");

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(numericPart * eased);
      setDisplayValue(
        numericPart >= 1000
          ? current.toLocaleString()
          : numericPart % 1 !== 0
          ? (numericPart * eased).toFixed(2)
          : String(current)
      );
      if (step >= steps) {
        clearInterval(timer);
        setDisplayValue(
          numericPart >= 1000
            ? numericPart.toLocaleString()
            : numericPart % 1 !== 0
            ? numericPart.toFixed(2)
            : String(numericPart)
        );
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isInView, numericPart]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="text-center"
    >
      <div className={className || "font-[var(--font-heading)] text-3xl font-bold text-gradient sm:text-4xl lg:text-5xl"}>
        {prefix}{displayValue}{suffix}
      </div>
      {label && (
        <div className="mt-2 font-[var(--font-subheading)] text-sm tracking-wide text-text-muted">
          {label}
        </div>
      )}
    </motion.div>
  );
}
