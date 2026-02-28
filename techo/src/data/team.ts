export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
}

export const team: TeamMember[] = [
  {
    id: "alex-chen",
    name: "Alex Chen",
    role: "CEO & Co-Founder",
    bio: "Former Google AI researcher with 15+ years in tech. Passionate about building products that push boundaries.",
    avatar: "AC",
    socials: { linkedin: "#", twitter: "#" },
  },
  {
    id: "sarah-kumar",
    name: "Sarah Kumar",
    role: "CTO & Co-Founder",
    bio: "Ex-AWS principal engineer. Specializes in distributed systems and cloud-native architectures at scale.",
    avatar: "SK",
    socials: { linkedin: "#", github: "#" },
  },
  {
    id: "marcus-johnson",
    name: "Marcus Johnson",
    role: "VP of Engineering",
    bio: "Led engineering teams at Meta and Stripe. Expert in building high-performance, developer-first platforms.",
    avatar: "MJ",
    socials: { linkedin: "#", github: "#", twitter: "#" },
  },
  {
    id: "elena-rodriguez",
    name: "Elena Rodriguez",
    role: "Head of AI/ML",
    bio: "PhD in Machine Learning from MIT. Published 20+ papers on deep learning and reinforcement learning.",
    avatar: "ER",
    socials: { linkedin: "#", twitter: "#" },
  },
  {
    id: "david-park",
    name: "David Park",
    role: "Head of Security",
    bio: "Former NSA cybersecurity analyst. Certified CISSP, CEH, and OSCP. Builds zero-trust architectures.",
    avatar: "DP",
    socials: { linkedin: "#" },
  },
  {
    id: "maya-patel",
    name: "Maya Patel",
    role: "Head of Design",
    bio: "Award-winning UX designer from Apple. Creates intuitive experiences that delight users and drive engagement.",
    avatar: "MP",
    socials: { linkedin: "#", twitter: "#" },
  },
];

export const milestones = [
  { year: "2022", title: "Founded", description: "Techo founded in San Francisco with a mission to democratize advanced technology." },
  { year: "2023", title: "Series A", description: "Raised $12M Series A to scale our AI and cloud solutions platform." },
  { year: "2024", title: "100+ Clients", description: "Crossed 100 enterprise clients across finance, healthcare, and tech sectors." },
  { year: "2025", title: "Global Expansion", description: "Opened offices in London, Singapore, and Tokyo. Team grew to 200+." },
  { year: "2026", title: "Series B", description: "Raised $45M Series B. Launched next-gen AI platform and edge computing suite." },
];
