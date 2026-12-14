import { ArrowRight, Check, Code2, Download, Github, Globe, Linkedin, Server, Workflow } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { profile } from "../data/portfolio";
import { SectionReveal } from "./SectionReveal";
import { SpotlightCard } from "./SpotlightCard";

const serviceIcons = [Globe, Code2, Server, Workflow];

export const AboutSection = ({ onSelectService }) => {
  const { t } = useLanguage();

  return (
    <section id="services" className="scroll-mt-20 py-16 sm:py-24">
      <div className="page-container">
        <SectionReveal className="max-w-2xl text-left">
          <p className="section-eyebrow">{t.services.eyebrow}</p>
          <h2 className="section-title mt-3">{t.services.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.services.description}
          </p>
        </SectionReveal>

        {/* 2x2 Interactive Services Bento Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {t.services.items.map((service, index) => {
            const Icon = serviceIcons[index] ?? Code2;
            return (
              <SectionReveal key={service.number} as="article" delay={index * 60}>
                <SpotlightCard className="surface-card-interactive group flex h-full flex-col justify-between p-6 text-left sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-lg font-bold text-foreground sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {service.description}
                    </p>
                  </div>

                  <div>
                    <ul className="mt-5 space-y-2 border-t border-border/80 pt-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-xs font-medium text-foreground/90 sm:text-sm"
                        >
                          <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-2">
                      <button
                        type="button"
                        onClick={() => onSelectService?.(service.scopeIndex ?? 0, service.title)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-foreground sm:text-sm"
                      >
                        <span>{t.services.inquireService}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </SectionReveal>
            );
          })}
        </div>

        {/* Principal Engineer / Direct Partnership Card */}
        <SectionReveal className="mt-10">
          <SpotlightCard className="surface-card p-6 text-left sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-[auto_1fr_auto] lg:gap-8">
              <div className="flex items-center gap-4">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="h-16 w-16 shrink-0 rounded-2xl border border-border object-cover sm:h-20 sm:w-20"
                />
                <div className="lg:hidden">
                  <p className="section-eyebrow">{t.services.principal.eyebrow}</p>
                  <p className="mt-1 font-heading text-base font-bold text-foreground">
                    {profile.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{profile.location}</p>
                </div>
              </div>

              <div className="min-w-0">
                <div className="hidden items-center gap-3 lg:flex">
                  <p className="section-eyebrow">{t.services.principal.eyebrow}</p>
                  <span className="text-xs text-muted-foreground">· {profile.timezone}</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground sm:text-[15px] lg:mt-2">
                  {t.services.principal.bio}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                <a href="#contact" className="btn-primary w-full sm:w-auto">
                  {t.services.principal.ctaContact}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <div className="flex items-center gap-2">
                  <a
                    href={profile.cv}
                    download
                    className="btn-secondary flex-1 text-xs sm:flex-initial"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {t.services.principal.ctaCv}
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost-icon shrink-0"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost-icon shrink-0"
                    aria-label="GitHub"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </SectionReveal>
      </div>
    </section>
  );
};
