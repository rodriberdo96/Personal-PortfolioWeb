import { ArrowRight, ArrowUpRight, CheckCircle2, Globe, Lock, MapPin } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { impactStats, projects } from "../data/portfolio";
import { cn } from "../lib/utils";
import { AnimatedNumber } from "./AnimatedNumber";
import { SpotlightCard } from "./SpotlightCard";

export const HeroSection = () => {
  const { t } = useLanguage();
  const featuredClients = projects.filter((project) => project.featured);
  const [activeClientIndex, setActiveClientIndex] = useState(0);

  const activeClient = featuredClients[activeClientIndex] ?? featuredClients[0];
  const activeCopy = t.work.items[activeClient.translationKey];

  return (
    <section id="hero" className="relative overflow-x-clip pt-24 sm:pt-32">
      {/* Subtle architectural grid & ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-architectural-grid opacity-55 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_55%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-72 max-w-3xl rounded-full bg-primary/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="page-container pb-16 sm:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          {/* Left column: Value proposition */}
          <div className="min-w-0 text-left">
            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-2xs">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="truncate">{t.hero.status}</span>
            </div>

            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              {t.hero.headlinePre}{" "}
              <span className="text-accent-gradient">{t.hero.headlineAccent}</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg sm:leading-8">
              {t.hero.description}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#contact" className="btn-primary group w-full sm:w-auto">
                {t.hero.ctaPrimary}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a href="#work" className="btn-secondary w-full sm:w-auto">
                {t.hero.ctaSecondary}
              </a>
            </div>

            <div className="mt-7 flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{t.hero.trustLine}</span>
            </div>
          </div>

          {/* Right column: Interactive Live Production Preview Switcher */}
          <div className="min-w-0">
            <SpotlightCard className="surface-card overflow-hidden p-4 sm:p-5">
              {/* Top header + switcher tabs */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
                <div className="flex min-w-0 items-center gap-2">
                  <Globe className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="truncate font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {t.hero.showcaseLabel}
                  </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {t.hero.showcaseBadge}
                </span>
              </div>

              {/* Client Switcher Tabs */}
              <div
                className="mt-3.5 grid grid-cols-2 gap-1.5 rounded-xl bg-secondary/70 p-1"
                role="tablist"
                aria-label="Featured live websites"
              >
                {featuredClients.map((client, index) => {
                  const copy = t.work.items[client.translationKey];
                  const isActive = index === activeClientIndex;
                  return (
                    <button
                      key={client.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveClientIndex(index)}
                      className={cn(
                        "min-w-0 rounded-lg px-3 py-2 text-left transition-all duration-200",
                        isActive
                          ? "bg-card text-foreground shadow-xs ring-1 ring-border"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <span className="block truncate font-heading text-xs font-bold sm:text-[13px]">
                        {copy.title}
                      </span>
                      <span className="block truncate font-mono text-[10px] text-muted-foreground">
                        {client.domain}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Browser Preview */}
              <div
                key={activeClient.id}
                className="animate-panel-in mt-3.5 overflow-hidden rounded-xl border border-border bg-background"
              >
                <div className="flex items-center justify-between gap-2 border-b border-border bg-card px-3 py-2">
                  <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-border" />
                    <span className="h-2 w-2 rounded-full bg-border" />
                    <span className="h-2 w-2 rounded-full bg-border" />
                  </div>
                  <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-secondary/70 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                    <Lock className="h-3 w-3 shrink-0 text-emerald-500" aria-hidden="true" />
                    <span className="truncate">{activeClient.domain}</span>
                  </div>
                  <a
                    href={activeClient.demoURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-md bg-primary/12 px-2 py-0.5 text-[11px] font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <span className="hidden sm:inline">{t.hero.visitLive}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <a
                  href={activeClient.demoURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block aspect-[16/9] w-full overflow-hidden bg-secondary"
                >
                  <img
                    src={activeClient.image}
                    alt={`${activeCopy.title} preview`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-card/60 px-3.5 py-2.5 text-left">
                  <p className="min-w-0 truncate text-xs font-medium text-foreground">
                    {activeCopy.outcomes?.[0] ?? activeCopy.subtitle}
                  </p>
                  <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                    {activeClient.locationBadge}
                  </span>
                </div>
              </div>

              {/* Standards Checklist */}
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {t.hero.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-secondary/70 px-2.5 py-1 text-[11px] font-medium text-foreground/90 sm:text-xs"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>

              {/* Animated Key Metrics Bar */}
              <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-border pt-3.5 sm:gap-3">
                {impactStats.map((stat) => (
                  <div
                    key={stat.key}
                    className="min-w-0 rounded-xl bg-background/70 px-2 py-2 text-center sm:p-2.5"
                  >
                    <p className="font-heading text-xl font-extrabold text-primary sm:text-2xl">
                      <AnimatedNumber value={stat.value} />
                    </p>
                    <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground sm:text-xs">
                      {t.hero.metrics[stat.key]}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>

      {/* Core Focus Strip */}
      <div className="border-y border-border/80 bg-secondary/35">
        <div className="page-container py-4">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground sm:justify-between sm:text-sm">
            {t.hero.focusStrip.map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-primary/70" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
