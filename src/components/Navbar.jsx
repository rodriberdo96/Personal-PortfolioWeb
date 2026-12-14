import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { navItems, profile } from "../data/portfolio";
import { cn } from "../lib/utils";
import { ThemeToggle } from "./ThemeToggle";

export const NavBar = () => {
  const { lang, toggleLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const wasMenuOpenRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleScrollActive = () => {
      const scrollPos = window.scrollY + 140;
      let current = "";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            current = item.href;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScrollActive, { passive: true });
    handleScrollActive();
    return () => window.removeEventListener("scroll", handleScrollActive);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) {
      if (wasMenuOpenRef.current) {
        menuButtonRef.current?.focus();
      }
      wasMenuOpenRef.current = false;
      return undefined;
    }

    wasMenuOpenRef.current = true;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b transition-all duration-200",
          isScrolled
            ? "border-border/80 bg-background/85 shadow-xs backdrop-blur-xl"
            : "border-transparent bg-background/60 backdrop-blur-md"
        )}
      >
        <div className="page-container flex h-16 items-center justify-between gap-4 sm:h-18">
          <a
            href="#hero"
            className="flex min-w-0 items-center gap-3 text-left"
            aria-label="Go to top"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary font-heading text-sm font-extrabold text-primary-foreground shadow-xs">
              RB
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-heading text-sm font-bold text-foreground sm:text-[15px]">
                {profile.name}
              </span>
              <span className="block truncate text-[11px] font-medium text-muted-foreground">
                {t.nav.studioLabel}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150",
                    isActive
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  )}
                >
                  {t.nav[item.id]}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex h-10 items-center justify-center rounded-xl border border-border/70 bg-card/60 px-3 font-mono text-xs font-semibold text-foreground transition-colors hover:border-primary/40"
              aria-label={lang === "en" ? "Cambiar a Español" : "Switch to English"}
              title={lang === "en" ? "Cambiar a Español" : "Switch to English"}
            >
              {lang === "en" ? "ES" : "EN"}
            </button>

            <ThemeToggle />

            <a
              href="#contact"
              className="btn-primary hidden min-h-[40px] px-4 py-2 text-xs sm:text-sm lg:inline-flex"
            >
              {t.nav.cta}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              ref={menuButtonRef}
              onClick={() => setIsMenuOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-card/60 text-foreground transition-colors hover:border-primary/40 lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-drawer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Subtle reading progress indicator */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
          aria-hidden="true"
        >
          <div
            className="h-full bg-primary transition-[width] duration-75 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Mobile Drawer — sibling of header so backdrop-filter never traps fixed positioning */}
      <div
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!isMenuOpen}
        className={cn(
          "fixed inset-0 z-50 transition-opacity duration-200 lg:hidden",
          isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div
          className="absolute inset-0 bg-background/80 backdrop-blur-md"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />

        <div
          className={cn(
            "absolute inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-border bg-background shadow-2xl transition-transform duration-200 ease-out",
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex h-16 items-center justify-between border-b border-border px-5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary font-heading text-xs font-extrabold text-primary-foreground">
                RB
              </span>
              <span className="font-heading text-sm font-bold text-foreground">
                {profile.name}
              </span>
            </div>
            <button
              type="button"
              ref={closeButtonRef}
              onClick={() => setIsMenuOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-foreground"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-6" aria-label="Mobile links">
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-semibold transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-secondary"
                  )}
                >
                  <span>{t.nav[item.id]}</span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </a>
              );
            })}
          </nav>

          <div className="space-y-3 border-t border-border p-5">
            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="btn-primary w-full"
            >
              {t.nav.cta}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.phoneHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full"
            >
              WhatsApp · {profile.phone}
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
