"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown, Sparkles } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import AnimatedSection from "@/components/AnimatedSection";
import GlowButton from "@/components/GlowButton";
import GradientBlob from "@/components/GradientBlob";
import PageTransition from "@/components/PageTransition";
import { pricingTiers, faqItems } from "@/data/pricing";

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-40">
        <GradientBlob color="purple" size="lg" className="-right-40 -top-20" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="font-[var(--font-subheading)] text-sm font-semibold uppercase tracking-widest text-accent-purple">
              Pricing
            </p>
            <h1 className="mt-4 font-[var(--font-heading)] text-3xl font-bold tracking-wider sm:text-4xl md:text-5xl lg:text-6xl">
              Simple, Transparent{" "}
              <span className="text-gradient-purple">Pricing</span>
            </h1>
            <p className="mx-auto mt-4 sm:mt-6 max-w-xl text-base sm:text-lg text-text-muted">
              Choose the plan that fits your needs. Scale up or down anytime.
              Enterprise plans are fully customizable.
            </p>
          </AnimatedSection>

          {/* Toggle */}
          <AnimatedSection delay={0.2}>
            <div className="mt-8 sm:mt-10 flex items-center justify-center gap-3 sm:gap-4">
              <span className={`text-sm font-medium ${!isYearly ? "text-text-primary" : "text-text-muted"}`}>
                Monthly
              </span>
              <button
                onClick={() => setIsYearly(!isYearly)}
                className={`relative h-7 w-14 rounded-full transition-colors ${
                  isYearly ? "bg-accent-blue" : "bg-secondary"
                } border border-glass-border`}
                aria-label="Toggle yearly billing"
              >
                <motion.div
                  animate={{ x: isYearly ? 28 : 2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="absolute top-0.5 h-6 w-6 rounded-full bg-text-primary"
                />
              </button>
              <span className={`text-sm font-medium ${isYearly ? "text-text-primary" : "text-text-muted"}`}>
                Yearly{" "}
                <span className="ml-1 rounded-full bg-accent-teal/20 px-2 py-0.5 text-xs text-accent-teal">
                  Save 17%
                </span>
              </span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
            {pricingTiers.map((tier, i) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -5 }}
                className={`relative rounded-2xl border p-5 sm:p-8 backdrop-blur-sm transition-all duration-500 ${
                  tier.highlighted
                    ? "border-accent-blue/50 bg-secondary/80 shadow-[0_0_50px_rgba(0,180,216,0.15)]"
                    : "border-glass-border bg-secondary/40 hover:border-accent-blue/30"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent-blue to-accent-teal px-4 py-1 text-xs font-semibold text-primary">
                      <Sparkles size={12} />
                      Most Popular
                    </div>
                  </div>
                )}

                <h3 className="font-[var(--font-subheading)] text-xl font-semibold text-text-primary">
                  {tier.name}
                </h3>
                <p className="mt-2 text-sm text-text-muted">{tier.description}</p>

                <div className="mt-5 sm:mt-6">
                  {tier.monthlyPrice === 0 ? (
                    <div className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-text-primary">
                      Custom
                    </div>
                  ) : (
                    <div className="flex items-baseline gap-1">
                      <span className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-text-primary">
                        ${isYearly ? Math.round(tier.yearlyPrice / 12) : tier.monthlyPrice}
                      </span>
                      <span className="text-sm text-text-muted">/month</span>
                    </div>
                  )}
                  {tier.monthlyPrice > 0 && isYearly && (
                    <p className="mt-1 text-xs text-accent-teal">
                      ${tier.yearlyPrice}/year — billed annually
                    </p>
                  )}
                </div>

                <ul className="mt-5 sm:mt-8 space-y-2.5 sm:space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check size={16} className="mt-0.5 flex-shrink-0 text-accent-teal" />
                      <span className="text-text-muted">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 sm:mt-8">
                  <GlowButton
                    href="/contact"
                    variant={tier.highlighted ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {tier.cta}
                  </GlowButton>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* FAQ */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="FAQ"
            subtitle="Got questions? We've got answers."
          />

          <div className="mt-12 space-y-4">
            {faqItems.map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <div className="rounded-xl border border-glass-border bg-secondary/40 backdrop-blur-sm transition-all duration-300 hover:border-accent-blue/20">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between px-4 py-4 sm:px-6 sm:py-5 text-left"
                  >
                    <span className="text-sm font-medium text-text-primary">
                      {item.question}
                    </span>
                    <motion.div
                      animate={{ rotate: openFaq === i ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown size={18} className="text-text-muted" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 pb-4 sm:px-6 sm:pb-5 text-sm leading-relaxed text-text-muted">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
