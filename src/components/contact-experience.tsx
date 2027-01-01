import { useMemo, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import {
  ArrowUpRight,
  CheckCircle2,
  Cog,
  GraduationCap,
  MessageCircle,
  MessageSquare,
  Wrench,
} from "lucide-react";
import { contactSchema } from "../lib/contact-schema";
import { submitContact } from "../lib/contact.functions";
import { useRevealOnScroll } from "../lib/motion";
import { generalWhatsAppUrl, whatsappDisplay, whatsappUrl } from "../lib/whatsapp";

const topics = [
  {
    name: "Spare parts quote",
    icon: Cog,
    title: "Generator spare parts enquiries.",
    text: "Enquire about generator spare parts in Rwanda. Share a part number, brand, product name or equipment model with Attestar.",
    prompt: "Include the part number and equipment model if you know them.",
  },
  {
    name: "Generator service",
    icon: Wrench,
    title: "Generator service enquiries.",
    text: "Describe your generator issue and the repair, maintenance or technical support you need.",
    prompt: "Include the generator model, the problem and any recent service if known.",
  },
  {
    name: "Technical training",
    icon: GraduationCap,
    title: "Generator training enquiries.",
    text: "Discuss generator operation, maintenance and technical training interests with Attestar in Rwanda.",
    prompt: "Include your experience level, preferred subjects and learning goals.",
  },
  {
    name: "General enquiry",
    icon: MessageSquare,
    title: "Contact Attestar Company Limited.",
    text: "Contact Attestar Company Limited about generator parts, technical services or other business enquiries.",
    prompt: "Share the context and the outcome you are looking for.",
  },
] as const;

export function ContactExperience({
  initialSubject = "General enquiry",
}: {
  initialSubject?: string;
}) {
  const [subject, setSubject] = useState(initialSubject || "General enquiry");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submit = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: submit });
  const rootRef = useRef<HTMLElement>(null);
  useRevealOnScroll(rootRef);
  const activeTopic = useMemo(() => {
    const normalized = subject.toLowerCase();
    return (
      topics.find((topic) => normalized.includes(topic.name.toLowerCase())) ??
      (normalized.includes("quote") ||
      normalized.includes("part") ||
      normalized.includes("component")
        ? topics[0]
        : normalized.includes("training")
          ? topics[2]
          : normalized.includes("service") || normalized.includes("repair")
            ? topics[1]
            : topics[3])!
    );
  }, [subject]);

  return (
    <section
      id="contact"
      className="contact13-section section"
      aria-labelledby="contact-form-title"
      ref={rootRef}
    >
      <div className="container">
        <a
          className="contact-whatsapp-banner"
          href={generalWhatsAppUrl}
          target="_blank"
          rel="noreferrer"
          data-reveal="up"
        >
          <span className="whatsapp-banner-icon">
            <MessageCircle size={23} />
          </span>
          <span>
            <strong>Prefer WhatsApp?</strong>
            <small>Start a direct conversation with Attestar at {whatsappDisplay}.</small>
          </span>
          <span className="whatsapp-banner-action">
            Open WhatsApp <ArrowUpRight size={17} />
          </span>
        </a>
        <div
          className="contact13-layout"
          data-reveal-group
          data-reveal-stagger="90"
          data-reveal-base="80"
        >
          <div className="contact-form-panel contact13-panel" id="enquiry-form" data-reveal="up">
            {mutation.data?.ok ? (
              <div role="status" className="success-state">
                <CheckCircle2 size={45} />
                <h2>Enquiry received.</h2>
                <p>{mutation.data.message}</p>
                <button
                  type="button"
                  className="button light-outline"
                  onClick={() => mutation.reset()}
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={(event) => {
                  event.preventDefault();
                  if (mutation.isPending) return;
                  const form = new FormData(event.currentTarget);
                  const result = contactSchema.safeParse(Object.fromEntries(form));
                  if (!result.success) {
                    const next: Record<string, string> = {};
                    for (const issue of result.error.issues) {
                      next[String(issue.path[0])] = issue.message;
                    }
                    setErrors(next);
                    return;
                  }
                  setErrors({});
                  mutation.mutate({ data: result.data });
                }}
              >
                <span className="eyebrow">ATTESTAR COMPANY LIMITED</span>
                <h2 id="contact-form-title">How Can We Help With Your Generator Enquiry?</h2>
                <p className="form-subtitle">
                  Choose a topic, then tell us what you’re working on.
                </p>
                <div className="topic-picker" aria-label="Enquiry topic">
                  {topics.map((topic) => (
                    <button
                      type="button"
                      key={topic.name}
                      className={subject === topic.name ? "selected" : ""}
                      onClick={() => setSubject(topic.name)}
                    >
                      <topic.icon size={15} /> {topic.name}
                    </button>
                  ))}
                </div>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      maxLength={100}
                      autoComplete="name"
                      required
                      aria-invalid={!!errors["name"]}
                      aria-describedby={errors["name"] ? "contact-name-error" : undefined}
                    />
                    {errors["name"] && (
                      <span className="field-error" id="contact-name-error">
                        {errors["name"]}
                      </span>
                    )}
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      maxLength={255}
                      autoComplete="email"
                      required
                      aria-invalid={!!errors["email"]}
                      aria-describedby={errors["email"] ? "contact-email-error" : undefined}
                    />
                    {errors["email"] && (
                      <span className="field-error" id="contact-email-error">
                        {errors["email"]}
                      </span>
                    )}
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-phone">Phone Number</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      maxLength={40}
                      autoComplete="tel"
                      aria-invalid={!!errors["phone"]}
                      aria-describedby={errors["phone"] ? "contact-phone-error" : undefined}
                    />
                    {errors["phone"] && (
                      <span className="field-error" id="contact-phone-error">
                        {errors["phone"]}
                      </span>
                    )}
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-subject">Subject *</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      maxLength={200}
                      required
                      value={subject}
                      onChange={(event) => setSubject(event.target.value)}
                      aria-invalid={!!errors["subject"]}
                      aria-describedby={errors["subject"] ? "contact-subject-error" : undefined}
                    />
                    {errors["subject"] && (
                      <span className="field-error" id="contact-subject-error">
                        {errors["subject"]}
                      </span>
                    )}
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="contact-message">Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    maxLength={3000}
                    required
                    placeholder={activeTopic.prompt}
                    aria-invalid={!!errors["message"]}
                    aria-describedby={errors["message"] ? "contact-message-error" : undefined}
                  />
                  {errors["message"] && (
                    <span className="field-error" id="contact-message-error">
                      {errors["message"]}
                    </span>
                  )}
                </div>
                <div className="honeypot" aria-hidden="true">
                  <label htmlFor="contact-trap">Leave this field empty</label>
                  <input
                    id="contact-trap"
                    name="trap"
                    tabIndex={-1}
                    autoComplete="off"
                    maxLength={200}
                  />
                </div>
                {(mutation.isError || mutation.data?.ok === false) && (
                  <p role="alert" className="form-error">
                    {mutation.data?.message ?? "Your enquiry could not be sent. Please try again."}
                  </p>
                )}
                <p className="form-privacy">
                  Your information is used to respond to this enquiry. Submissions are saved
                  privately and a notification is sent to the project owner.
                </p>
                <button type="submit" className="button primary" disabled={mutation.isPending}>
                  {mutation.isPending ? "Sending enquiry…" : "Send Enquiry"}
                  <ArrowUpRight size={18} />
                </button>
              </form>
            )}
          </div>
          <aside className="responder-card" aria-live="polite" data-reveal="up">
            <span className="responder-status">
              <span /> ENQUIRY DESK
            </span>
            <span
              className="responder-icon att-swap-in"
              key={`icon-${activeTopic.name}`}
              style={{ animationDelay: "40ms" }}
            >
              <activeTopic.icon size={30} strokeWidth={1.35} />
            </span>
            <span
              className="eyebrow gold att-swap-in"
              key={`topic-${activeTopic.name}`}
              style={{ animationDelay: "70ms" }}
            >
              {activeTopic.name}
            </span>
            <h3
              className="att-swap-in"
              key={`title-${activeTopic.name}`}
              style={{ animationDelay: "100ms" }}
            >
              {activeTopic.title}
            </h3>
            <p
              className="att-swap-in"
              key={`text-${activeTopic.name}`}
              style={{ animationDelay: "130ms" }}
            >
              {activeTopic.text}
            </p>
            <div
              className="responder-prompt att-swap-in"
              key={`prompt-${activeTopic.name}`}
              style={{ animationDelay: "160ms" }}
            >
              <MessageSquare size={18} />
              <span>{activeTopic.prompt}</span>
            </div>
            <a
              className="responder-whatsapp att-swap-in"
              key={`wa-${activeTopic.name}`}
              style={{ animationDelay: "190ms" }}
              href={whatsappUrl(
                `Hello Attestar, I need help with ${activeTopic.name}. ${activeTopic.prompt}`,
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} /> Continue on WhatsApp <ArrowUpRight size={15} />
            </a>
            <small>Scope, final price and scheduling are confirmed during the conversation.</small>
          </aside>
        </div>
      </div>
    </section>
  );
}
