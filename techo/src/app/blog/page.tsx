"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import GradientBlob from "@/components/GradientBlob";
import PageTransition from "@/components/PageTransition";
import { posts } from "@/data/posts";

const allTags = Array.from(new Set(posts.flatMap((p) => p.tags)));

export default function BlogPage() {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = activeTag
    ? posts.filter((p) => p.tags.includes(activeTag))
    : posts;

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-40">
        <GradientBlob color="blue" size="lg" className="-right-40 -top-20" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <p className="font-[var(--font-subheading)] text-sm font-semibold uppercase tracking-widest text-accent-blue">
              Blog
            </p>
            <h1 className="mt-4 font-[var(--font-heading)] text-3xl font-bold tracking-wider sm:text-4xl md:text-5xl lg:text-6xl">
              Insights &{" "}
              <span className="text-gradient">Ideas</span>
            </h1>
            <p className="mt-4 sm:mt-6 max-w-xl text-base sm:text-lg text-text-muted">
              Thoughts on technology, engineering, and building the future —
              from the Techo team.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Tags */}
      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTag(null)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                !activeTag
                  ? "bg-accent-blue text-primary"
                  : "border border-glass-border text-text-muted hover:border-accent-blue/40 hover:text-accent-blue"
              }`}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  activeTag === tag
                    ? "bg-accent-blue text-primary"
                    : "border border-glass-border text-text-muted hover:border-accent-blue/40 hover:text-accent-blue"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            {filtered.map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="group glass-card rounded-2xl p-5 sm:p-8 transition-all duration-500 hover:border-accent-blue/30 hover:shadow-[0_0_30px_rgba(0,180,216,0.12)]"
              >
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-accent-blue/10 px-3 py-0.5 text-xs font-medium text-accent-blue"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <Link href={`/blog/${post.slug}`}>
                  <h2 className="mt-4 font-[var(--font-subheading)] text-xl font-semibold text-text-primary transition-colors group-hover:text-accent-blue">
                    {post.title}
                  </h2>
                </Link>

                {/* Excerpt */}
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {post.excerpt}
                </p>

                {/* Meta */}
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-text-muted">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex items-center gap-1 text-sm font-medium text-accent-blue opacity-100 sm:opacity-0 transition-all sm:group-hover:opacity-100"
                  >
                    Read
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
