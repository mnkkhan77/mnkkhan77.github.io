import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

export default function Contact() {
  const { ref, visible } = useRevealOnScroll();

  return (
    <section
      id="contact"
      ref={ref}
      className={`pt-16 pb-14 px-4 sm:px-6 lg:px-8 bg-slate-950 dark:bg-slate-50 reveal ${
        visible ? "visible" : ""
      } scroll-mt-24`}
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="section-head reveal visible mb-4">
          <h2 style={{ scrollMarginTop: 64 }}>Let's Connect</h2>
          <p className="text-slate-400 dark:text-slate-600">
            I'm available immediately and targeting Java / Spring Boot and
            full-stack engineering roles in Kolkata, Bengaluru, Pune, Hyderabad,
            Noida, or remote.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal visible">
          <a
            href="mailto:mnkkhan77@gmail.com"
            aria-label="Email Md Nasir Khan"
            className="card p-6 text-center group"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-950/60 dark:bg-brand-50/40 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-400 group-hover:text-slate-950 transition-colors">
              <Mail
                className="text-brand-400 dark:text-brand-600 group-hover:text-slate-950"
                size={24}
              />
            </div>
            <h3 className="font-semibold mb-2">Email</h3>
            <p className="text-sm text-slate-400 dark:text-slate-600 break-all">
              mnkkhan77@gmail.com
            </p>
          </a>
          <a
            href="tel:+918210669402"
            aria-label="Call Md Nasir Khan"
            className="card p-6 text-center group"
          >
            <div className="w-12 h-12 rounded-2xl bg-accent-900/30 dark:bg-accent-100/40 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent-500 group-hover:text-slate-950 transition-colors">
              <Phone
                className="text-accent-400 dark:text-accent-500 group-hover:text-slate-950"
                size={24}
              />
            </div>
            <h3 className="font-semibold mb-2">Phone</h3>
            <p className="text-sm text-slate-400 dark:text-slate-600">
              +91 82106 69402
            </p>
          </a>
          <a
            href="https://github.com/mnkkhan77"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="card p-6 text-center group"
          >
            <div className="w-12 h-12 rounded-2xl bg-slate-800 dark:bg-slate-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-slate-700 dark:group-hover:bg-slate-800 group-hover:text-slate-950 transition-colors">
              <Github
                className="text-slate-400 dark:text-slate-600 group-hover:text-slate-950"
                size={24}
              />
            </div>
            <h3 className="font-semibold mb-2">GitHub</h3>
            <p className="text-sm text-slate-400 dark:text-slate-600">
              @mnkkhan77
            </p>
          </a>
          <a
            href="https://linkedin.com/in/mnkkhan77"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="card p-6 text-center group"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-950/60 dark:bg-brand-50/40 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-400 group-hover:text-slate-950 transition-colors">
              <Linkedin
                className="text-brand-400 dark:text-brand-600 group-hover:text-slate-950"
                size={24}
              />
            </div>
            <h3 className="font-semibold mb-2">LinkedIn</h3>
            <p className="text-sm text-slate-400 dark:text-slate-600">
              in/mnkkhan77
            </p>
          </a>
        </div>

        {/* Contact form (Formspree). Recruiter: replace YOUR_FORM_ID with your actual Formspree form endpoint.} */}
        <form
          action="https://formspree.io/f/YOUR_FORM_ID"
          method="POST"
          className="mt-16 reveal visible max-w-lg mx-auto card p-8 sm:p-12"
          noValidate
        >
          <h3 className="text-xl font-display font-semibold mb-6 text-center text-white dark:text-slate-900">
            Send a message
          </h3>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-400 dark:text-slate-600 mb-1"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full px-4 py-2.5 rounded-lg border border-slate-700 dark:border-slate-300 bg-slate-900/60 dark:bg-slate-50/40 text-slate-100 dark:text-slate-900 focus:ring-2 focus:ring-brand-400 outline-none transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-400 dark:text-slate-600 mb-1"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full px-4 py-2.5 rounded-lg border border-slate-700 dark:border-slate-300 bg-slate-900/60 dark:bg-slate-50/40 text-slate-100 dark:text-slate-900 focus:ring-2 focus:ring-brand-400 outline-none transition-colors"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-slate-400 dark:text-slate-600 mb-1"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full px-4 py-2.5 rounded-lg border border-slate-700 dark:border-slate-300 bg-slate-900/60 dark:bg-slate-50/40 text-slate-100 dark:text-slate-900 focus:ring-2 focus:ring-brand-400 outline-none transition-colors"
                placeholder="How can I help you?"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto btn-primary px-8 py-2.5 text-sm font-semibold"
            >
              Send Message
            </button>
          </div>
        </form>

        <div className="mt-16 reveal visible">
          <a
            href="/Resume_Nasir_Khan_v2.pdf"
            download="Md_Nasir_Khan_Resume.pdf"
            className="inline-flex items-center gap-2 btn-primary"
          >
            <Mail size={18} />
            <span>Download Résumé (PDF)</span>
          </a>
        </div>

      </div>
    </section>
  );
}
