import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-900 dark:bg-white dark:text-slate-900 dark:border-slate-200">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <div className="flex items-center gap-2 font-display font-bold text-lg tracking-tight gradient-text">
            Md Nasir Khan
          </div>
          <div className="hidden md:flex gap-6 text-sm">
            <a
              href="https://github.com/mnkkhan77"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-300 dark:hover:text-brand-600 transition-colors"
            >
              <Github size={16} className="mr-1" /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/mnkkhan77"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-300 dark:hover:text-brand-600 transition-colors"
            >
              <Linkedin size={16} className="mr-1" /> LinkedIn
            </a>
            <a
              href="mailto:mnkkhan77@gmail.com"
              className="hover:text-brand-300 dark:hover:text-brand-600 transition-colors"
            >
              <Mail size={16} className="mr-1" /> Email
            </a>
          </div>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-600 text-center">
          © {new Date().getFullYear()} Md Nasir Khan. Built with React.js,
          TypeScript, and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
