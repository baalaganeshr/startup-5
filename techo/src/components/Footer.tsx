import Link from "next/link";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

const footerLinks = {
  Product: [
    { href: "/services", label: "Services" },
    { href: "/pricing", label: "Pricing" },
    { href: "/blog", label: "Blog" },
  ],
  Company: [
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "#", label: "Careers" },
  ],
  Resources: [
    { href: "/blog", label: "Documentation" },
    { href: "#", label: "API Reference" },
    { href: "#", label: "Status" },
  ],
};

const socials = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "mailto:hello@techo.dev", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-glass-border bg-secondary/50">
      {/* Glow line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-blue/40 to-transparent" />
      <div className="absolute top-0 left-1/4 right-1/4 h-px blur-sm bg-gradient-to-r from-transparent via-accent-blue/30 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent-blue to-accent-teal">
                <span className="font-[var(--font-heading)] text-sm font-bold text-primary">T</span>
              </div>
              <span className="font-[var(--font-heading)] text-xl font-bold tracking-wider text-text-primary">
                TECHO
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-muted">
              Building tomorrow&apos;s technology today. We help businesses harness AI, cloud, and
              cutting-edge software to stay ahead of the curve.
            </p>
            <div className="mt-6 flex gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-glass-border text-text-muted transition-all hover:border-accent-blue hover:text-accent-blue hover:shadow-[0_0_12px_rgba(0,180,216,0.2)]"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-[var(--font-subheading)] text-sm font-semibold uppercase tracking-wider text-text-primary">
                {category}
              </h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-muted transition-colors hover:text-accent-blue"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-glass-border pt-8 sm:flex-row">
          <p className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} Techo. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-text-muted">
            <a href="#" className="hover:text-accent-blue">Privacy Policy</a>
            <a href="#" className="hover:text-accent-blue">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
