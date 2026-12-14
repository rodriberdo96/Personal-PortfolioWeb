import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Expand,
  ExternalLink,
  Github,
  Lock,
  Workflow,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { profile, projects } from "../data/portfolio";
import { cn } from "../lib/utils";
import { SectionReveal } from "./SectionReveal";
import { SpotlightCard } from "./SpotlightCard";

const filterKeys = ["all", "client", "fullstack", "automation"];

const categoryToScopeIndex = {
  client: 0,
  fullstack: 1,
  automation: 4,
};

export const ProjectsSection = ({ onBuildSimilar }) => {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const getCount = (key) =>
    key === "all" ? projects.length : projects.filter((p) => p.category === key).length;

  const featuredProjects = projects.filter(
    (p) => p.featured && (activeFilter === "all" || p.category === activeFilter)
  );

  const secondaryProjects = projects.filter(
    (p) => !p.featured && (activeFilter === "all" || p.category === activeFilter)
  );

  useEffect(() => {
    if (!selectedProject) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const handleRequestSimilar = (project) => {
    const copy = t.work.items[project.translationKey];
    const scopeIndex =
      project.id === "ecommerce-fullstack" || project.id === "monorepo-ecommerce"
        ? 3
        : categoryToScopeIndex[project.category] ?? 0;

    setSelectedProject(null);
    onBuildSimilar?.(scopeIndex, copy.title);
  };

  return (
    <section id="work" className="scroll-mt-20 border-t border-border/70 bg-secondary/20 py-16 sm:py-24">
      <div className="page-container">
        <SectionReveal className="flex flex-col justify-between gap-6 text-left md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="section-eyebrow">{t.work.eyebrow}</p>
            <h2 className="section-title mt-3">{t.work.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.work.description}
            </p>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary w-full shrink-0 sm:w-auto"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            {t.work.moreGithub}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </SectionReveal>

        {/* Category Filter Tabs with Live Counts */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {filterKeys.map((key) => {
            const isSelected = activeFilter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(key)}
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm",
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                )}
              >
                <span>{t.work.filters[key]}</span>
                <span
                  className={cn(
                    "rounded-md px-1.5 py-0.5 font-mono text-[11px]",
                    isSelected
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-secondary text-muted-foreground"
                  )}
                >
                  {getCount(key)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Content Container */}
        <div key={activeFilter} className="animate-panel-in">
          {/* Featured Client Case Studies */}
          {featuredProjects.length > 0 && (
            <div className="mt-8 space-y-6">
              {featuredProjects.map((project, index) => (
                <FeaturedCaseStudy
                  key={project.id}
                  project={project}
                  copy={t.work.items[project.translationKey]}
                  liveBadge={t.work.liveBadge}
                  visitLabel={t.work.visitSite}
                  detailsLabel={t.work.viewDetails}
                  onInspect={() => setSelectedProject(project)}
                  reversed={index % 2 === 1}
                />
              ))}
            </div>
          )}

          {/* Secondary Projects Grid */}
          {secondaryProjects.length > 0 && (
            <div className={featuredProjects.length > 0 ? "mt-12" : "mt-8"}>
              {featuredProjects.length > 0 && (
                <h3 className="mb-6 text-left font-heading text-lg font-bold text-foreground sm:text-xl">
                  {t.work.moreWorkTitle}
                </h3>
              )}

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {secondaryProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    copy={t.work.items[project.translationKey]}
                    visitLabel={t.work.visitSite}
                    codeLabel={t.work.viewCode}
                    detailsLabel={t.work.viewDetails}
                    onInspect={() => setSelectedProject(project)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Case Study Quick-View Modal */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          copy={t.work.items[selectedProject.translationKey]}
          t={t}
          onClose={() => setSelectedProject(null)}
          onBuildSimilar={() => handleRequestSimilar(selectedProject)}
        />
      )}
    </section>
  );
};

const FeaturedCaseStudy = ({
  project,
  copy,
  liveBadge,
  visitLabel,
  detailsLabel,
  onInspect,
  reversed = false,
}) => (
  <article>
    <SpotlightCard className="surface-card-interactive overflow-hidden">
      <div className="grid lg:grid-cols-12">
        {/* Browser Preview Column */}
        <div
          className={cn(
            "min-w-0 bg-secondary/40 p-4 sm:p-6 lg:col-span-7 lg:flex lg:items-center",
            reversed && "lg:order-2"
          )}
        >
          <div className="w-full overflow-hidden rounded-xl border border-border bg-background shadow-md">
            <div className="flex items-center justify-between gap-2 border-b border-border bg-card px-3 py-2.5">
              <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
              </div>

              <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-secondary/70 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                <Lock className="h-3 w-3 shrink-0 text-emerald-500" aria-hidden="true" />
                <span className="truncate">{project.domain}</span>
              </div>

              <span className="hidden shrink-0 items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-500 sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {liveBadge}
              </span>
            </div>

            <button
              type="button"
              onClick={onInspect}
              className="group relative block aspect-[16/10] w-full overflow-hidden bg-secondary text-left"
              aria-label={`${detailsLabel}: ${copy.title}`}
            >
              <img
                src={project.image}
                alt={`${copy.title} website preview`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background/90 px-2.5 py-1.5 text-xs font-semibold text-foreground shadow-sm backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
                <Expand className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {detailsLabel}
              </span>
            </button>
          </div>
        </div>

        {/* Case Study Details Column */}
        <div
          className={cn(
            "flex min-w-0 flex-col justify-between p-5 text-left sm:p-7 lg:col-span-5 lg:p-8",
            reversed && "lg:order-1"
          )}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                {copy.kicker}
              </span>
              <span className="text-xs text-muted-foreground">{project.locationBadge}</span>
            </div>

            <h3 className="mt-2 font-heading text-2xl font-bold tracking-tight text-foreground">
              {copy.title}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-muted-foreground">{copy.subtitle}</p>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              {copy.description}
            </p>

            {copy.outcomes && (
              <ul className="mt-5 space-y-2">
                {copy.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-xs font-medium text-foreground/90 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-border bg-secondary/60 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 border-t border-border/80 pt-4 sm:flex-row">
            <a
              href={project.demoURL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto"
            >
              {visitLabel}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onInspect}
              className="btn-secondary w-full sm:w-auto"
            >
              {detailsLabel}
            </button>
          </div>
        </div>
      </div>
    </SpotlightCard>
  </article>
);

const ProjectCard = ({ project, copy, visitLabel, codeLabel, detailsLabel, onInspect }) => (
  <article className="h-full">
    <SpotlightCard className="surface-card-interactive group flex h-full flex-col overflow-hidden text-left">
      <button
        type="button"
        onClick={onInspect}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-secondary/40 text-left"
        aria-label={`${detailsLabel}: ${copy.title}`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${copy.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-architectural-grid p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
              <Workflow className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-1.5 font-mono text-[11px] text-muted-foreground">
              <span className="rounded-md border border-border bg-card px-2 py-0.5">WhatsApp</span>
              <span>→</span>
              <span className="rounded-md border border-border bg-card px-2 py-0.5">Webhook</span>
              <span>→</span>
              <span className="rounded-md border border-border bg-card px-2 py-0.5">CRM</span>
            </div>
          </div>
        )}
        <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg border border-border/80 bg-background/90 px-2 py-1 text-[11px] font-semibold text-foreground opacity-90 shadow-xs backdrop-blur-sm transition-opacity group-hover:opacity-100">
          <Expand className="h-3 w-3 text-primary" aria-hidden="true" />
          {detailsLabel}
        </span>
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
            {copy.kicker}
          </p>
          <button
            type="button"
            onClick={onInspect}
            className="mt-1.5 block text-left font-heading text-lg font-bold text-foreground transition-colors hover:text-primary"
          >
            {copy.title}
          </button>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy.description}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border bg-secondary/50 px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border/80 pt-4">
          {project.demoURL && (
            <a
              href={project.demoURL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground transition-colors hover:text-primary sm:text-sm"
            >
              {visitLabel}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {project.githubURL && (
            <a
              href={project.githubURL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              {codeLabel}
            </a>
          )}
        </div>
      </div>
    </SpotlightCard>
  </article>
);

const ProjectDetailModal = ({ project, copy, t, onClose, onBuildSimilar }) => (
  <div
    className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
    role="dialog"
    aria-modal="true"
    aria-labelledby="project-modal-title"
  >
    <div
      className="absolute inset-0 bg-background/80 backdrop-blur-md"
      onClick={onClose}
      aria-hidden="true"
    />

    <div className="animate-panel-in relative z-10 flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-border bg-card shadow-2xl sm:rounded-2xl">
      {/* Modal Header */}
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
        <div className="min-w-0 text-left">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
            {copy.kicker}
          </p>
          <h3
            id="project-modal-title"
            className="truncate font-heading text-lg font-bold text-foreground sm:text-xl"
          >
            {copy.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:border-primary/40"
          aria-label="Close project preview"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Modal Body */}
      <div className="overflow-y-auto p-5 text-left sm:p-6">
        {project.image ? (
          <div className="overflow-hidden rounded-xl border border-border bg-secondary/40">
            <img
              src={project.image}
              alt={`${copy.title} full preview`}
              className="aspect-[16/9] w-full object-cover object-top"
            />
          </div>
        ) : (
          <div className="flex aspect-[16/8] w-full flex-col items-center justify-center gap-3 rounded-xl border border-border bg-architectural-grid p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
              <Workflow className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="rounded-lg border border-border bg-card px-2.5 py-1">WhatsApp Lead</span>
              <span>→</span>
              <span className="rounded-lg border border-border bg-card px-2.5 py-1">Make.com Webhook</span>
              <span>→</span>
              <span className="rounded-lg border border-border bg-card px-2.5 py-1">AI Qualification</span>
              <span>→</span>
              <span className="rounded-lg border border-border bg-card px-2.5 py-1">CRM Routing</span>
            </div>
          </div>
        )}

        {copy.subtitle && (
          <p className="mt-5 text-sm font-semibold text-foreground">{copy.subtitle}</p>
        )}
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {copy.description}
        </p>

        {copy.outcomes && (
          <div className="mt-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t.work.modalOutcomesLabel}
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {copy.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 rounded-xl border border-border bg-background/70 p-3 text-xs font-medium text-foreground sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t.work.modalStackLabel}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Modal Footer Actions */}
      <div className="flex flex-col gap-2.5 border-t border-border bg-secondary/30 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row">
          {project.demoURL && (
            <a
              href={project.demoURL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto"
            >
              {t.work.visitSite}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.githubURL && (
            <a
              href={project.githubURL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full sm:w-auto"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              {t.work.viewCode}
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={onBuildSimilar}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/10 sm:text-sm"
        >
          {t.work.buildSimilar}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  </div>
);
