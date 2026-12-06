import { Code, Brain, Cloud, Server, Wrench, Zap } from "lucide-react";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

interface SkillGroup {
  title: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
  skills: { name: string; level: number }[];
}

// Emoji icons for technologies (safe, no external dependencies)
const techEmoji: Record<string, string> = {
  Java: "☕",
  "Spring Boot": "🟢",
  "REST APIs": "🔌",
  Microservices: "🔗",
  React: "⚛️",
  MySQL: "🐬",
  NestJS: "🟢",
  TypeScript: "📘",
  "Next.js": "▲",
  "Prisma ORM": "📦",
  PostgreSQL: "🐘",
  "WebSockets / Socket.IO": "🔌",
  LangChain: "🦜",
  RAG: "🧠",
  "Pinecone / pgvector": "📍",
  "OpenAI API": "🤖",
  "Spring AI": "🌱",
  "Prompt Engineering": "✨",
  AWS: "☁️",
  "AWS EC2": "☁️",
  "AWS S3": "☁️",
  "AWS ECS": "☁️",
  "AWS Textract": "☁️",
  Docker: "🐳",
  "GitHub Actions": "🐙",
  "GitLab CI/CD": "🦊",
  Kafka: "📨",
  "JUnit / Mockito": "☕",
  Jest: "🃏",
  "Stripe & Stripe Connect": "💳",
  "Apple In-App Purchases": "🍎",
  "Twilio / SendGrid": "📧",
};

const skillGroups: SkillGroup[] = [
  {
    title: "Primary Stack",
    icon: Code,
    color: "brand",
    skills: [
      { name: "Java", level: 90 },
      { name: "Spring Boot", level: 85 },
      { name: "REST APIs", level: 90 },
      { name: "Microservices", level: 80 },
      { name: "React", level: 85 },
      { name: "MySQL", level: 80 },
    ],
  },
  {
    title: "Current Stack",
    icon: Server,
    color: "brand",
    skills: [
      { name: "NestJS", level: 85 },
      { name: "TypeScript", level: 85 },
      { name: "Next.js", level: 75 },
      { name: "Prisma ORM", level: 80 },
      { name: "PostgreSQL", level: 80 },
      { name: "WebSockets / Socket.IO", level: 75 },
    ],
  },
  {
    title: "AI & GenAI",
    icon: Brain,
    color: "accent",
    skills: [
      { name: "LangChain", level: 80 },
      { name: "RAG", level: 75 },
      { name: "Pinecone / pgvector", level: 70 },
      { name: "OpenAI API", level: 75 },
      { name: "Spring AI", level: 65 },
      { name: "Prompt Engineering", level: 70 },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    color: "brand",
    skills: [
      { name: "AWS EC2", level: 75 },
      { name: "AWS S3", level: 80 },
      { name: "AWS ECS", level: 60 },
      { name: "Docker", level: 65 },
      { name: "GitHub Actions", level: 70 },
      { name: "GitLab CI/CD", level: 60 },
      { name: "Kafka", level: 55 },
    ],
  },
  {
    title: "Testing & Integrations",
    icon: Zap,
    color: "accent",
    skills: [
      { name: "JUnit / Mockito", level: 75 },
      { name: "Jest", level: 70 },
      { name: "Stripe & Stripe Connect", level: 70 },
      { name: "Apple In-App Purchases", level: 60 },
      { name: "Twilio / SendGrid", level: 65 },
      { name: "AWS Textract", level: 55 },
    ],
  },
];

const colorMap: Record<string, string> = {
  brand: "bg-brand-950/40 dark:bg-brand-50/40 text-brand-400 dark:text-brand-600 border-brand-900/40 dark:border-brand-200/40",
  accent: "bg-accent-900/30 dark:bg-accent-100/40 text-accent-400 dark:text-accent-600 border-accent-800/40 dark:border-accent-200/40",
};

export default function Skills() {
  const { ref, visible } = useRevealOnScroll();

  return (
    <section
      id="skills"
      ref={ref}
      className={`pt-16 pb-14 px-4 sm:px-6 lg:px-8 bg-slate-950 dark:bg-slate-50 reveal ${
        visible ? "visible" : ""
      } scroll-mt-24`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="section-head reveal visible mb-10">
          <h2 style={{ scrollMarginTop: 64 }}>Technical Skills</h2>
          <p>
            Backend architecture, API design, database modelling, real-time
            systems, cloud integrations, and AI/GenAI workflows.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, gIndex) => (
            <div
              key={group.title}
              className="card p-6 group"
              style={{ animationDelay: `${gIndex * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    group.color === "accent"
                      ? "bg-emerald-900/30 dark:bg-emerald-100 text-emerald-400 dark:text-emerald-500"
                      : "bg-brand-950/30 dark:bg-brand-50/40 text-brand-400 dark:text-brand-600"
                  }`}
                >
                  <group.icon size={22} />
                </div>
                <h3 className="font-display font-semibold text-white dark:text-slate-900">
                  {group.title}
                </h3>
              </div>
              <div className="space-y-3">
                {group.skills.map((skill, sIndex) => (
                  <div
                    key={skill.name}
                    className="flex flex-col gap-1.5"
                    style={{ animationDelay: `${sIndex * 0.05}s` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg opacity-80 select-none">
                          {techEmoji[skill.name] ?? "🔧"}
                        </span>
                        <span className="text-sm text-slate-400 dark:text-slate-600">
                          {skill.name}
                        </span>
                      </div>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        colorMap[group.color]
                      }`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 dark:bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${
                          group.color === "accent"
                            ? "bg-emerald-500"
                            : "bg-brand-500"
                        } transition-all duration-700`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
