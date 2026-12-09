import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

interface NavigationProps {
  darkMode: boolean;
  toggleTheme: () => void;
}

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navigation({ darkMode, toggleTheme }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { ref, visible } = useRevealOnScroll({ rootMargin: "-60px 0px -60% 0px" });

  const isScrolled = visible;

  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);

  // Close the mobile menu on Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  // Focus management: move focus to the first menu link when the mobile menu
  // opens, and return focus to the menu toggle when it closes.
  useEffect(() => {
    if (menuOpen) {
      firstMenuLinkRef.current?.focus({ preventScroll: true });
    } else {
      menuToggleRef.current?.focus({ preventScroll: true });
    }
  }, [menuOpen]);

  return (
    <nav
      ref={ref}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/80 dark:bg-white/80 backdrop-blur-lg border-b border-slate-800/60 dark:border-slate-200 shadow-soft dark:shadow-soft-dark"
          : "bg-slate-950/90 dark:bg-white/90 backdrop-blur-lg border-b border-slate-800/60 dark:border-slate-200"
      }`}
      aria-label="Main navigation"
    >
      {/* Skip to content link for keyboard / screen-reader users */}
      <a href="#contact" className="sr-only">
        Skip to content
      </a>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div
            className="flex items-center gap-2 font-display font-bold text-xl tracking-tight gradient-text"
            aria-label="Md Nasir Khan portfolio"
          >
            Md Nasir Khan
          </div>

          {/* Desktop links */}
          <div className="hidden md:flex items-center space-x-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link px-3 py-2 rounded-lg ${
                  isScrolled
                    ? ""
                    : "text-transparent bg-gradient-brand bg-clip-text"
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="p-2.5 rounded-xl bg-slate-800 dark:bg-slate-100 hover:bg-slate-700 dark:hover:bg-slate-200 transition-colors border border-slate-700/40 dark:border-slate-200"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="p-2.5 rounded-xl bg-slate-800 dark:bg-slate-100 hover:bg-slate-700 dark:hover:bg-slate-200 transition-colors border border-slate-700/40 dark:border-slate-200"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              ref={menuToggleRef}
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="p-2.5 rounded-xl bg-slate-800 dark:bg-slate-100 hover:bg-slate-700 dark:hover:bg-slate-200 transition-colors border border-slate-700/40 dark:border-slate-200"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-slate-800/60 dark:border-slate-200/40 bg-slate-950/90 dark:bg-white/90 backdrop-blur-xl"
        >
          <div className="px-4 py-4 space-y-1">
            {links.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                ref={index === 0 ? firstMenuLinkRef : undefined}
                className="block px-4 py-3 rounded-xl hover:bg-slate-800 dark:hover:bg-slate-50 hover:text-brand-300 dark:hover:text-brand-600 transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-slate-800/30 dark:border-slate-200/30">
              <button
                onClick={toggleTheme}
                aria-label="Toggle dark mode"
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-slate-800 dark:bg-slate-100 hover:bg-slate-700 dark:hover:bg-slate-200 transition-colors text-left font-medium"
              >
                <span>{darkMode ? "Switch to dark mode" : "Switch to light mode"}</span>
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
