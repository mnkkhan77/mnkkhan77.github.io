import { Briefcase, Download, MessageCircle, Zap } from "lucide-react";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

const stats = [
  { value: "3.5+ yrs", label: "Experience" },
  { value: "100+", label: "REST APIs Built" },
  { value: "500+", label: "AI Docs Processed" },
];

export default function Hero() {
  const { ref, visible } = useRevealOnScroll({ threshold: 0.1 });

  return (
    <section
      className="relative min-h-[85vh] pt-10 pb-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center overflow-hidden scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* Animated background glow */}
        <div
          className={`absolute inset-0 -z-10 rounded-full blur-[120px] opacity-30 ${
            visible ? "animate-gradient-x" : ""
          } bg-gradient-brand bg-gradient-200`}
          aria-hidden="true"
        />

        <div ref={ref} className="relative reveal visible mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-900/40 dark:border-brand-200/40 bg-brand-950/60 dark:bg-brand-50/40 text-brand-300 dark:text-brand-600 text-xs font-semibold uppercase tracking-wider mb-6">
            <Zap size={12} className="opacity-70" />
            <span>3.5 yrs Full-Time</span>
            <span className="w-px h-3 bg-brand-500 dark:bg-brand-400 /50" aria-hidden="true" />
            <span>1.5 yrs Freelance</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-6 text-balance">
            Hi, I'm{" "}
            <span className="relative">
              Md Nasir Khan
              <span className="absolute -inset-0.5 bg-gradient-brand blur opacity-30 -z-10 rounded-lg" />
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 dark:text-slate-600 mb-8 max-w-2xl mx-auto font-medium">
            Full Stack &amp; AI Application Developer with 3.5+ years building
            production backend systems, AI-powered workflows, and scalable web
            applications.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {[
              "Java",
              "Spring Boot",
              "NestJS",
              "React",
              "TypeScript",
              "Python",
              "FastAPI",
              "LangChain",
              "RAG",
              "AWS",
            ].map((tech, i) => (
              <span
                key={tech}
                className="badge animate-[fade-in_0.6s_ease-out_forwards]"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-4 mb-14">
            <a
              href="#contact"
              className="btn-primary"
            >
              <MessageCircle size={18} />
              <span>Get In Touch</span>
            </a>
            <a
              href="#projects"
              className="btn-outline"
            >
              <Briefcase size={18} />
              <span>View Projects</span>
            </a>
            <a
              href="/Resume_Nasir_Khan_v2.pdf"
              download="Md_Nasir_Khan_Resume.pdf"
              className="btn-outline"
            >
              <Download size={18} />
              <span>Download Résumé</span>
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="reveal visible flex flex-col items-center gap-1.5"
              >
                <div className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 backdrop-blur-sm shadow-lg">
                  <div className="text-2xl md:text-3xl font-display font-bold text-white">
                    {stat.value}
                  </div>
                </div>
                <div className="text-xs font-medium text-slate-300 dark:text-slate-400 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Profile illustration */}
        <div className="relative z-10 inline-block animate-float mt-12">
          <div className="absolute inset-0 -z-10 rounded-full bg-gradient-brand opacity-20 blur-[80px] animate-pulse-slow" />
          <img
            src="https://github.com/mnkkhan77.png"
            alt="Md Nasir Khan"
            className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-white/20 dark:border-slate-700 shadow-xl ring-2 ring-brand-400 dark:ring-brand-200/40 z-10"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
