import { Zap, Code, Brain, Globe, Layers } from "lucide-react";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

const strengthItems = [
  {
    icon: Code,
    label: "REST API Design & Microservices",
    desc: "100+ production REST APIs across 30+ feature modules.",
  },
  {
    icon: Brain,
    label: "AI & GenAI Integration",
    desc: "LangChain, RAG, Pinecone, pgvector, Spring AI, OpenAI, AWS Textract.",
  },
  {
    icon: Layers,
    label: "Database Modelling & Optimisation",
    desc: "PostgreSQL, MySQL, MongoDB, Redis; query latency cut 800 ms → 120 ms.",
  },
  {
    icon: Globe,
    label: "Real-time Systems & Cloud",
    desc: "WebSockets, Socket.IO, AWS EC2/S3/ECS, Docker, CI/CD pipelines.",
  },
];

const workingItems = [
  { title: "Primary Stack", icon: Code, items: ["Java", "Spring Boot", "React", "MySQL"] },
  { title: "Current Stack", icon: Code, items: ["NestJS", "TypeScript", "Next.js", "Prisma ORM", "PostgreSQL"] },
  { title: "AI & GenAI", icon: Brain, items: ["LangChain", "RAG", "Pinecone", "pgvector", "Spring AI", "OpenAI"] },
  { title: "Cloud & DevOps", icon: Globe, items: ["AWS EC2", "AWS S3", "AWS ECS", "Docker", "GitHub Actions", "Kafka"] },
];

export default function About() {
  const aboutRef = { ref: null as React.RefObject<HTMLDivElement>, visible: true };
  const { ref: strengthsRef, visible: strengthsVisible } = useRevealOnScroll();
  const { ref: workingRef, visible: workingVisible } = useRevealOnScroll();

  return (
    <section
      id="about"
      className="pt-16 pb-14 px-4 sm:px-6 lg:px-8 bg-slate-950 dark:bg-slate-50 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <div className="section-head reveal">
          <h2 style={{ scrollMarginTop: 64 }}>About Me</h2>
          <p>
            I design backend architecture, build REST APIs, model databases, and
            ship AI-integrated production services — with a strong focus on the
            Java &amp; Spring Boot ecosystem and modern AI/GenAI workflows.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <h3 className="text-2xl font-display font-semibold mb-6 flex items-center gap-2">
              <Zap size={24} className="text-brand-400 dark:text-brand-600" />
              My Journey
            </h3>
            <p className="text-slate-400 dark:text-slate-600 mb-6 leading-relaxed">
              I started at <strong>Cognizant Technology Solutions</strong>,
              building enterprise-scale Java Spring Boot APIs on AWS. I then
              freelanced for local clients before joining{" "}
              <strong>Growth Loops Technology</strong> as a Full Stack
              Engineer, where I owned the backend ecosystem of a multi-role
              industrial service-management platform used by 100–500
              technicians.
            </p>
            <p className="text-slate-400 dark:text-slate-600 mb-6 leading-relaxed">
              Today I deliver AI-integrated backend systems using NestJS,
              TypeScript, and Prisma — from real-time WebSocket chat and
              technician location tracking to Stripe payments and document
              ingestion pipelines processing 500+ equipment manuals with RAG
              and Pinecone vector search.
            </p>
            <p className="text-slate-400 dark:text-slate-600 leading-relaxed">
              I'm strongest in REST API design, database modelling, and system
              architecture — and I'm actively targeting Java / Spring Boot and
              full-stack engineering roles where I can build robust, scalable
              backends.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 reveal" ref={strengthsRef}>
            {strengthItems.map((item, i) => (
              <div
                key={item.label}
                className="card p-6 group hover:border-brand-400 dark:hover:border-brand-200/60"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-10 h-10 rounded-xl bg-brand-950/60 dark:bg-brand-50/40 flex items-center justify-center mb-4 group-hover:bg-brand-400 dark:group-hover:bg-brand-600 transition-colors">
                  <item.icon
                    className="text-brand-400 dark:text-brand-600 group-hover:text-slate-950"
                    size={20}
                  />
                </div>
                <h4 className="font-semibold mb-2">{item.label}</h4>
                <p className="text-sm text-slate-400 dark:text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-display font-semibold mb-6">
            Working With
          </h3>
          <div
            ref={workingRef}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 reveal"
          >
            {workingItems.map((group, gi) => (
              <div
                key={group.title}
                className="card p-6"
                style={{ animationDelay: `${gi * 0.08}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-accent-900/30 dark:bg-accent-100 flex items-center justify-center">
                    <group.icon
                      className="text-accent-400 dark:text-accent-500"
                      size={18}
                    />
                  </div>
                  <h4 className="font-semibold">{group.title}</h4>
                </div>
                <div className="space-y-2">
                  {group.items.map((item, ii) => (
                    <span
                      key={item}
                      className="block text-sm text-slate-400 dark:text-slate-600 px-3 py-1.5 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
                    >
                      • {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
