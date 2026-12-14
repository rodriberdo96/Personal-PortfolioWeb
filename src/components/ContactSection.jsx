import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { profile } from "../data/portfolio";
import { useToast } from "../hooks/use-toast";
import { cn } from "../lib/utils";
import { SectionReveal } from "./SectionReveal";

const WHATSAPP_NUMBER = "5491134450448";
const encodeFormData = (formData) => new URLSearchParams(formData).toString();

export const ContactSection = ({
  selectedScopeIndex = 0,
  contextNote = "",
  pulseKey = 0,
  onChangeScope,
}) => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedTimelineIndex, setSelectedTimelineIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [highlightForm, setHighlightForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const copyTimeoutRef = useRef(null);

  const activeProjectType =
    t.contact.projectTypes[selectedScopeIndex] ?? t.contact.projectTypes[0];
  const activeTimeline =
    t.contact.timelines[selectedTimelineIndex] ?? t.contact.timelines[0];

  useEffect(() => {
    if (!pulseKey) return undefined;
    setIsSubmitted(false);
    setHighlightForm(true);
    const timer = window.setTimeout(() => setHighlightForm(false), 1200);
    return () => window.clearTimeout(timer);
  }, [pulseKey]);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const buildWhatsAppUrl = () => {
    const lines = [
      t.contact.waGreeting,
      `• ${t.contact.waScope}: ${activeProjectType}`,
      `• ${t.contact.waTimeline}: ${activeTimeline}`,
    ];

    if (contextNote) {
      lines.push(`• Ref: ${contextNote}`);
    }
    if (name.trim()) {
      lines.push(`• ${t.contact.waName}: ${name.trim()}`);
    }
    if (email.trim()) {
      lines.push(`• ${t.contact.waEmail}: ${email.trim()}`);
    }
    if (message.trim()) {
      lines.push(`• ${t.contact.waDetails}: ${message.trim()}`);
    }

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const handleSendWhatsApp = () => {
    window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      if (copyTimeoutRef.current) window.clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeFormData(formData),
      });

      if (!response.ok) {
        throw new Error("Unable to submit contact form");
      }

      toast({
        title: t.contact.toastSuccessTitle,
        description: t.contact.toastSuccessDesc,
      });
      setName("");
      setEmail("");
      setMessage("");
      setIsSubmitted(true);
    } catch {
      toast({
        title: t.contact.toastErrorTitle,
        description: `${t.contact.toastErrorDesc} ${profile.email}.`,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t border-border/70 py-16 sm:py-24">
      <div className="page-container">
        <SectionReveal>
          <div
            className={cn(
              "surface-card overflow-hidden transition-all duration-300",
              highlightForm && "border-primary/60 ring-2 ring-primary/20"
            )}
          >
            <div className="grid lg:grid-cols-12">
              {/* Left Column: Direct Consultation Details */}
              <div className="border-b border-border bg-secondary/35 p-6 text-left sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-10">
                <p className="section-eyebrow">{t.contact.eyebrow}</p>
                <h2 className="section-title mt-3">{t.contact.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {t.contact.description}
                </p>

                <div className="mt-8 space-y-3">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t.contact.directLabel}
                  </p>

                  {/* Email Card with One-Click Copy */}
                  <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground">{t.contact.cards.email}</p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="block truncate text-sm font-semibold text-foreground transition-colors hover:text-primary"
                      >
                        {profile.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                      aria-label={copiedEmail ? t.contact.copiedEmail : t.contact.copyEmail}
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                          <span className="text-emerald-500">{t.contact.copiedEmail}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.contact.copyEmail}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* WhatsApp Card */}
                  <a
                    href={profile.phoneHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-border bg-card p-3.5 transition-colors hover:border-emerald-500/40"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/12 text-emerald-500">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground">{t.contact.cards.whatsapp}</p>
                      <p className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-emerald-500">
                        {profile.phone}
                      </p>
                    </div>
                  </a>

                  {/* Location Card */}
                  <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground">{t.contact.cards.location}</p>
                      <p className="truncate text-sm font-semibold text-foreground">
                        {profile.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-2.5">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost-icon"
                    aria-label="Open LinkedIn profile"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost-icon"
                    aria-label="Open GitHub profile"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="btn-ghost-icon"
                    aria-label="Send email"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Project Inquiry Form */}
              <div className="p-6 text-left sm:p-8 lg:col-span-7 lg:p-10">
                {isSubmitted ? (
                  <div className="animate-panel-in flex h-full flex-col items-start justify-center py-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-500">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-heading text-2xl font-bold text-foreground">
                      {t.contact.toastSuccessTitle}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {t.contact.toastSuccessDesc}
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => setIsSubmitted(false)}
                        className="btn-secondary"
                      >
                        {t.contact.sendAnother}
                      </button>
                      <a
                        href={profile.phoneHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-5 py-2.5 text-sm font-semibold text-emerald-500 transition-colors hover:bg-emerald-500/15"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        {t.contact.fastReplyWhatsapp}
                      </a>
                    </div>
                  </div>
                ) : (
                  <form
                    className="space-y-5"
                    name="contact"
                    method="POST"
                    data-netlify="true"
                    netlify-honeypot="bot-field"
                    onSubmit={handleSubmit}
                  >
                    <input type="hidden" name="form-name" value="contact" />
                    <input type="hidden" name="projectType" value={activeProjectType} />
                    <input type="hidden" name="timeline" value={activeTimeline} />
                    <p className="hidden">
                      <label htmlFor="bot-field">
                        Don&apos;t fill this out:{" "}
                        <input id="bot-field" name="bot-field" tabIndex="-1" autoComplete="off" />
                      </label>
                    </p>

                    {contextNote && (
                      <div className="animate-panel-in inline-flex max-w-full items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-3.5 py-2 text-xs font-semibold text-primary">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          {t.contact.preselectedNotice}: {contextNote}
                        </span>
                      </div>
                    )}

                    {/* Project Scope Selector */}
                    <div>
                      <p className="mb-2.5 text-sm font-semibold text-foreground">
                        {t.contact.scopeLabel}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {t.contact.projectTypes.map((type, index) => {
                          const isActive = selectedScopeIndex === index;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => onChangeScope?.(index)}
                              className={cn(
                                "rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-150",
                                isActive
                                  ? "bg-primary text-primary-foreground shadow-xs"
                                  : "border border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                              )}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Target Timeline Selector */}
                    <div>
                      <p className="mb-2.5 text-sm font-semibold text-foreground">
                        {t.contact.timelineLabel}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {t.contact.timelines.map((timeline, index) => {
                          const isActive = selectedTimelineIndex === index;
                          return (
                            <button
                              key={timeline}
                              type="button"
                              onClick={() => setSelectedTimelineIndex(index)}
                              className={cn(
                                "rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-150",
                                isActive
                                  ? "border border-primary/50 bg-primary/12 text-primary"
                                  : "border border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                              )}
                            >
                              {timeline}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormField
                        id="name"
                        label={t.contact.labelName}
                        autoComplete="name"
                        placeholder={t.contact.placeholderName}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                      <FormField
                        id="email"
                        label={t.contact.labelEmail}
                        type="email"
                        autoComplete="email"
                        placeholder={t.contact.placeholderEmail}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-semibold text-foreground"
                      >
                        {t.contact.labelDetails}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows="5"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="form-input resize-y"
                        placeholder={t.contact.placeholderDetails}
                      />
                    </div>

                    {/* Dual Submit Actions: Email (Netlify) + Pre-filled WhatsApp */}
                    <div className="space-y-3 pt-1">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className={cn(
                            "btn-primary w-full",
                            isSubmitting && "cursor-not-allowed opacity-70"
                          )}
                        >
                          {isSubmitting ? t.contact.sending : t.contact.submit}
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={handleSendWhatsApp}
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-5 py-2.5 text-sm font-semibold text-emerald-600 transition-all duration-200 hover:border-emerald-500/60 hover:bg-emerald-500/15 active:scale-[0.99] dark:text-emerald-400"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          {t.contact.sendWhatsapp}
                        </button>
                      </div>

                      <p className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                        <span>{t.contact.responseNote}</span>
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};

const FormField = ({ id, label, type = "text", autoComplete, placeholder, value, onChange }) => (
  <div>
    <label htmlFor={id} className="mb-2 block text-sm font-semibold text-foreground">
      {label}
    </label>
    <input
      id={id}
      name={id}
      type={type}
      required
      value={value}
      onChange={onChange}
      className="form-input"
      autoComplete={autoComplete}
      placeholder={placeholder}
    />
  </div>
);
