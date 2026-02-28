"use client";

import { motion } from "framer-motion";
import { Target, Eye, Heart, Linkedin, Github, Twitter } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import AnimatedSection from "@/components/AnimatedSection";
import Card from "@/components/Card";
import GradientBlob from "@/components/GradientBlob";
import PageTransition from "@/components/PageTransition";
import { team, milestones } from "@/data/team";

const values = [
  {
    icon: Target,
    title: "Mission",
    description:
      "Democratize advanced technology. We believe every business — from startups to enterprises — deserves access to world-class AI, cloud, and security solutions.",
  },
  {
    icon: Eye,
    title: "Vision",
    description:
      "A world where technology amplifies human potential. We envision a future where intelligent systems handle complexity so people can focus on creativity.",
  },
  {
    icon: Heart,
    title: "Values",
    description:
      "Engineering excellence, radical transparency, and relentless customer focus. We ship fast, iterate often, and never compromise on quality.",
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-20 lg:pt-40">
        <GradientBlob color="blue" size="lg" className="-right-40 -top-20" />
        <GradientBlob color="purple" size="md" className="-left-20 bottom-0" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <p className="font-[var(--font-subheading)] text-sm font-semibold uppercase tracking-widest text-accent-blue">
              About Techo
            </p>
            <h1 className="mt-4 font-[var(--font-heading)] text-3xl font-bold tracking-wider sm:text-4xl md:text-5xl lg:text-6xl">
              We Build What&apos;s{" "}
              <span className="text-gradient">Next</span>
            </h1>
            <p className="mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-text-muted">
              Founded in 2022, Techo is on a mission to democratize advanced technology.
              We&apos;re a team of engineers, researchers, and builders passionate about
              solving hard problems with elegant solutions.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <div className="section-divider" />

      {/* Mission / Vision / Values */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
            {values.map((item, i) => (
              <Card key={item.title} glowColor={["blue", "teal", "purple"][i] as "blue" | "teal" | "purple"}>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-blue/20 to-accent-teal/10 ring-1 ring-accent-blue/20">
                  <item.icon size={24} className="text-accent-blue" />
                </div>
                <h3 className="font-[var(--font-subheading)] text-xl font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Timeline */}
      <section className="relative py-14 sm:py-20 lg:py-24">
        <div className="bg-gradient-radial absolute inset-0" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Journey"
            subtitle="From a small team with a big vision to a global technology company."
          />

          <div className="relative mt-10 sm:mt-16">
            {/* Center line: left on mobile, center on md+ */}
            <div className="absolute left-4 sm:left-1/2 top-0 h-full w-px sm:-translate-x-1/2 bg-gradient-to-b from-accent-blue via-accent-teal to-accent-purple" />

            <div className="space-y-8 sm:space-y-12">
              {milestones.map((milestone, i) => (
                <AnimatedSection
                  key={milestone.year}
                  delay={i * 0.1}
                  direction={i % 2 === 0 ? "left" : "right"}
                >
                  {/* Mobile: all left-aligned; Desktop: alternating */}
                  <div
                    className={`flex items-start sm:items-center gap-4 sm:gap-8 ${
                      i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                    }`}
                  >
                    {/* Content — on mobile: always left of dot shifted right */}
                    <div className="hidden sm:block sm:flex-1">
                      <div className={i % 2 === 0 ? "text-right" : "text-left"}>
                        <div className="font-[var(--font-heading)] text-xl sm:text-2xl font-bold text-accent-blue">
                          {milestone.year}
                        </div>
                        <h3 className="mt-1 font-[var(--font-subheading)] text-base sm:text-lg font-semibold text-text-primary">
                          {milestone.title}
                        </h3>
                        <p className="mt-2 text-sm text-text-muted">{milestone.description}</p>
                      </div>
                    </div>

                    {/* Dot */}
                    <div className="relative z-10 mt-1 sm:mt-0 flex h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0 items-center justify-center rounded-full bg-accent-blue shadow-[0_0_12px_rgba(0,180,216,0.5)]">
                      <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-text-primary" />
                    </div>

                    {/* Mobile content (visible only on small screens) */}
                    <div className="sm:hidden flex-1">
                      <div className="font-[var(--font-heading)] text-lg font-bold text-accent-blue">
                        {milestone.year}
                      </div>
                      <h3 className="mt-1 font-[var(--font-subheading)] text-base font-semibold text-text-primary">
                        {milestone.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-text-muted">{milestone.description}</p>
                    </div>

                    {/* Spacer (desktop only) */}
                    <div className="hidden sm:block sm:flex-1" />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Team */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Meet the Team"
            subtitle="World-class talent from Google, AWS, Meta, Apple, and more."
          />

          <div className="mt-10 sm:mt-16 grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="group glass-card rounded-2xl p-5 sm:p-6 transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,180,216,0.15)] hover:border-accent-blue/30"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent-blue to-accent-teal text-lg font-bold text-primary">
                    {member.avatar}
                  </div>
                  <div>
                    <h3 className="font-[var(--font-subheading)] font-semibold text-text-primary">
                      {member.name}
                    </h3>
                    <p className="text-sm text-accent-blue">{member.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-text-muted">{member.bio}</p>
                <div className="mt-4 flex gap-3">
                  {member.socials.linkedin && (
                    <a href={member.socials.linkedin} className="text-text-muted hover:text-accent-blue">
                      <Linkedin size={16} />
                    </a>
                  )}
                  {member.socials.github && (
                    <a href={member.socials.github} className="text-text-muted hover:text-accent-blue">
                      <Github size={16} />
                    </a>
                  )}
                  {member.socials.twitter && (
                    <a href={member.socials.twitter} className="text-text-muted hover:text-accent-blue">
                      <Twitter size={16} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
