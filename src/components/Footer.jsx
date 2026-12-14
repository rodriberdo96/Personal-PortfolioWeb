import { ArrowUp, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { navItems, profile } from "../data/portfolio";

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-card/70">
      <div className="page-container py-12">
        <div className="grid gap-10 text-left sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">
          {/* Brand Summary */}
          <div>
            <a href="#hero" className="inline-flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary font-heading text-sm font-extrabold text-primary-foreground">
                RB
              </span>
              <span className="leading-tight">
                <span className="block font-heading text-sm font-bold text-foreground">
                  {profile.name}
                </span>
                <span className="block text-xs text-muted-foreground">{t.nav.studioLabel}</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t.footer.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              {t.footer.navigation}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t.nav[item.id]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              {t.footer.connect}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="break-all">{profile.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.phoneHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{profile.phone}</span>
                </a>
              </li>
              <li className="flex items-center gap-2 pt-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-icon"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-icon"
                  aria-label="GitHub"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}. {t.footer.copyright}
          </p>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {t.footer.backToTop}
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};
