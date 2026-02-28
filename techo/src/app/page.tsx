"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  Zap,
  Globe,
  Lock,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import ParticleBackground from "@/components/ParticleBackground";
import GlowButton from "@/components/GlowButton";
import GradientBlob from "@/components/GradientBlob";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import Card from "@/components/Card";
import AnimatedCounter from "@/components/AnimatedCounter";
import PageTransition from "@/components/PageTransition";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered",
    description: "Leveraging cutting-edge artificial intelligence to drive intelligent automation and insights.",
  },
  {
    icon: Globe,
    title: "Global Scale",
    description: "Cloud-native infrastructure designed to scale seamlessly across continents.",
  },
  {
    icon: Lock,
    title: "Zero-Trust Security",
    description: "Enterprise-grade security with zero-trust architecture protecting every layer.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for performance with sub-millisecond response times and 99.99% uptime.",
  },
];

const stats = [
  { value: "200+", label: "Team Members" },
  { value: "100+", label: "Enterprise Clients" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "$45M", label: "Series B Raised" },
];

const techStack = [
  "TypeScript", "React", "Next.js", "Python", "Rust", "Go",
  "Kubernetes", "Terraform", "PyTorch", "TensorFlow", "Kafka", "PostgreSQL",
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  return (
    <PageTransition>
      {/* ─── HERO ─── */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen items-center justify-center overflow-hidden"
      >
        <ParticleBackground />
        <GradientBlob color="blue" size="lg" className="-left-40 -top-40" />
        <GradientBlob color="teal" size="md" className="-right-32 bottom-20" />
        <GradientBlob color="purple" size="sm" className="left-1/3 top-1/4" />

        {/* Radial hero glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[350px] sm:h-[500px] sm:w-[500px] lg:h-[700px] lg:w-[700px] rounded-full bg-accent-blue/5 blur-[80px] sm:blur-[120px]" />

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative z-10 mx-auto max-w-5xl px-4 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-6 sm:mb-8 inline-flex items-center gap-2 rounded-full border border-accent-blue/30 bg-accent-blue/10 px-3 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm text-accent-blue backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-teal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-teal" />
            </span>
            <span>Now in Series B — Scaling globally</span>
            <ChevronRight size={14} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-[var(--font-heading)] text-3xl font-bold leading-tight tracking-wider sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Building Tomorrow&apos;s{" "}
            <span className="text-gradient">Technology</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mx-auto mt-5 sm:mt-8 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg md:text-xl"
          >
            We engineer AI-powered, cloud-native solutions that transform how
            businesses operate. From intelligent automation to zero-trust security —
            we build what&apos;s next.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-8 sm:mt-12 flex flex-col items-center gap-3 sm:gap-4 sm:flex-row sm:justify-center"
          >
            <GlowButton href="/services">Explore Services</GlowButton>
            <GlowButton href="/contact" variant="secondary">
              Get in Touch
            </GlowButton>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-14 sm:mt-24"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-accent-blue/30 bg-accent-blue/5 backdrop-blur-sm"
            >
              <ArrowDown size={18} className="text-accent-blue" />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ─── Section Divider ─── */}
      <div className="section-divider" />

      {/* ─── FEATURES ─── */}
      <section className="relative py-16 sm:py-24 lg:py-36">
        <div className="bg-gradient-radial absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Why Techo?"
            subtitle="We combine cutting-edge technology with deep domain expertise to deliver solutions that actually work."
          />

          <div className="mt-10 sm:mt-16 lg:mt-20 grid grid-cols-1 gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <Card key={feature.title} glowColor={i % 2 === 0 ? "blue" : "teal"}>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-blue/20 to-accent-teal/10 ring-1 ring-accent-blue/20">
                  <feature.icon size={26} className="text-accent-blue" />
                </div>
                <h3 className="font-[var(--font-subheading)] text-lg font-semibold text-text-primary">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section Divider ─── */}
      <div className="section-divider" />

      {/* ─── STATS ─── */}
      <section className="relative py-12 sm:py-16 lg:py-20">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent-blue/[0.02] via-transparent to-accent-teal/[0.02]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.1} className="text-center">
                <AnimatedCounter
                  value={stat.value}
                  className="font-[var(--font-heading)] text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl"
                />
                <div className="mt-1.5 sm:mt-3 text-xs sm:text-sm font-medium tracking-wide text-text-muted uppercase">{stat.label}</div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section Divider ─── */}
      <div className="section-divider" />

      {/* ─── TECH STACK MARQUEE ─── */}
      <section className="overflow-hidden py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Tech Stack"
            subtitle="We use the best tools for the job — always."
          />

          <div className="relative mt-10 sm:mt-16 overflow-hidden">
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-12 sm:w-24 lg:w-32 bg-gradient-to-r from-primary to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 sm:w-24 lg:w-32 bg-gradient-to-l from-primary to-transparent" />

            <motion.div
              animate={{ x: [0, -1200] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="flex gap-4 sm:gap-6"
            >
              {[...techStack, ...techStack].map((tech, i) => (
                <div
                  key={`${tech}-${i}`}
                  className="flex-shrink-0 rounded-xl border border-glass-border bg-secondary/40 px-4 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-medium text-text-muted backdrop-blur-sm transition-all duration-300 hover:border-accent-blue/40 hover:text-accent-blue hover:bg-accent-blue/5 hover:shadow-[0_0_15px_rgba(0,180,216,0.1)]"
                >
                  {tech}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Section Divider ─── */}
      <div className="section-divider" />

      {/* ─── CTA ─── */}
      <section className="relative py-16 sm:py-24 lg:py-28">
        <GradientBlob color="purple" size="lg" className="left-1/4 top-0" />
        <GradientBlob color="blue" size="md" className="right-1/4 bottom-10" />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <AnimatedSection>
            <h2 className="font-[var(--font-heading)] text-2xl font-bold tracking-wider sm:text-3xl md:text-4xl lg:text-5xl">
              Ready to{" "}
              <span className="text-gradient">Transform</span> Your Business?
            </h2>
            <p className="mx-auto mt-5 sm:mt-8 max-w-xl text-base sm:text-lg leading-relaxed text-text-muted">
              Join 100+ enterprises that trust Techo to power their digital transformation.
              Let&apos;s build something extraordinary together.
            </p>
            <div className="mt-8 sm:mt-12 flex flex-col items-center gap-3 sm:gap-4 sm:flex-row sm:justify-center">
              <GlowButton href="/contact">Start a Conversation</GlowButton>
              <GlowButton href="/pricing" variant="secondary">
                View Pricing
              </GlowButton>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}
