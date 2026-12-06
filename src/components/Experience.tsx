import { GraduationCap, MapPin } from "lucide-react";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

interface Job {
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  points: string[];
}

const jobs: Job[] = [
  {
    role: "Full Stack Engineer",
    company: "Growth Loops Technology",
    period: "Sep 2025 – Nov 2026",
    location: "Kolkata, India",
    type: "Full-time",
    points: [
      "Owned the end-to-end backend ecosystem — architecture, system design, database modelling, API development, integrations, real-time communication and production delivery using Node.js, NestJS, TypeScript, Prisma and PostgreSQL.",
      "Architected and developed 100+ REST APIs across 30+ feature modules for a multi-role industrial service-management platform used by 100–500 technicians and operators (Servana Live).",
      "Built a Python-based AI document-ingestion and course-generation pipeline using FastAPI, LangChain, OpenAI and AWS Textract; processed 500+ equipment manuals with PDF, table and image extraction.",
      "Implemented Retrieval-Augmented Generation (RAG) using document embeddings and Pinecone vector search for equipment knowledge retrieval and technician learning-content generation.",
      "Developed AI-assisted technician matchmaking and conversational AI — external AI services with WebSockets, conversation memory, response streaming and token-usage tracking.",
      "Built real-time infrastructure using NestJS, Socket.IO and WebSockets for AI chat streaming and Flutter-based technician location tracking.",
      "Delivered learning-management and certification modules: course catalogs, enrollment, examinations, certificate generation and analytics dashboards.",
      "Integrated Stripe, Stripe Connect and Apple In-App Purchases (60+ transactions); multi-provider JWT auth with Google, LinkedIn and Sign in with Apple.",
      "Designed PostgreSQL schemas using Prisma ORM and integrated AWS S3, ECS, Redis, SendGrid, Twilio and HeyGen; reduced measured database query latency from 800 ms to 120 ms through caching and query optimization.",
      "Contributed to a parallel Java Spring Boot initiative: backend services with JPA, Hibernate and MySQL, React components and Kafka event streaming; added JUnit and Mockito tests.",
    ],
  },
  {
    role: "Freelance Full Stack Developer",
    company: "Independent / Local Clients",
    period: "Apr 2024 – Sep 2025",
    location: "Kolkata, India",
    type: "Freelance",
    points: [
      "Owned backend delivery for paid local-client projects — requirements, technology selection, architecture, API development, database design, integrations, debugging and deployment using Node.js and Python.",
      "Designed REST APIs and implemented application business logic, authentication, database operations and third-party integrations for client-specific web applications.",
      "Built React.js frontend-to-backend integrations using JavaScript and TypeScript to support end-to-end application workflows.",
      "Managed the full SDLC independently — requirement gathering, system design, implementation, testing, issue resolution and delivery.",
    ],
  },
  {
    role: "Junior Software Engineer (Full Stack)",
    company: "Cognizant Technology Solutions",
    period: "Dec 2021 – Apr 2024",
    location: "Kolkata, India",
    type: "Full-time",
    points: [
      "Developed and maintained 30+ production REST APIs using Java, Spring Boot and JPA for enterprise applications.",
      "Built responsive frontend components using React.js, TypeScript and Material UI; improved rendering time by 15% via memoisation and lazy loading.",
      "Designed MySQL schemas and data migrations across enterprise-scale tables; optimized slow database queries from 1 second to 0.2 seconds.",
      "Handled AWS EC2 deployments and CI/CD pipeline setup across four environments, including staging and production.",
      "Collaborated in cross-functional Agile teams; participated in code reviews and resolved production-critical issues.",
    ],
  },
];

interface Education {
  title: string;
  org: string;
  period: string;
  detail?: string;
}

const education: Education[] = [
  {
    title: "B.E. Computer Science & Engineering",
    org: "University Institute of Technology, Burdwan",
    period: "2017 – 2021",
  },
  {
    title: "Full Stack Java + Spring Boot Program",
    org: "AccioJob",
    period: "2024 – 2025",
    detail:
      "Intensive program covering Java, Spring Boot, JPA, Microservices Architecture, System Design, DSA and Full Stack Development.",
  },
];

const typeColors: Record<string, string> = {
  "Full-time": "bg-brand-950/40 dark:bg-brand-50/40 text-brand-400 dark:text-brand-600 border-brand-900/40 dark:border-brand-200/40",
  Freelance: "bg-accent-900/30 dark:bg-accent-100/40 text-accent-400 dark:text-accent-600 border-accent-800/40 dark:border-accent-200/40",
};

export default function Experience() {
  const { ref, visible } = useRevealOnScroll();

  return (
    <section
      id="experience"
      ref={ref}
      className={`pt-16 pb-14 px-4 sm:px-6 lg:px-8 bg-slate-950 dark:bg-white reveal ${
        visible ? "visible" : ""
      } scroll-mt-24`}
    >
      <div className="max-w-5xl mx-auto">
        <div className="section-head reveal visible mb-12">
          <h2 style={{ scrollMarginTop: 64 }}>Experience</h2>
          <p>
            Production backend engineering at scale — from enterprise Java
            systems to AI-powered platforms and freelance delivery.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div
            className="absolute left-[3.5rem] top-0 bottom-0 w-0.5 bg-slate-800/40 dark:bg-slate-200"
            aria-hidden="true"
          />

          {jobs.map((job, index) => (
            <div
              key={job.role}
              className="relative mb-14 pl-[4.5rem] reveal visible"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Timeline node */}
              <div className="absolute left-[-0.75rem] top-3 w-4 h-4 rounded-full bg-slate-950 dark:bg-white border-2 border-brand-400 shadow-sm" />

              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-shrink-0 w-20 md:w-auto">
                  <span className={`inline-block mb-2 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${typeColors[job.type]}`}>
                    {job.type}
                  </span>
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <MapPin size={14} className="shrink-0" />
                    <span>{job.location}</span>
                  </div>
                </div>
                <div className="flex-1 bg-slate-900/60 dark:bg-white/60 rounded-2xl border border-slate-800/50 dark:border-slate-200 p-6 shadow-soft hover:shadow-xl transition-shadow">
                  <div className="flex flex-wrap items-start gap-2 mb-2">
                    <h3 className="font-display font-bold text-lg text-white dark:text-slate-900">
                      {job.role}
                    </h3>
                    <span className="text-xs font-medium bg-slate-800 dark:bg-slate-100 text-slate-400 dark:text-slate-600 px-2.5 py-0.5 rounded">
                      {job.period}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-brand-400 dark:text-brand-600 mb-3">
                    {job.company}
                  </h4>
                  <ul className="space-y-3 text-slate-400 dark:text-slate-600 leading-relaxed">
                    {job.points.map((point, pIndex) => (
                      <li
                        key={pIndex}
                        className="flex gap-2"
                      >
                        <span className="text-brand-400 dark:text-brand-600 mt-1 shrink-0">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Education & Training */}
        <div className="mt-12 border-t border-slate-800/40 dark:border-slate-200 pt-10">
          <div className="section-head reveal visible mb-8">
            <h3 className="text-2xl font-display font-bold text-white dark:text-slate-900" style={{ scrollMarginTop: 64 }}>Education &amp; Training</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6 reveal visible">
            {education.map((item, index) => (
              <div
                key={item.title}
                className="card p-6"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-3">
                  <GraduationCap
                    className="text-brand-400 dark:text-brand-600 shrink-0 mt-1"
                    size={22}
                  />
                  <div>
                    <h4 className="font-semibold text-white dark:text-slate-900">
                      {item.title}
                    </h4>
                    <p className="text-brand-400 dark:text-brand-600 text-sm font-medium mb-1">
                      {item.org}
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-600 mb-3">
                      {item.period}
                    </p>
                    {item.detail && (
                      <p className="text-sm text-slate-400 dark:text-slate-600 leading-relaxed">
                        {item.detail}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
