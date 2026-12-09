import { Quote } from "lucide-react";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Md Nasir Khan delivered production-grade backend systems on time — from REST API design to real-time WebSocket infrastructure. A strong Full Stack Engineer I'd hire again.",
    author: "[TO REPLACE WITH REAL TESTIMONIALS]",
    role: "Engineering Manager",
    company: "[Company Name]",
  },
  {
    quote:
      "Exceptional at AI/GenAI integration — built our RAG document-ingestion pipeline and technician matchmaking features with clean, well-tested code.",
    author: "[TO REPLACE WITH REAL TESTIMONIALS]",
    role: "CTO / Tech Lead",
    company: "[Company Name]",
  },
  {
    quote:
      "Strong ownership of the full SDLC: requirements, architecture, delivery, and production support. Reliable and deadline-driven across Java and Node.js stacks.",
    author: "[TO REPLACE WITH REAL TESTIMONIALS]",
    role: "Product Owner",
    company: "[Company Name]",
  },
];

export default function Testimonials() {
  const { ref, visible } = useRevealOnScroll();

  return (
    <section
      id="testimonials"
      ref={ref}
      className={`pt-16 pb-14 px-4 sm:px-6 lg:px-8 bg-slate-950 dark:bg-slate-50 reveal ${
        visible ? "visible" : ""
      } scroll-mt-24`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="section-head reveal visible mb-12 text-center">
          <h2 style={{ scrollMarginTop: 64 }}>What people say</h2>
          <p className="text-slate-400 dark:text-slate-600 mx-auto max-w-2xl">
            Feedback from colleagues, clients, and collaborators.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 reveal visible">
          {testimonials.map((t, index) => (
            <div
              key={t.author}
              className="card p-6 group hover:border-brand-400 dark:hover:border-brand-200/60 transition-colors"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-10 h-10 rounded-xl bg-brand-950/60 dark:bg-brand-50/40 flex items-center justify-center mb-4">
                <Quote
                  className="text-brand-400 dark:text-brand-600"
                  size={20}
                />
              </div>
              <p className="text-slate-300 dark:text-slate-200 leading-relaxed mb-4 italic">
                “{t.quote}”
              </p>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-800 dark:bg-slate-100 flex items-center justify-center text-xs font-semibold text-white dark:text-slate-950">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-white dark:text-slate-900">
                    {t.author}
                  </h4>
                  <p className="text-sm text-slate-400 dark:text-slate-600">
                    {t.role}
                  </p>
                  <p className="text-xs text-brand-400 dark:text-brand-600 font-medium">
                    {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
