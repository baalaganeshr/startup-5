"use client";

import { motion } from "framer-motion";

interface GradientBlobProps {
  className?: string;
  color?: "blue" | "teal" | "purple";
  size?: "sm" | "md" | "lg";
}

export default function GradientBlob({
  className = "",
  color = "blue",
  size = "md",
}: GradientBlobProps) {
  const colors = {
    blue: "from-accent-blue/20 to-accent-blue/5",
    teal: "from-accent-teal/20 to-accent-teal/5",
    purple: "from-accent-purple/20 to-accent-purple/5",
  };

  const sizes = {
    sm: "h-32 w-32 sm:h-48 sm:w-48",
    md: "h-48 w-48 sm:h-72 sm:w-72",
    lg: "h-56 w-56 sm:h-80 sm:w-80 lg:h-96 lg:w-96",
  };

  return (
    <motion.div
      animate={{
        scale: [1, 1.1, 1],
        rotate: [0, 90, 180, 270, 360],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      }}
      className={`pointer-events-none absolute rounded-full bg-gradient-to-br blur-3xl ${colors[color]} ${sizes[size]} ${className}`}
      aria-hidden
    />
  );
}
