"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import AnimatedSection from "@/components/AnimatedSection";
import GlowButton from "@/components/GlowButton";
import GradientBlob from "@/components/GradientBlob";
import PageTransition from "@/components/PageTransition";
import { services } from "@/data/services";

export default function ServicesPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-20 lg:pt-40">
        <GradientBlob color="teal" size="lg" className="-left-40 -top-20" />
        <GradientBlob color="blue" size="md" className="right-10 bottom-0" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <p className="font-[var(--font-subheading)] text-sm font-semibold uppercase tracking-widest text-accent-teal">
              What We Do
            </p>
            <h1 className="mt-4 font-[var(--font-heading)] text-3xl font-bold tracking-wider sm:text-4xl md:text-5xl lg:text-6xl">
              Our{" "}
              <span className="text-gradient">Services</span>
            </h1>
            <p className="mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-text-muted">
              End-to-end technology solutions designed to transform your business.
              From AI and cloud to security and custom software — we&apos;ve got you covered.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative glass-card rounded-2xl p-5 sm:p-8 transition-all duration-500 hover:border-accent-blue/30 hover:shadow-[0_0_40px_rgba(0,180,216,0.12)]"
              >
                {/* Icon */}
                <div className="mb-4 sm:mb-6 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-blue/20 to-accent-teal/20 transition-transform duration-300 group-hover:scale-110">
                  <service.icon size={24} className="text-accent-blue sm:[&]:w-7 sm:[&]:h-7" />
                </div>

                {/* Title */}
                <h3 className="font-[var(--font-subheading)] text-xl font-semibold text-text-primary">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="mt-6 space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-text-muted"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-accent-teal" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Corner accent */}
                <div className="absolute right-0 top-0 h-20 w-20 rounded-bl-[100px] bg-gradient-to-bl from-accent-blue/5 to-transparent" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Process */}
      <section className="relative py-14 sm:py-20 lg:py-24">
        <div className="bg-gradient-radial absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="How We Work"
            subtitle="A proven process that delivers results, every time."
          />

          <div className="mt-10 sm:mt-16 grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4">
            {[
              { step: "01", title: "Discovery", desc: "Deep-dive into your business, challenges, and goals to define the perfect strategy." },
              { step: "02", title: "Design", desc: "Architect scalable, future-proof solutions with clear milestones and deliverables." },
              { step: "03", title: "Build", desc: "Agile development with weekly sprints, continuous testing, and transparent progress." },
              { step: "04", title: "Scale", desc: "Deploy, monitor, and optimize. We stay with you post-launch to ensure success." },
            ].map((item, i) => (
              <AnimatedSection key={item.step} delay={i * 0.15}>
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full border-2 border-accent-blue/30 font-[var(--font-heading)] text-base sm:text-xl font-bold text-accent-blue">
                    {item.step}
                  </div>
                  <h3 className="mt-3 sm:mt-4 font-[var(--font-subheading)] text-base sm:text-lg font-semibold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-text-muted">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* CTA */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <AnimatedSection>
            <h2 className="font-[var(--font-heading)] text-2xl font-bold tracking-wider sm:text-3xl md:text-4xl">
              Have a Project in Mind?
            </h2>
            <p className="mx-auto mt-3 sm:mt-4 max-w-xl text-base sm:text-lg text-text-muted">
              Let&apos;s discuss how Techo can help you achieve your technology goals.
              First consultation is always free.
            </p>
            <div className="mt-8">
              <GlowButton href="/contact">Schedule a Call</GlowButton>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}
