export interface PricingTier {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export const pricingTiers: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Perfect for startups and small teams getting off the ground.",
    monthlyPrice: 299,
    yearlyPrice: 2990,
    features: [
      "Up to 5 team members",
      "Basic cloud infrastructure",
      "Standard security monitoring",
      "Email support (48h response)",
      "1 custom integration",
      "Monthly performance reports",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    id: "pro",
    name: "Pro",
    description: "For growing businesses that need advanced solutions and scale.",
    monthlyPrice: 799,
    yearlyPrice: 7990,
    features: [
      "Up to 25 team members",
      "Advanced cloud & AI solutions",
      "24/7 threat monitoring",
      "Priority support (4h response)",
      "Unlimited integrations",
      "Real-time analytics dashboard",
      "Dedicated account manager",
      "Custom ML model training",
    ],
    highlighted: true,
    cta: "Start Free Trial",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "Full-scale solutions for organizations with complex needs.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "Unlimited team members",
      "Full-stack custom solutions",
      "Zero-trust security suite",
      "24/7 dedicated support team",
      "On-premise deployment option",
      "Custom SLA agreements",
      "Executive strategy sessions",
      "Compliance & audit support",
      "Custom training programs",
    ],
    highlighted: false,
    cta: "Contact Sales",
  },
];

export const faqItems = [
  {
    question: "Can I switch plans at any time?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle. Pro-rated credits are applied automatically.",
  },
  {
    question: "Is there a free trial available?",
    answer:
      "The Pro plan includes a 14-day free trial with full access to all features. No credit card required to start.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, ACH bank transfers, and wire transfers for Enterprise plans. All payments are processed securely through Stripe.",
  },
  {
    question: "Do you offer discounts for annual billing?",
    answer:
      "Yes! Annual billing saves you approximately 17% compared to monthly billing. The discount is applied automatically when you select yearly billing.",
  },
  {
    question: "What happens when my trial ends?",
    answer:
      "You'll be notified before your trial ends. If you choose not to subscribe, your account will be downgraded to a read-only state. No data is ever deleted.",
  },
];
