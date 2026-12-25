/**
 * All site content lives here. Edit this file to update the portfolio —
 * components only handle presentation.
 */
import type { Tone } from "./tones";
import { sampleRecommendations } from "./sampleRecommendations";

export const profile = {
  name: "Abhishek Tiwari",
  shortName: "Abhishek",
  title: "Member of Technical Staff · Salesforce",
  tagline: "Agentic AI · Distributed Systems · Full Stack",
  location: "Hyderabad, India",
  summary:
    "I build scalable distributed systems and agent-first products for enterprise customers — from 0-to-1 architecture through release, adoption and analytics.",
  about: [
    "I'm a software engineer with 5+ years of experience building scalable distributed systems and leading 0-to-1 product development, with deep expertise in designing agent-first products for enterprise customers.",
    "I operate with senior-level ownership across architecture, code and PR reviews, end-to-end release management, and product adoption telemetry and analytics. My foundation spans Go, Java, Node.js, React, LWC, Docker and Kubernetes — with a track record of high-availability systems and measurable business impact across cross-functional teams.",
  ],
  highlightTerms: ["Go", "Java", "Node.js", "React", "LWC", "Docker", "Kubernetes", "agent-first products", "distributed systems"],
  resume: "Abhishek_Tiwari_Resume_FullStack.pdf",
  stats: [
    { value: "5+", label: "Years experience" },
    { value: "1", label: "Patent pending" },
    { value: "80%", label: "Less downtime" },
    { value: ">90%", label: "Test coverage" },
  ],
};

export const contact = {
  email: "at03163@gmail.com",
  phone: "+918449974297",
  whatsapp: "918445537711",
  linkedin: "https://linkedin.com/in/abhishektiwari016",
  github: "https://github.com/abhishek-tiwari-016",
};

export const funFacts: { emoji: string; text: string; tone: Tone }[] = [
  { emoji: "👨‍💻", text: "I've worked on distributed systems using Go and Kubernetes.", tone: "sunset" },
  { emoji: "🌍", text: "I love building on GCP and AWS cloud-native infra.", tone: "ocean" },
  { emoji: "✍️", text: "I love simplifying complex systems into readable code.", tone: "citrus" },
  { emoji: "🧠", text: "My current obsession: making dev tools more intuitive.", tone: "forest" },
  { emoji: "🌎", text: "I enjoy understanding world affairs and geopolitics.", tone: "violet" },
  { emoji: "💹", text: "I'm fascinated by finance and love investing in financial markets.", tone: "ocean" },
];

export type Job = {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  stack: string[];
  highlights: string[];
};

export const experience: Job[] = [
  {
    role: "Member of Technical Staff (MTS)",
    company: "Salesforce",
    location: "Hyderabad, India",
    period: "Jan 2026 – Present",
    current: true,
    stack: ["Java", "LWC", "Node.js", "TypeScript", "MCP", "AI Agents", "Office Add-ins"],
    highlights: [
      "Built an MS Word Add-in integrating Salesforce CRM with Word for AI-assisted authoring of policies and clauses backed by Salesforce data; filed a patent (pending) for an algorithm that smartly synchronizes policy content between CRM and Word.",
      "Built a standalone, agent-first chat application covering the end-to-end IT Service Management (ITSM) ticket lifecycle — raise issues, get resolutions and manage tickets in one place — powered by custom-built ITSM MCP tools.",
      "Building Agentic ITSM: autonomous, goal-driven AI agents that sense incidents, alerts and vulnerabilities, classify and prioritize impact, and execute guarded multi-step remediations with human approvals and audit trails.",
      "Coordinated feature rollouts via release gates, org preferences, Metadata API settings, CAB reviews and patch promotions; on PagerDuty on-call rotation.",
    ],
  },
  {
    role: "Software Engineer",
    company: "NCR Voyix Corporation",
    location: "Hyderabad, India",
    period: "Jul 2022 – Dec 2025",
    stack: ["Go", "Node.js", "React", "TypeScript", "Kubernetes", "GCP", "Prometheus", "Grafana"],
    highlights: [
      "Designed and developed 3+ distributed microservices (Authentication, Configuration, Analytics/Monitoring) integrated with multiple POS systems, built for scalability and resilience.",
      "Delivered 4+ end-to-end features with Node.js, React and TypeScript.",
      "Reduced operational downtime by 80% with Prometheus monitoring, Grafana dashboards and Go-based tooling.",
      "Achieved >90% test coverage across services and set up CI/CD with GitHub Actions, cutting deployment failures.",
      "Ensured GDPR/CCPA compliance by architecting secure data flows and identifying PII vulnerabilities across services.",
      "Debugged production issues across 1M+ lines of code using GCP Logs Explorer and Grafana; partnered with product, QA and DevOps on roadmap priorities.",
    ],
  },
];

export const skills: { category: string; tone: Tone; items: string[] }[] = [
  { category: "Languages", tone: "sunset", items: ["Go", "Java", "TypeScript", "JavaScript", "Python", "C++"] },
  { category: "Frameworks", tone: "violet", items: ["Node.js", "React", "LWC", "Office Add-ins", "Blockchain"] },
  { category: "Cloud & DevOps", tone: "ocean", items: ["Kubernetes", "Docker", "Helm", "GCP", "AWS", "GitHub Actions"] },
  { category: "Databases", tone: "forest", items: ["Redis", "MySQL", "MongoDB", "BigQuery", "DynamoDB"] },
  { category: "Observability & Tools", tone: "citrus", items: ["Prometheus", "Grafana", "Looker", "Git", "Jira", "Figma"] },
  { category: "AI & Agents", tone: "violet", items: ["Agentic AI", "MCP", "LLM Tooling", "NLP", "Dialogflow"] },
  { category: "Concepts", tone: "sunset", items: ["System Design", "Release Management", "OAuth 2.0", "OIDC", "MQTT", "Agile"] },
];

export type Project = {
  title: string;
  tech: string[];
  description: string;
  tone: Tone;
  link?: { label: string; href: string };
  badge?: string;
};

export const projects: Project[] = [
  {
    title: "NGSCO Diagnostic Tool",
    tech: ["Go", "CLI", "Docker"],
    description: "CLI/GUI tool to diagnose container-based environments — reduced triage time by 80%.",
    tone: "forest",
    badge: "Top 10 · NCR Global Hackathon",
    link: { label: "GitHub", href: "https://github.com/abhishek-tiwari-016/diagnostic-tool" },
  },
  {
    title: "AI Ops Assistant",
    tech: ["Dialogflow", "GCP", "Prometheus"],
    description: "Virtual assistant for querying production logs and metrics via Cloud Functions — used by 10+ teams.",
    tone: "sunset",
    link: { label: "GitHub", href: "https://github.com/abhishek-tiwari-016/ai-assistant" },
  },
  {
    title: "Hadoop Cluster (Big Data)",
    tech: ["Hadoop", "Spark", "Hive", "ZooKeeper"],
    description: "Set up an 8-node Hadoop ecosystem and analyzed high-cardinality data from UIDAI, aviation and financial datasets.",
    tone: "ocean",
    link: { label: "Write-up", href: "https://qr.ae/pYALJn" },
  },
  {
    title: "Blockchain Ledger",
    tech: ["Go", "Proof-of-Work"],
    description: "A mini blockchain implementation focused on ledger and transaction integrity through hashing.",
    tone: "violet",
    link: { label: "GitHub", href: "https://github.com/abhishek-tiwari-016/Blockchain" },
  },
  {
    title: "COVID-19 Drug Prediction",
    tech: ["Python", "Deep Learning"],
    description: "Applied the MT-DTI model on KIBA, Davis and PubChem datasets to identify potential therapeutic drugs.",
    tone: "citrus",
  },
  {
    title: "This Portfolio",
    tech: ["React", "TypeScript", "Tailwind", "Vite"],
    description: "The site you're on — animated, themeable and fully data-driven.",
    tone: "forest",
    link: { label: "GitHub", href: "https://github.com/abhishek-tiwari-016/Portfolio" },
  },
];

export const awards: { title: string; detail: string }[] = [
  { title: "Patent Pending — CRM ↔ Word Sync", detail: "Algorithm for smart policy-content synchronization (Salesforce)" },
  { title: "Winner — Hyderabad Innovation Challenge", detail: "Hosted by NCR" },
  { title: "Top 10 — NCR Global Hackathon", detail: "NGSCO Diagnostic Tool" },
  { title: "Customer Demo Recognition", detail: "Demo covering 95% of the customer's feature wish list" },
  { title: "Security & Compliance Recognition", detail: "GDPR/CCPA compliance work to high security standards" },
  { title: "HackerRank Certified", detail: "Problem Solving and SQL" },
];

export const publications = [
  {
    title: "Multimodal Data Fusion Framework for Fake News Detection",
    venue: "IEEE INDICON 2022",
    href: "https://doi.org/10.1109/INDICON56171.2022.10039737",
    summary:
      "A data fusion approach combining textual and visual modalities for fake news detection, leveraging ensemble learning and NLP pipelines.",
  },
];

export const education = [
  { degree: "M.Tech in Computer Science", institution: "NIT Calicut", period: "2020 – 2022", score: "GPA 8.6 / 10" },
  { degree: "B.Tech in Computer Science", institution: "BTKIT, Uttarakhand", period: "2015 – 2019", score: "70.48%" },
];

const allNavItems = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Research", id: "publications" },
  { label: "Education", id: "education" },
  { label: "Testimonials", id: "recommendations" },
  { label: "Contact", id: "contact" },
];

export type Recommendation = {
  name: string;
  role: string;
  /** How you worked together, as LinkedIn shows it, e.g. "Managed Abhishek directly" */
  relationship: string;
  date: string;
  text: string;
  /** Optional link to their LinkedIn profile */
  profileUrl?: string;
  /** Sample cards only render in `npm run dev`, never in the production build. */
  sample?: boolean;
};

/**
 * Paste your LinkedIn recommendations here (LinkedIn → Profile → Recommendations → Received).
 * Add entries to `realRecommendations` below. With none, the section and its nav link
 * are hidden on the live site.
 */
const realRecommendations: Recommendation[] = [
  {
    name: "Srikanth Nanduri",
    role: "Senior Engineering Manager · Platform Engineering Leader",
    relationship: "Managed Abhishek directly",
    date: "May 2025",
    text: `I worked with Abhishek Tiwari for the little over three years as a manger to him, and it was great to see his journey from a campus hire to a confident, reliable engineer. Right from the start, he showed strong technical skills and a solid sense of ownership. Whether the work was straightforward or deeply complex, he always followed through and got it done.

He's made important contributions to several key features of product, where we were building next generation self checkout, working with technologies like Golang, TypeScript, Redis, analytics, asynchronous communication using MQTT, Docker, Kubernetes and Helm. He even took the initiative to learn React when the team needed support on the frontend. He's the kind of person who picks things up quickly and just gets on with it. Whether it was a new tech stack or a tricky problem, he figures it out and applies it without much hand holding.

What I appreciated is how dependable he is when it comes to helping others. He was always there when a teammate needs a hand, and he never hesitated to work across teams to move things forward. He was approachable, easy to work with, and someone people naturally turn to for support.

Over time, he has grown into a solid engineer who can handle tough debugging and troubleshoot performance or scalability issues with a clear, thoughtful approach. He has been a strong contributor and a real asset to the team. He brings traits of solid matured engineer. He is a valuable asset to any team and has the potential to make a strong impact wherever he goes.`,
  },
  {
    name: "Brian D'Ostilio",
    role: "Software Engineer at NCR Corporation",
    relationship: "Senior to Abhishek, didn't manage directly",
    date: "June 2025",
    text: "Abhishek is a dedicated and hard-working engineer who has leveraged his knowledge of Go and data science to unlock operational insights for NCR Voyix's edge-to-cloud monitoring pipeline. He has mastered Redis and distributed systems to contribute to our team's success",
  },
  {
    name: "Sunil Sabherwal",
    role: "PS Manager at NCR Corporation",
    relationship: "Senior to Abhishek, didn't manage directly",
    date: "June 2025",
    text: "I've worked with Abhishek for sometime. He is dedicated and results driven professional. He has been involved in large and challenging project. His expertise and willingness to step up to the challenge is really commendable. He is very thorough professional with deep understanding of technology, business and retail industry. The best part I like about Abhishek, he has been very helpful to the team to ensure the teams success.",
  },
  {
    name: "Ruthika Belide",
    role: "Senior Product Owner, Senior Business Analyst · Retail, Point of Sale, Loyalty",
    relationship: "Worked with Abhishek on different teams",
    date: "June 2025",
    text: `I had the opportunity to work with Abhishek and found him to be highly skilled and dependable. He has a strong ability to troubleshoot complex issues efficiently and is always willing to lend a helping hand. He is well-versed with systems he works with and consistently contributes valuable insights and solutions. Abhishek is approachable, easy to work with, and brings a positive attitude to the team.
His expertise and collaborative nature make him a great asset to any team.`,
  },
];

// Samples preview the layout during `npm run dev` only, and only until real entries exist.
// The DEV check is statically replaced, so sample text is stripped from production builds.
export const recommendations: Recommendation[] =
  import.meta.env.DEV && realRecommendations.length === 0 ? sampleRecommendations : realRecommendations;

/** Hide nav links for sections that have nothing to show. */
export const navItems = allNavItems.filter((n) => n.id !== "recommendations" || recommendations.length > 0);
