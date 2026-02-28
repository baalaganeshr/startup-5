"use client";

import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "blue" | "teal" | "purple";
  hover?: boolean;
}

export default function Card({
  children,
  className = "",
  glowColor = "blue",
  hover = true,
}: CardProps) {
  const glowMap = {
    blue: "hover:shadow-[0_0_30px_rgba(0,180,216,0.15)]",
    teal: "hover:shadow-[0_0_30px_rgba(14,246,204,0.15)]",
    purple: "hover:shadow-[0_0_30px_rgba(124,58,237,0.15)]",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      whileHover={hover ? { y: -8, scale: 1.02 } : undefined}
      className={`glass-card rounded-2xl p-6 transition-all duration-500 ${
        hover ? `${glowMap[glowColor]} hover:border-accent-blue/30` : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
