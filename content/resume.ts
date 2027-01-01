// Resume content rendered at /resume. Edit this file; the page picks it up automatically.
// This page is the public resume (there is no downloadable PDF), so keep it current.
// Intentionally omitted from the web version: phone, email (shown site-wide), citizenship,
// GPA, and projects (those live on /projects).

export type ResumeEducation = {
  school: string;
  degrees: { credential: string; period: string }[];
};

export type ResumeJob = {
  company: string;
  role: string;
  period: string;
  bullets: string[];
};

export type ResumeSkillGroup = {
  group: string;
  items: string[];
  /** "tags" for concrete tools; "text" for broad concepts, which read better as a sentence. */
  display?: "tags" | "text";
};

export type ResumeTalk = {
  title: string;
  venue: string;
  date: string;
  summary: string;
};

export const education: ResumeEducation[] = [
  {
    school: "George Mason University",
    degrees: [
      { credential: "M.S. in Computer Science", period: "Expected May 2027" },
      { credential: "B.S. in Computer Science", period: "Earned Dec 2026" },
    ],
  },
];

export const skills: ResumeSkillGroup[] = [
  {
    group: "Languages",
    items: ["Python", "Java", "C", "Go", "TypeScript", "JavaScript", "SQL"],
  },
  {
    group: "Web & APIs",
    items: ["React", "Next.js", "Node.js", "Express", "REST APIs", "HTTP", "WebRTC", "OpenAI APIs"],
  },
  {
    group: "Cloud & data",
    items: ["AWS", "Docker", "Kubernetes", "PostgreSQL", "MongoDB", "Linux"],
  },
  {
    group: "Development",
    items: ["Git", "GitHub Actions", "Jest", "Vitest", "CI/CD", "SDLC", "AI-assisted development"],
  },
  {
    group: "Core CS",
    display: "text",
    items: [
      "Data structures and algorithms",
      "Object-oriented programming",
      "Operating systems",
      "Concurrency",
      "Networking",
    ],
  },
  {
    group: "Systems & AI",
    display: "text",
    items: ["Distributed systems", "System design", "Scalability", "Reliability", "Generative AI", "LLMs"],
  },
];

export const experience: ResumeJob[] = [
  {
    company: "Tepeyac OB/GYN",
    role: "IT Support Manager",
    period: "Sep 2026 – Present",
    bullets: [
      "Serve as the sole IT administrator for 20–30 users, managing Windows workstations, Active Directory accounts, and access to clinical applications",
      "Set up provider workstations and troubleshoot issues across Citrix, VPN connections, shared storage, and printers",
      "Maintain the equipment inventory, manage access permissions, and document system changes",
    ],
  },
  {
    company: "TUMI",
    role: "Associate Manager",
    period: "Jun 2024 – Present",
    bullets: [
      "Co-lead a five-person team, oversee daily store operations, and coach associates on sales and service",
      "Helped raise store conversion from 10% to 13% by tracking sales trends and coaching associates on customer engagement",
      "Cut average repair turnaround from 3–4 months to 3–4 weeks by improving how the team tracked repairs and followed up on delays",
    ],
  },
];

export const talks: ResumeTalk[] = [
  {
    title: "Stuck, Reset, Comeback",
    venue: "Invited speaker, Department of Computer Science, Northern Virginia Community College",
    date: "Nov 2025",
    summary:
      "A talk to computer science students on resilience, overcoming setbacks, and rebuilding momentum.",
  },
];
