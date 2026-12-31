"use client";

import { CheckCircle2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

const budgets = ["Under $10k", "$10k – $25k", "$25k – $50k", "$50k – $100k", "$100k+"];

const fieldClass =
  "w-full rounded-lg border border-line bg-ink px-4 py-3.5 text-paper placeholder:text-mute/60 transition-colors focus:border-ember";

type Status = "idle" | "sending" | "sent";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [service, setService] = useState("");

  // Pre-select a service when arriving from a "See Details" link (/contact?service=...).
  // One-time sync with an external system (the URL), so an effect is the right tool here.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("service");
    if (requested && services.some((item) => item.id === requested)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setService(requested);
    }
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <div role="status" aria-live="polite" className="border border-line bg-char p-10">
        <CheckCircle2 className="h-10 w-10 text-ember" aria-hidden="true" />
        <h2 className="mt-6 text-2xl font-medium tracking-tight">Message received.</h2>
        <p className="mt-3 max-w-md text-base leading-relaxed text-mute">
          Thanks for reaching out. A strategist will reply within one business day. In the meantime,
          feel free to browse our case studies.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 text-[13px] font-semibold uppercase tracking-[0.16em] text-cream underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2" aria-label="Project inquiry">
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-xs font-semibold uppercase tracking-[0.2em] text-mute">
          Your name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="Jane Doe"
          className={fieldClass}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.2em] text-mute">
          Work email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="jane@company.com"
          className={fieldClass}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="company" className="text-xs font-semibold uppercase tracking-[0.2em] text-mute">
          Company
        </label>
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          placeholder="Company name"
          className={fieldClass}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="budget" className="text-xs font-semibold uppercase tracking-[0.2em] text-mute">
          Budget
        </label>
        <select id="budget" name="budget" className={cn(fieldClass, "appearance-none")} defaultValue="">
          <option value="" disabled>
            Select a range
          </option>
          {budgets.map((budget) => (
            <option key={budget} value={budget} className="bg-ink">
              {budget}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2 sm:col-span-2">
        <label htmlFor="service" className="text-xs font-semibold uppercase tracking-[0.2em] text-mute">
          What do you need?
        </label>
        <select
          id="service"
          name="service"
          required
          value={service}
          onChange={(event) => setService(event.target.value)}
          className={cn(fieldClass, "appearance-none")}
        >
          <option value="" disabled>
            Select a service
          </option>
          {services.map((item) => (
            <option key={item.id} value={item.id} className="bg-ink">
              {item.title}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2 sm:col-span-2">
        <label htmlFor="message" className="text-xs font-semibold uppercase tracking-[0.2em] text-mute">
          Tell us about your project
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          minLength={20}
          placeholder="Goals, timeline, anything that helps us prepare."
          className={cn(fieldClass, "resize-y")}
        />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center gap-3 rounded-full bg-ember px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-cream disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p aria-live="polite" className="mt-4 text-xs text-mute">
          {status === "sending" ? "Sending your message." : "We reply within one business day."}
        </p>
      </div>
    </form>
  );
}
