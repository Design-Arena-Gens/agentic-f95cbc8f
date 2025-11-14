export type Project = {
  title: string;
  description: string;
  href: string;
  tech: string[];
  accent: string;
};

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
  description: string;
  achievements: string[];
};

export type SkillCategory = {
  title: string;
  items: string[];
};

export type Testimonial = {
  name: string;
  title: string;
  quote: string;
};

export const hero = {
  name: "Alex Carter",
  title: "Senior Front-End & UX Engineer",
  location: "San Francisco, CA",
  availability: "Open to remote-friendly roles and select freelance engagements",
  blurb:
    "I design and develop polished web experiences that feel effortless to use. My focus is on performance, accessibility, and developer tooling that scales with product teams.",
  primaryCta: {
    label: "View Projects",
    href: "#projects",
  },
  secondaryCta: {
    label: "Schedule Intro Call",
    href: "https://cal.com/alex-carter/intro",
  },
};

export const projects: Project[] = [
  {
    title: "Pulse UI System",
    description:
      "A scalable component library powering a multi-brand design system with themeable tokens, accessibility baked in, and story-driven documentation.",
    href: "https://dribbble.com/shots",
    tech: ["Next.js", "Radix UI", "Tailwind CSS", "Storybook"],
    accent: "from-violet-500 to-indigo-500",
  },
  {
    title: "Aurora Analytics",
    description:
      "Responsive analytics dashboard that renders real-time metrics for SaaS growth teams with 99.9% uptime and light/dark mode support.",
    href: "https://github.com",
    tech: ["TypeScript", "React Query", "Supabase", "D3.js"],
    accent: "from-emerald-500 to-teal-500",
  },
  {
    title: "Tandem Remote",
    description:
      "Virtual office platform with spatial audio, shared canvases, and integrations with Jira and Linear to keep async teams aligned.",
    href: "https://tandem.chat",
    tech: ["Next.js", "WebRTC", "Framer Motion", "Node.js"],
    accent: "from-sky-500 to-cyan-500",
  },
];

export const experiences: Experience[] = [
  {
    company: "Orbit Labs",
    role: "Staff Front-End Engineer",
    start: "2022",
    end: "Present",
    description:
      "Led the web platform team building customer dashboards used by 200k+ monthly active users.",
    achievements: [
      "Rebuilt the design system with semantic tokens, cutting UI implementation time by 35%.",
      "Introduced performance budgets and automated audits, improving LCP from 3.1s to 1.2s.",
      "Mentored six engineers, establishing a front-end guild with weekly knowledge shares.",
    ],
  },
  {
    company: "Hinterland",
    role: "Senior Product Engineer",
    start: "2019",
    end: "2022",
    description:
      "Shipped high-impact features for a global e-commerce platform serving 50+ countries.",
    achievements: [
      "Architected a server-driven UI workflow enabling rapid experimentation across locales.",
      "Collaborated with UX to overhaul checkout, increasing conversion by 12% YoY.",
      "Implemented visual regression testing and reduced escaped bugs by 48%.",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "HTML & CSS", "GraphQL", "SQL"],
  },
  {
    title: "Frameworks",
    items: ["Next.js", "React", "Remix", "Astro", "Vue"],
  },
  {
    title: "Tooling",
    items: ["Tailwind CSS", "Vite", "Turborepo", "Storybook", "Playwright"],
  },
  {
    title: "Practices",
    items: ["Design Systems", "Accessibility", "UX Research", "CI/CD", "Mentorship"],
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Maya Thompson",
    title: "VP of Product, Orbit Labs",
    quote:
      "Alex brings deep empathy for users and clarity for teams. Our product velocity skyrocketed once he led the front-end platform.",
  },
  {
    name: "Diego Alvarez",
    title: "Design Director, Hinterland",
    quote:
      "A rare blend of product intuition and technical rigor. Alex translates complex UX challenges into elegant shipped experiences.",
  },
];

export const contact = {
  email: "hello@alexcarter.dev",
  calendly: "https://cal.com/alex-carter/intro",
  github: "https://github.com/alexcarter",
  linkedin: "https://www.linkedin.com/in/alexcarter",
  dribbble: "https://dribbble.com/alexcarter",
};
