import { Brain, Cloud, Shield, Code, BarChart3, Cpu } from "lucide-react";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: typeof Brain;
  features: string[];
}

export const services: Service[] = [
  {
    id: "ai-solutions",
    title: "AI & Machine Learning",
    description:
      "Harness the power of artificial intelligence to automate processes, predict trends, and unlock insights from your data at scale.",
    icon: Brain,
    features: [
      "Custom ML model development",
      "Natural language processing",
      "Computer vision solutions",
      "Predictive analytics",
    ],
  },
  {
    id: "cloud-infrastructure",
    title: "Cloud Infrastructure",
    description:
      "Build resilient, scalable cloud architectures that grow with your business. Multi-cloud, hybrid, and edge deployments.",
    icon: Cloud,
    features: [
      "Multi-cloud strategy",
      "Kubernetes orchestration",
      "Serverless architecture",
      "Cost optimization",
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description:
      "Protect your digital assets with enterprise-grade security. Zero-trust architecture, threat detection, and compliance.",
    icon: Shield,
    features: [
      "Zero-trust implementation",
      "24/7 threat monitoring",
      "Penetration testing",
      "Compliance automation",
    ],
  },
  {
    id: "custom-software",
    title: "Custom Software",
    description:
      "Bespoke software solutions engineered to solve your unique challenges. From concept to deployment, we build it right.",
    icon: Code,
    features: [
      "Full-stack development",
      "API design & integration",
      "Microservices architecture",
      "DevOps & CI/CD pipelines",
    ],
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    description:
      "Transform raw data into actionable intelligence. Real-time dashboards, ETL pipelines, and business intelligence.",
    icon: BarChart3,
    features: [
      "Real-time dashboards",
      "ETL pipeline design",
      "Data warehouse solutions",
      "Business intelligence",
    ],
  },
  {
    id: "iot-edge",
    title: "IoT & Edge Computing",
    description:
      "Connect the physical and digital worlds. Smart sensors, edge processing, and real-time device management at scale.",
    icon: Cpu,
    features: [
      "IoT platform development",
      "Edge computing solutions",
      "Digital twin modeling",
      "Fleet management",
    ],
  },
];
