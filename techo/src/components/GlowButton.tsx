"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface GlowButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function GlowButton({
  href,
  children,
  variant = "primary",
  className = "",
}: GlowButtonProps) {
  const baseStyles =
    "relative inline-flex items-center justify-center rounded-full px-6 py-3 sm:px-8 sm:py-3.5 text-sm font-semibold transition-all duration-300 overflow-hidden";

  const variants = {
    primary:
      "bg-gradient-to-r from-accent-blue to-accent-teal text-primary hover:shadow-[0_0_40px_rgba(0,180,216,0.5)]",
    secondary:
      "border border-accent-blue/30 text-accent-blue hover:bg-accent-blue/10 hover:border-accent-blue/60 hover:shadow-[0_0_25px_rgba(0,180,216,0.2)]",
  };

  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
      <Link href={href} className={`group ${baseStyles} ${variants[variant]} ${className}`}>
        {variant === "primary" && (
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
        )}
        <span className="relative z-10">{children}</span>
      </Link>
    </motion.div>
  );
}
