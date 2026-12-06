import { ExternalLink, Github, Play, Code2 } from "lucide-react";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  github: string;
  demo?: string;
  gradient: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: "Whiteboard Wingman",
    description:
      "Adaptive AI mock-interview platform that evaluates candidate answers, dynamically adjusts question difficulty, and generates performance reports. Built with RAG (pgvector) for context-aware question generation and evaluation; 106 unit and integration tests.",
    technologies: ["Java 17", "Spring Boot", "Spring AI", "React", "TypeScript", "PostgreSQL", "pgvector"],
    github: "https://github.com/mnkkhan77/whiteboard-wingman",
    gradient: "from-indigo-500 to-violet-600",
    featured: true,
  },
  {
    title: "Code Tracker",
    description:
      "Full-stack coding-activity tracker with a Java Spring Boot backend and React/TypeScript frontend, using PostgreSQL, Redis and AWS S3. Separate backend and frontend services, live deployed. (2024–2025, 51+ commits)",
    technologies: ["Java", "Spring Boot", "JPA", "PostgreSQL", "Redis", "AWS S3", "React", "TypeScript"],
    github: "https://github.com/mnkkhan77/code-tracker",
    demo: "https://code-tracker-rho.vercel.app",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "FitForge",
    description:
      "Offline-first fitness and nutrition application with 110+ exercises, adaptive workout plans, Indian-food macro tracking, and an optional AI coach (Groq AI). Built with Flutter and secure local storage.",
    technologies: ["Flutter", "Dart", "Provider", "Groq AI", "Secure Local Storage"],
    github: "https://github.com/mnkkhan77/fitforge",
    gradient: "from-emerald-400 to-teal-600",
  },
  {
    title: "Job Portal",
    description:
      "Production-grade job portal with User, Recruiter, and Admin roles — JWT auth, role-based access control, recruiter workflows, and admin dashboards. (2024)",
    technologies: ["React", "Spring Boot", "MySQL", "JWT", "MUI"],
    github: "https://github.com/mnkkhan77/job-portal",
    demo: "https://epic-job-portal.vercel.app",
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    title: "Hotel Management System",
    description:
      "Full-stack hotel management system with booking, guest management, service requests, and billing modules, deployed on AWS EC2. (2024)",
    technologies: ["Java", "Spring Boot", "React", "MySQL", "AWS EC2"],
    github: "https://github.com/mnkkhan77/hotel-management-system-book_my_space",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "Movie App",
    description:
      "React app integrating the TMDb REST API with search, pagination, and dynamic routing. (2023)",
    technologies: ["ReactJS", "MUI", "TMDb REST API"],
    github: "https://github.com/mnkkhan77/epic-cinema",
    demo: "https://epic-cinema.vercel.app/",
    gradient: "from-rose-500 to-orange-500",
  },
];

export default function Projects() {
  const { ref, visible } = useRevealOnScroll();

  return (
    <section
      id="projects"
      ref={ref}
      className={`pt-16 pb-14 px-4 sm:px-6 lg:px-8 bg-slate-950 dark:bg-white reveal ${
        visible ? "visible" : ""
      } scroll-mt-24`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 section-head reveal visible mb-10">
          <div>
            <h2 style={{ scrollMarginTop: 64 }}>Featured Projects</h2>
            <p className="text-slate-400 dark:text-slate-600">
              Full-stack applications spanning AI, marketplaces, and enterprise tools.
            </p>
          </div>
          <a
            href="https://github.com/mnkkhan77?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <Code2 size={16} />
            <span>All Repositories</span>
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="card flex flex-col group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {project.featured && (
                <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-400 text-slate-950 text-[10px] font-bold uppercase tracking-wider shadow-glow">
                  <ZapIcon className="w-3 h-3" />
                  <span>Featured</span>
                </div>
              )}
              <div
                className={`relative h-40 rounded-t-2xl overflow-hidden ${project.gradient} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative z-10 text-white text-xl font-bold drop-shadow text-center px-4">
                  {project.title}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start gap-2 mb-3">
                  <h3 className="font-display font-bold text-lg text-white dark:text-slate-900 group-hover:text-brand-300 dark:group-hover:text-brand-500 transition-colors">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className="ml-auto text-xs font-semibold bg-brand-950/60 dark:bg-brand-50/40 text-brand-300 dark:text-brand-600 px-2 py-0.5 rounded">
                      AI-Powered
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-400 dark:text-slate-600 mb-5 leading-relaxed flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={tech}
                      className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-800 dark:bg-slate-100 text-slate-400 dark:text-slate-600 border border-slate-700/50 dark:border-slate-200/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 mt-auto pt-4 border-t border-slate-800/40 dark:border-slate-200">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 dark:bg-slate-100 text-slate-400 dark:text-slate-600 text-sm font-medium hover:bg-brand-400 hover:text-slate-950 transition-colors"
                  >
                    <Github size={16} />
                    <span>Code</span>
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-400 text-slate-950 text-sm font-medium hover:bg-brand-300 transition-colors shadow-glow"
                    >
                      <Play size={16} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Small inline icon for the featured badge (keeps bundle simple)
function ZapIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="13 2 3 14 12 14 11 22" />
      <polyline points="17 22 21 10 12 10 13 2" />
    </svg>
  );
}
