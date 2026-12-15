"use client";
import { useState, type FormEvent } from "react";
import type { Dict } from "@/lib/i18n";

// const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";
const API = '/api';
const textFields = ["name", "email", "company"] as const;
const inputCls =
  "mt-1 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 dark:border-white/20";

export default function ContactForm({ t }: { t: Dict["contact"] }) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle"
  );

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return; // honeypot: bots fill hidden fields
    setStatus("sending");
    const body = Object.fromEntries(
      [...data.entries()].filter(([k, v]) => k !== "website" && v !== "")
    );
    try {
      const res = await fetch(`${API}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) form.reset();
      setStatus(res.ok ? "ok" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="relative space-y-5 overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl shadow-slate-200/40 backdrop-blur-xl sm:p-8 dark:border-white/10 dark:bg-slate-900/70 dark:shadow-black/20"
    >
      {/* Decorative background */}
      {/* <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-brand/10 blur-3xl" /> */}

      <div className="relative space-y-5">
        {/* Text fields */}
        <div className="grid gap-5 sm:grid-cols-2">
          {textFields.map((k) => (
            <label
              key={k}
              className="block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              {t.fields[k]}
              {k !== "company" && <span className="ml-1 text-red-500">*</span>}

              <input
                name={k}
                type={k === "email" ? "email" : "text"}
                required={k !== "company"}
                maxLength={k === "email" ? 254 : 120}
                placeholder={
                  k === "name" ? "" : k === "email" ? "you@example.com" : ""
                }
                className={`${inputCls} mt-2 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 outline-none transition-all duration-200 hover:border-brand/50 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10 dark:border-white/10 dark:bg-white/5 dark:focus:bg-white/10`}
              />
            </label>
          ))}
        </div>

        {/* Topic */}
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          {t.fields.topic}
          <span className="ml-1 text-red-500">*</span>

          <select
            name="topic"
            required
            className={`${inputCls} mt-2 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 outline-none transition-all duration-200 hover:border-brand/50 focus:border-brand focus:ring-4 focus:ring-brand/10 dark:border-white/10 dark:bg-slate-800`}
          >
            {Object.entries(t.topics).map(([value, label]) => (
              <option key={value} value={value} className="text-slate-900">
                {label}
              </option>
            ))}
          </select>
        </label>

        {/* Message */}
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          {t.fields.message}
          <span className="ml-1 text-red-500">*</span>

          <textarea
            name="message"
            required
            minLength={10}
            maxLength={2000}
            rows={5}
            // placeholder="Tell us about your project..."
            className={`${inputCls} mt-2 resize-y rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 outline-none transition-all duration-200 hover:border-brand/50 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10 dark:border-white/10 dark:bg-white/5 dark:focus:bg-white/10`}
          />
          <span className="mt-1 block text-right text-xs font-normal text-slate-400">
            10–2000 characters
          </span>
        </label>

        {/* Honeypot */}
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px]"
        />

        {/* Submit button */}
        <button
          type="submit"
          disabled={status === "sending"}
          style={{
            background:
              "linear-gradient(88deg, rgba(0,221,237,0.7) 0%, rgba(87,117,199,0.79) 50%, rgba(114,52,191,0.81) 100%)",
          }}
          className="
    group flex w-full items-center justify-center gap-2
    rounded-xl px-6 py-3.5
    text-sm font-semibold text-white
    shadow-lg shadow-brand/20
    transition-all duration-300
    hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/30
    disabled:cursor-not-allowed disabled:opacity-60
  "
        >
          {status === "sending" ? t.sending : t.send}
          {/* <span className="transition-transform duration-300 group-hover:translate-x-1">
    →
  </span> */}
        </button>

        {/* Feedback */}
        <p
          aria-live="polite"
          role={status === "error" ? "alert" : "status"}
          className={`rounded-xl text-sm ${
            status === "ok"
              ? "border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-600 dark:text-emerald-400"
              : status === "error"
              ? "border border-red-500/20 bg-red-500/10 p-3 text-red-600 dark:text-red-400"
              : ""
          }`}
        >
          {status === "ok" ? t.success : status === "error" ? t.error : ""}
        </p>
      </div>
    </form>
  );
}
