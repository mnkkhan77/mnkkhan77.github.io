import { Briefcase, Download, MessageCircle, Zap } from "lucide-react";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

const stats = [
  { value: "3.5+ yrs", label: "Experience" },
  { value: "100+", label: "REST APIs Built" },
  { value: "500+", label: "AI Docs Processed" },
];

const ProfileImage = () => (
  <div className="relative z-10 inline-block animate-float">
    <div className="absolute inset-0 -z-10 rounded-full bg-gradient-brand opacity-20 blur-[80px] animate-pulse-slow" />
    <img
      src="https://avatars.githubusercontent.com/u/37503821?v=4"
      alt="Md Nasir Khan"
      className="w-24 h-24 md:w-32 md:h-32 lg:w-56 lg:h-64 rounded-full object-cover border-4 border-white/20 dark:border-slate-700 shadow-xl ring-2 ring-brand-400 dark:ring-brand-200/40 z-10"
      loading="eager"
      decoding="async"
    />
  </div>
);

export default function Hero() {
  const { ref, visible } = useRevealOnScroll({ threshold: 0.1 });

  return (
    <section className="relative pt-16 pb-4 px-4 sm:px-6 lg:px-8 flex flex-col justify-start overflow-visible scroll-mt-24">
      <div className="max-w-6xl mx-auto w-full">
        {/* Animated background glow */}
        <div
          className={`absolute inset-0 -z-10 rounded-full blur-[120px] opacity-30 ${
            visible ? "animate-gradient-x" : ""
          } bg-gradient-brand bg-gradient-200`}
          aria-hidden="true"
        />

        <div ref={ref} className="relative reveal visible z-10">
          {/* Hero content row: text left, image right on desktop */}
          <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-10 lg:text-left mb-4">
            {/* Left: Text content */}
            <div className="flex-1 flex flex-col items-start lg:mb-0 mb-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-900/40 dark:border-brand-200/40 bg-brand-950/60 dark:bg-brand-50/40 text-brand-300 dark:text-brand-600 text-xs font-semibold uppercase tracking-wider mb-3">
                <Zap size={12} className="opacity-70" />
                <span>3.5 yrs Full-Time</span>
                <span className="w-px h-3 bg-brand-500 dark:bg-brand-400 /50" aria-hidden="true" />
                <span>1.5 yrs Freelance</span>
              </div>
              <h1 className="text-2xl md:text-3xl lg:text-6xl font-display font-bold tracking-tight mb-2">
                Hi, I'm{" "}
                <span className="relative">
                  Md Nasir Khan
                  <span className="absolute -inset-0.5 bg-gradient-brand blur opacity-30 -z-10 rounded-lg" />
                </span>
              </h1>
              <p className="text-sm md:text-base text-slate-400 dark:text-slate-600 mb-3 max-w-md font-medium leading-relaxed">
                Full Stack &amp; AI Application Developer with 3.5+ years building
                production backend systems, AI-powered workflows, and scalable web
                applications.
              </p>

              {/* Profile image — prominent below subtitle on mobile */}
              <div className="lg:hidden mb-3 mx-auto">
                <ProfileImage />
              </div>

              <div className="flex flex-wrap gap-1.5 mb-3">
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
                    className="badge text-[10px] animate-[fade-in_0.6s_ease-out_forwards]"
                    style={{ animationDelay: `${i * 0.08}s` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                <a
                  href="#contact"
                  className="btn-primary px-4 py-2 text-sm"
                >
                  <MessageCircle size={16} />
                  <span>Get In Touch</span>
                </a>
                <a
                  href="#projects"
                  className="btn-outline px-4 py-2 text-sm"
                >
                  <Briefcase size={16} />
                  <span>View Projects</span>
                </a>
                <a
                  href="/Resume_Nasir_Khan_v2.pdf"
                  download="Md_Nasir_Khan_Resume.pdf"
                  className="btn-outline px-4 py-2 text-sm"
                >
                  <Download size={16} />
                  <span>Download Résumé</span>
                </a>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 backdrop-blur-sm shadow-sm">
                      <div className="text-lg md:text-xl font-display font-bold text-white">
                        {stat.value}
                      </div>
                    </div>
                    <div className="text-[9px] md:text-xs font-medium text-slate-300 dark:text-slate-400 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Profile image on desktop */}
            <div className="hidden lg:flex items-center justify-center max-w-[240px]">
              <ProfileImage />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
