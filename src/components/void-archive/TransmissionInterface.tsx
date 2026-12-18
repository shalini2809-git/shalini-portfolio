"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { VOID_ARCHIVE } from "@/components/void-archive/data";

interface TransmissionState {
  name: string;
  company: string;
  email: string;
  opportunity: string;
  message: string;
}

interface ServerResponse {
  ok: boolean;
  mode?: "email" | "archived";
  transmissionId?: string;
  timestamp?: string;
  notice?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
}

const INITIAL: TransmissionState = {
  name: "",
  company: "",
  email: "",
  opportunity: VOID_ARCHIVE.opportunityTypes[0],
  message: "",
};

export function TransmissionInterface() {
  const [form, setForm] = useState<TransmissionState>(INITIAL);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ServerResponse | null>(null);

  const validateClient = () => {
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = "Enter a valid work email.";
    }
    if (!form.opportunity.trim())
      errs.opportunity = "Select an opportunity type.";
    if (form.message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters.";
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    const localErrors = validateClient();
    setFieldErrors(localErrors);
    if (Object.keys(localErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as ServerResponse;

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerError(data.error || "Transmission could not be confirmed.");
        return;
      }

      setReceipt(data);
    } catch {
      setServerError(
        "Network interruption. Please try again or transmit directly via Portal 001."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoFallback = `mailto:${VOID_ARCHIVE.recipientEmail}?subject=${encodeURIComponent(
    `${form.opportunity} — ${form.name || "Inquiry"}`
  )}&body=${encodeURIComponent(
    `${form.message}\n\n—\n${form.name}\n${form.company ? form.company + "\n" : ""}${form.email}`
  )}`;

  return (
    <div className="relative mx-auto w-full max-w-5xl px-5 sm:px-8 lg:px-12">
      <div className="border-t border-white/20 pt-16 sm:pt-20">
        <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-zinc-500">
          SECTION 05 / THE HUMAN CONNECTION INTERFACE
        </span>

        <h3 className="mt-5 font-display text-3xl font-light leading-[1.08] tracking-[0.02em] text-white sm:text-5xl lg:text-6xl">
          BEYOND THE DIGITAL WORLD,
          <br />
          <span className="text-zinc-400">LET&apos;S BUILD SOMETHING REAL.</span>
        </h3>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          Open to meaningful professional conversations, technology
          collaborations, business opportunities and innovative projects.
        </p>

        {receipt ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 border border-white/25 bg-[#050507] p-8 sm:p-12"
          >
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-white">
              <span className="flex h-7 w-7 items-center justify-center bg-white text-black">
                <Check className="h-4 w-4" />
              </span>
              <span>
                {receipt.mode === "email"
                  ? "CONFIRMED — EMAIL DISPATCHED"
                  : "CONFIRMED — RECORDED IN SERVER ARCHIVE"}
              </span>
            </div>

            <p className="mt-6 font-mono text-2xl tracking-[0.08em] text-white sm:text-3xl">
              {receipt.transmissionId}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              {receipt.notice}
            </p>

            <div className="mt-8 flex flex-wrap gap-4 border-t border-white/15 pt-6">
              <a
                href={mailtoFallback}
                className="inline-flex items-center gap-2 bg-white px-6 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-black transition-colors hover:bg-zinc-200"
              >
                <span>OPEN IN MAIL CLIENT</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  setForm(INITIAL);
                }}
                className="border border-white/25 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-white transition-colors hover:border-white hover:bg-white/10"
              >
                NEW TRANSMISSION
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-14 space-y-10">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              {/* Name */}
              <div className="group">
                <label
                  htmlFor="va-name"
                  className="block font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500 transition-colors group-focus-within:text-white"
                >
                  01 / NAME *
                </label>
                <input
                  id="va-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (fieldErrors.name)
                      setFieldErrors({ ...fieldErrors, name: "" });
                  }}
                  placeholder="Your full name"
                  className="mt-3 w-full border-b border-white/20 bg-transparent pb-3 text-base text-white placeholder-zinc-700 transition-colors focus:border-white focus:outline-none"
                />
                {fieldErrors.name && (
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-200">
                    [!] {fieldErrors.name}
                  </p>
                )}
              </div>

              {/* Company */}
              <div className="group">
                <label
                  htmlFor="va-company"
                  className="block font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500 transition-colors group-focus-within:text-white"
                >
                  02 / COMPANY
                </label>
                <input
                  id="va-company"
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Organization or venture"
                  className="mt-3 w-full border-b border-white/20 bg-transparent pb-3 text-base text-white placeholder-zinc-700 transition-colors focus:border-white focus:outline-none"
                />
              </div>

              {/* Work Email */}
              <div className="group">
                <label
                  htmlFor="va-email"
                  className="block font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500 transition-colors group-focus-within:text-white"
                >
                  03 / WORK EMAIL *
                </label>
                <input
                  id="va-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (fieldErrors.email)
                      setFieldErrors({ ...fieldErrors, email: "" });
                  }}
                  placeholder="name@company.com"
                  className="mt-3 w-full border-b border-white/20 bg-transparent pb-3 text-base text-white placeholder-zinc-700 transition-colors focus:border-white focus:outline-none"
                />
                {fieldErrors.email && (
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-200">
                    [!] {fieldErrors.email}
                  </p>
                )}
              </div>

              {/* Opportunity Type */}
              <div className="group">
                <label
                  htmlFor="va-opportunity"
                  className="block font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500 transition-colors group-focus-within:text-white"
                >
                  04 / OPPORTUNITY TYPE *
                </label>
                <select
                  id="va-opportunity"
                  value={form.opportunity}
                  onChange={(e) =>
                    setForm({ ...form, opportunity: e.target.value })
                  }
                  className="mt-3 w-full border-b border-white/20 bg-[#040405] pb-3 text-base text-white transition-colors focus:border-white focus:outline-none"
                >
                  {VOID_ARCHIVE.opportunityTypes.map((opt) => (
                    <option key={opt} value={opt} className="bg-black text-white">
                      {opt}
                    </option>
                  ))}
                </select>
                {fieldErrors.opportunity && (
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-200">
                    [!] {fieldErrors.opportunity}
                  </p>
                )}
              </div>
            </div>

            {/* Message */}
            <div className="group">
              <label
                htmlFor="va-message"
                className="block font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500 transition-colors group-focus-within:text-white"
              >
                05 / MESSAGE *
              </label>
              <textarea
                id="va-message"
                rows={4}
                value={form.message}
                onChange={(e) => {
                  setForm({ ...form, message: e.target.value });
                  if (fieldErrors.message)
                    setFieldErrors({ ...fieldErrors, message: "" });
                }}
                placeholder="Outline your collaboration, project brief, or conversation topic..."
                className="mt-3 w-full resize-none border-b border-white/20 bg-transparent pb-3 text-base text-white placeholder-zinc-700 transition-colors focus:border-white focus:outline-none"
              />
              {fieldErrors.message && (
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-200">
                  [!] {fieldErrors.message}
                </p>
              )}
            </div>

            {serverError && (
              <div className="border-l-2 border-white bg-white/[0.04] px-5 py-4 font-mono text-xs text-zinc-200">
                {serverError}
              </div>
            )}

            <div className="flex flex-col items-start justify-between gap-6 pt-4 sm:flex-row sm:items-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                Server-verified endpoint · Direct target:{" "}
                {VOID_ARCHIVE.recipientEmail}
              </span>

              <button
                type="submit"
                disabled={submitting}
                className="group relative inline-flex items-center gap-3 overflow-hidden border border-[#00D9FF] bg-gradient-to-r from-[#176BFF] to-[#00D9FF]/90 px-9 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-[#030407] shadow-[0_0_32px_rgba(0,217,255,0.28)] transition-all duration-300 hover:brightness-110 disabled:opacity-50"
              >
                <span>
                  {submitting ? "TRANSMITTING..." : "TRANSMIT MESSAGE"}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
