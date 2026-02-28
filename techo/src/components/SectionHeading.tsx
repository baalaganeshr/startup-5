"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={centered ? "text-center" : ""}
    >
      <h2 className="font-[var(--font-heading)] text-3xl font-bold tracking-wider text-text-primary sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
          {subtitle}
        </p>
      )}
      <div className="relative mx-auto mt-8 flex items-center justify-center gap-3">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-accent-blue/50" />
        <div className="h-1.5 w-1.5 rounded-full bg-accent-blue shadow-[0_0_8px_rgba(0,180,216,0.5)]" />
        <div className="h-1 w-20 rounded-full bg-gradient-to-r from-accent-blue to-accent-teal" />
        <div className="h-1.5 w-1.5 rounded-full bg-accent-teal shadow-[0_0_8px_rgba(14,246,204,0.5)]" />
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent-teal/50" />
      </div>
    </motion.div>
  );
}
