"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import GradientBlob from "@/components/GradientBlob";
import PageTransition from "@/components/PageTransition";

const contactInfo = [
  { icon: Mail, label: "Email", value: "hello@techo.dev", href: "mailto:hello@techo.dev" },
  { icon: Phone, label: "Phone", value: "+1 (415) 555-0199", href: "tel:+14155550199" },
  { icon: MapPin, label: "Office", value: "San Francisco, CA", href: "#" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-40">
        <GradientBlob color="blue" size="lg" className="-left-40 top-10" />
        <GradientBlob color="teal" size="md" className="right-20 -top-20" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <p className="font-[var(--font-subheading)] text-sm font-semibold uppercase tracking-widest text-accent-blue">
              Contact
            </p>
            <h1 className="mt-4 font-[var(--font-heading)] text-3xl font-bold tracking-wider sm:text-4xl md:text-5xl lg:text-6xl">
              Let&apos;s{" "}
              <span className="text-gradient">Connect</span>
            </h1>
            <p className="mt-4 sm:mt-6 max-w-xl text-base sm:text-lg text-text-muted">
              Have a project in mind? Want to learn more? Drop us a message and
              we&apos;ll get back to you within 24 hours.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Form + Info */}
      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-5">
            {/* Form */}
            <AnimatedSection className="lg:col-span-3">
              <div className="glass-card rounded-2xl p-5 sm:p-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center py-12 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-teal/20">
                      <CheckCircle size={32} className="text-accent-teal" />
                    </div>
                    <h3 className="mt-6 font-[var(--font-heading)] text-2xl font-bold text-text-primary">
                      Message Sent!
                    </h3>
                    <p className="mt-3 text-text-muted">
                      Thanks for reaching out. We&apos;ll be in touch within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-sm text-accent-blue hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-2 block text-sm font-medium text-text-primary">
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="John Doe"
                          className="w-full rounded-xl border border-glass-border bg-primary/50 px-4 py-3 text-sm text-text-primary placeholder-text-muted/60 outline-none transition-all focus:border-accent-blue focus:shadow-[0_0_12px_rgba(0,180,216,0.15)]"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-text-primary">
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="john@company.com"
                          className="w-full rounded-xl border border-glass-border bg-primary/50 px-4 py-3 text-sm text-text-primary placeholder-text-muted/60 outline-none transition-all focus:border-accent-blue focus:shadow-[0_0_12px_rgba(0,180,216,0.15)]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="mb-2 block text-sm font-medium text-text-primary">
                        Subject
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        placeholder="How can we help?"
                        className="w-full rounded-xl border border-glass-border bg-primary/50 px-4 py-3 text-sm text-text-primary placeholder-text-muted/60 outline-none transition-all focus:border-accent-blue focus:shadow-[0_0_12px_rgba(0,180,216,0.15)]"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="mb-2 block text-sm font-medium text-text-primary">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell us about your project..."
                        className="w-full resize-none rounded-xl border border-glass-border bg-primary/50 px-4 py-3 text-sm text-text-primary placeholder-text-muted/60 outline-none transition-all focus:border-accent-blue focus:shadow-[0_0_12px_rgba(0,180,216,0.15)]"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-teal px-8 py-3.5 text-sm font-semibold text-primary transition-all hover:shadow-[0_0_30px_rgba(0,180,216,0.5)] disabled:opacity-70"
                    >
                      {loading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="h-4 w-4 rounded-full border-2 border-primary/30 border-t-primary"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </form>
                )}
              </div>
            </AnimatedSection>

            {/* Contact Info */}
            <AnimatedSection direction="right" className="lg:col-span-2">
              <div className="space-y-4 sm:space-y-6">
                {contactInfo.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-start gap-3 sm:gap-4 rounded-xl border border-glass-border bg-secondary/60 p-4 sm:p-6 transition-all hover:border-accent-blue/40 hover:shadow-[0_0_20px_rgba(0,180,216,0.1)]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-blue/10">
                      <item.icon size={20} className="text-accent-blue" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-muted">{item.label}</p>
                      <p className="mt-1 font-[var(--font-subheading)] text-text-primary">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}

                {/* Map placeholder */}
                <div className="overflow-hidden rounded-xl border border-glass-border bg-secondary/60">
                  <div className="flex h-48 items-center justify-center bg-gradient-to-br from-primary to-secondary">
                    <div className="text-center">
                      <MapPin size={32} className="mx-auto text-accent-blue/40" />
                      <p className="mt-2 text-sm text-text-muted">
                        San Francisco, CA 94105
                      </p>
                      <p className="text-xs text-text-muted/60">
                        Interactive map coming soon
                      </p>
                    </div>
                  </div>
                </div>

                {/* Office hours */}
                <div className="rounded-xl border border-glass-border bg-secondary/60 p-4 sm:p-6">
                  <h3 className="font-[var(--font-subheading)] font-semibold text-text-primary">
                    Office Hours
                  </h3>
                  <div className="mt-3 space-y-2 text-sm text-text-muted">
                    <div className="flex justify-between">
                      <span>Monday — Friday</span>
                      <span className="text-text-primary">9:00 AM — 6:00 PM PST</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday — Sunday</span>
                      <span className="text-text-primary">Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
