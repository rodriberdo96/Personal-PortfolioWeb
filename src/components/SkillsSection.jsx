import { ArrowRight, CheckCircle2, Code2, Cpu, Database, Wrench } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { skillGroups } from "../data/portfolio";
import { cn } from "../lib/utils";
import { SectionReveal } from "./SectionReveal";
import { SpotlightCard } from "./SpotlightCard";

const groupIcons = {
  frontend: Code2,
  backend: Database,
  tools: Wrench,
  automation: Cpu,
};

export const SkillsSection = () => {
  const { t } = useLanguage();
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const steps = t.process.steps;
  const activeStep = steps[activeStepIndex] ?? steps[0];
  const progressPct = ((activeStepIndex + 1) / steps.length) * 100;

  return (
    <>
      {/* Interactive Engagement Process */}
      <section id="process" className="scroll-mt-20 border-t border-border/70 py-16 sm:py-24">
        <div className="page-container">
          <SectionReveal className="max-w-2xl text-left">
            <p className="section-eyebrow">{t.process.eyebrow}</p>
            <h2 className="section-title mt-3">{t.process.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.process.description}
            </p>
          </SectionReveal>

          {/* Animated Step Progress Track */}
          <div className="mt-8 h-1 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div
            className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            role="tablist"
            aria-label="Project delivery process"
          >
            {steps.map((step, index) => {
              const isSelected = index === activeStepIndex;
              const isCompleted = index < activeStepIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStepIndex(index)}
                  className={cn(
                    "group flex h-full flex-col rounded-2xl border p-5 text-left transition-all duration-200",
                    isSelected
                      ? "border-primary/60 bg-card shadow-md shadow-primary/5 ring-1 ring-primary/20"
                      : "border-border bg-card/70 hover:border-primary/35 hover:bg-card"
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 items-center justify-center rounded-lg font-mono text-xs font-bold transition-colors",
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : isCompleted
                          ? "bg-primary/15 text-primary"
                          : "bg-secondary text-muted-foreground group-hover:text-foreground"
                      )}
                    >
                      {step.number}
                    </span>
                    <span className="rounded-md bg-secondary/80 px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                      {step.timeframe}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-base font-bold text-foreground sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Phase Deliverable Bar */}
          <div
            key={activeStep.number}
            className="animate-panel-in mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-primary/25 bg-card p-5 text-left sm:flex-row sm:items-center sm:px-6"
          >
            <div className="flex min-w-0 items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {t.process.selectedOutputLabel} · {activeStep.number} ({activeStep.timeframe})
                </p>
                <p className="mt-1 text-sm font-medium text-foreground sm:text-[15px]">
                  {activeStep.output}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveStepIndex((prev) => (prev + 1) % steps.length)}
              className="btn-secondary w-full shrink-0 text-xs sm:w-auto sm:text-sm"
            >
              {t.process.nextStepLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Technical Capabilities */}
      <section
        id="capabilities"
        className="scroll-mt-20 border-t border-border/70 bg-secondary/20 py-16 sm:py-24"
      >
        <div className="page-container">
          <SectionReveal className="max-w-2xl text-left">
            <p className="section-eyebrow">{t.capabilities.eyebrow}</p>
            <h2 className="section-title mt-3">{t.capabilities.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.capabilities.description}
            </p>
          </SectionReveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group, index) => {
              const Icon = groupIcons[group.id] ?? Code2;
              const copy = t.capabilities.groups[group.titleKey];
              return (
                <SectionReveal key={group.id} as="article" delay={index * 60}>
                  <SpotlightCard className="surface-card-interactive group flex h-full flex-col p-6 text-left">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-base font-bold text-foreground">
                        {copy.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {copy.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-border/80 pt-4">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground/90 transition-colors hover:border-primary/40 hover:text-primary"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
