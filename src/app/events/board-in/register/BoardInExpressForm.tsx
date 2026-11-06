"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CloudUpload,
  FileText,
  LoaderCircle,
  Luggage,
  Route,
  Sparkles,
  Ticket,
  TrainFront,
  X,
} from "lucide-react";
import {
  BOARDIN_EXPRESS_BATCHES,
  BOARDIN_EXPRESS_CLUSTERS,
  BOARDIN_EXPRESS_DEPARTMENTS,
  BOARDIN_EXPRESS_EDITION,
  BOARDIN_EXPRESS_NAME,
  BOARDIN_EXPRESS_PASSWORD,
  BOARDIN_EXPRESS_SKILLS,
  CV_MAX_BYTES,
  SWIPE_CARDS,
  SWIPE_DISCLAIMER,
  type Swipe,
} from "@/content/boardInExpress";
import {
  countSentences,
  FACT_MAX_CHARS,
  validateBaggage,
  validateTicket,
  type BaggageFields,
  type FieldErrors,
  type TicketFields,
} from "@/lib/boardInExpress";
import SwipeDeck from "./SwipeDeck";

type Step = 1 | 2 | 3;
type Suggestion = { id: string; name: string };
type Result = { ticket: string; fullName: string; preferredCluster: string; email: string };

const DRAFT_KEY = "bx-draft-v1";
const TICKET_FIELDS = ["fullName", "studentId", "email", "phone", "batch", "department"];

const EMPTY_TICKET: TicketFields = {
  fullName: "",
  studentId: "",
  email: "",
  phone: "",
  batch: "",
  department: "",
};
const EMPTY_BAGGAGE: BaggageFields = {
  portfolioUrl: "",
  skills: [],
  otherSkill: "",
  linkedinUrl: "",
  fact: "",
  password: "",
};

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const STATIONS = [
  { step: 1, label: "Your Ticket", icon: Ticket },
  { step: 2, label: "Choose Your Route", icon: Route },
  { step: 3, label: "Baggage Check", icon: Luggage },
] as const;

function StationLine({ step }: { step: Step }) {
  return (
    <div className="relative mb-8">
      <div className="bx-track absolute left-[16.66%] right-[16.66%] top-5 h-1.5 rounded-full" aria-hidden="true">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-primary-light transition-[width] duration-500"
          style={{ width: `${((step - 1) / 2) * 100}%` }}
        />
      </div>
      <ol className="relative grid grid-cols-3" aria-label="Application progress">
      {STATIONS.map(({ step: s, label, icon: Icon }) => {
        const state = s < step ? "done" : s === step ? "current" : "next";
        return (
          <li
            key={s}
            className="relative flex flex-col items-center text-center"
            aria-current={state === "current" ? "step" : undefined}
          >
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition-colors ${
                state === "current"
                  ? "border-primary-light bg-primary text-white shadow-[var(--shadow-primary)]"
                  : state === "done"
                    ? "border-primary bg-primary text-white"
                    : "border-white/20 bg-ink text-on-dark-muted"
              }`}
            >
              {state === "done" ? (
                <Check className="h-5 w-5" aria-hidden="true" />
              ) : state === "current" ? (
                <TrainFront className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Icon className="h-5 w-5" aria-hidden="true" />
              )}
            </span>
            <span className="mt-2 text-micro font-semibold uppercase tracking-wider text-on-dark-muted">
              Platform {s}
            </span>
            <span
              className={`text-xs font-semibold sm:text-sm ${state === "next" ? "text-on-dark-muted" : "text-white"}`}
            >
              {label}
            </span>
          </li>
        );
      })}
      </ol>
    </div>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-white">
        {label}
        {optional ? (
          <span className="ml-1.5 font-normal text-on-dark-muted">(optional)</span>
        ) : (
          <span className="ml-0.5 text-red-300" aria-hidden="true">*</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-on-dark-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (id: string, error?: string, hint?: boolean) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

export default function BoardInExpressForm() {
  const [step, setStep] = useState<Step>(1);
  const [ticket, setTicket] = useState<TicketFields>(EMPTY_TICKET);
  const [order, setOrder] = useState<string[] | null>(null);
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, Swipe>>({});
  const [suggestion, setSuggestion] = useState<Suggestion[] | null>(null);
  const [suggestError, setSuggestError] = useState("");
  const [preferredCluster, setPreferredCluster] = useState("");
  const [baggage, setBaggage] = useState<BaggageFields>(EMPTY_BAGGAGE);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // Restore a draft (the file picker on some phones reloads the page) and
  // shuffle the cards once per applicant. Runs only in the browser.
  useEffect(() => {
    const ids = SWIPE_CARDS.map((c) => c.id);
    let restored = false;
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (
          Array.isArray(d.order) &&
          d.order.length === ids.length &&
          ids.every((id) => d.order.includes(id))
        ) {
          setOrder(d.order);
          setTicket({ ...EMPTY_TICKET, ...d.ticket });
          setAnswers(d.answers ?? {});
          setStarted(Boolean(d.started));
          setSuggestion(d.suggestion ?? null);
          setPreferredCluster(d.preferredCluster ?? "");
          setBaggage({ ...EMPTY_BAGGAGE, ...d.baggage, password: "" });
          if ([1, 2, 3].includes(d.step)) setStep(d.step);
          restored = true;
        }
      }
    } catch {
      // storage blocked or broken draft: start fresh
    }
    if (!restored) setOrder(shuffle(ids));
  }, []);

  useEffect(() => {
    if (!order || result) return;
    try {
      sessionStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({ step, ticket, order, answers, started, suggestion, preferredCluster, baggage: { ...baggage, password: "" } })
      );
    } catch {
      // ignore
    }
  }, [step, ticket, order, answers, started, suggestion, preferredCluster, baggage, result]);

  // Move focus and scroll to the top of the form when the platform changes.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    headingRef.current?.focus({ preventScroll: true });
  }, [step, result]);

  const cards = order
    ? order.map((id) => SWIPE_CARDS.find((c) => c.id === id)!).filter(Boolean)
    : [];
  const answeredCount = cards.filter((c) => answers[c.id]).length;
  const allAnswered = cards.length > 0 && answeredCount === cards.length;

  const fetchSuggestion = useCallback(async (a: Record<string, Swipe>) => {
    setSuggestError("");
    try {
      const res = await fetch("/api/boardin-express/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: a }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load your suggestion.");
      setSuggestion(data.suggested);
    } catch (e) {
      setSuggestError(e instanceof Error ? e.message : "Could not load your suggestion.");
    }
  }, []);

  useEffect(() => {
    if (allAnswered && !suggestion) fetchSuggestion(answers);
  }, [allAnswered, suggestion, answers, fetchSuggestion]);

  const onAnswer = useCallback((id: string, dir: Swipe) => {
    setAnswers((prev) => ({ ...prev, [id]: dir }));
  }, []);

  const onUndo = useCallback(() => {
    if (!order) return;
    setAnswers((prev) => {
      const last = [...order].reverse().find((id) => prev[id]);
      if (!last) return prev;
      const next = { ...prev };
      delete next[last];
      return next;
    });
  }, [order]);

  const setT = (k: keyof TicketFields, v: string) => {
    setTicket((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const setB = <K extends keyof BaggageFields>(k: K, v: BaggageFields[K]) => {
    setBaggage((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const toggleSkill = (skill: string) => {
    setBaggage((p) => {
      let skills = p.skills.includes(skill)
        ? p.skills.filter((s) => s !== skill)
        : [...p.skills, skill];
      // "N/A" cannot be combined with real skills.
      if (skill === "N/A" && skills.includes("N/A")) skills = ["N/A"];
      else if (skill !== "N/A") skills = skills.filter((s) => s !== "N/A");
      return { ...p, skills };
    });
    if (errors.skills) setErrors((e) => ({ ...e, skills: undefined }));
  };

  const pickFile = (file: File | undefined | null) => {
    if (!file) return;
    const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
    if (!isPdf) {
      setErrors((e) => ({ ...e, cv: "Only PDF files are allowed." }));
      return;
    }
    if (file.size > CV_MAX_BYTES) {
      setErrors((e) => ({
        ...e,
        cv: `This file is ${(file.size / 1024 / 1024).toFixed(2)} MB. Your CV must be smaller than 1 MB.`,
      }));
      return;
    }
    setCvFile(file);
    setErrors((e) => ({ ...e, cv: undefined }));
  };

  const goTicket = () => {
    const e = validateTicket(ticket);
    setErrors(e);
    if (Object.keys(e).length === 0) setStep(2);
    else document.getElementById(`bx-${Object.keys(e)[0]}`)?.focus();
  };

  const goBaggage = () => {
    if (!preferredCluster) {
      setErrors({ preferredCluster: "Choose the cluster you want to join." });
      return;
    }
    setErrors({});
    setStep(3);
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validateBaggage(baggage);
    if (!cvFile) e.cv = "Upload your CV (PDF, smaller than 1 MB).";
    setErrors(e);
    if (Object.keys(e).length > 0) {
      const first = Object.keys(e)[0];
      document.getElementById(`bx-${first}`)?.focus();
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      const body = new FormData();
      body.append(
        "data",
        JSON.stringify({ ...ticket, ...baggage, answers, preferredCluster })
      );
      body.append("cv", cvFile!);
      const res = await fetch("/api/boardin-express/register", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const fields: FieldErrors = data.fields ?? {};
        setErrors(fields);
        setSubmitError(data.error || "Something went wrong. Please try again.");
        if (Object.keys(fields).some((k) => TICKET_FIELDS.includes(k))) setStep(1);
        else if (fields.answers || fields.preferredCluster) setStep(2);
        return;
      }
      setResult({ ...data, email: ticket.email.trim() });
      try {
        sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        // ignore
      }
    } catch {
      setSubmitError("Network problem. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // ---------- Confirmation: the boarding pass ----------
  if (result) {
    return (
      <div ref={topRef} className="scroll-mt-28">
        <div className="bx-pass mx-auto max-w-lg overflow-hidden rounded-[var(--radius-2xl)] shadow-[var(--shadow-xl)]">
          <div className="bg-gradient-to-br from-primary to-secondary-light px-6 py-6 text-white sm:px-8">
            <div className="flex items-center justify-between">
              <span className="text-micro font-semibold uppercase tracking-[0.2em] text-white/80">
                Boarding pass
              </span>
              <TrainFront className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="mt-3 font-heading text-2xl font-extrabold outline-none sm:text-3xl"
            >
              You&apos;re on board!
            </h2>
            <p className="mt-1 text-sm text-white/85">
              Your registration for {BOARDIN_EXPRESS_NAME} {BOARDIN_EXPRESS_EDITION} is confirmed.
            </p>
          </div>
          <div className="bx-perforation" aria-hidden="true" />
          <dl className="grid grid-cols-2 gap-x-4 gap-y-5 bg-surface px-6 py-6 sm:px-8">
            <div className="col-span-2">
              <dt className="text-micro font-semibold uppercase tracking-wider text-subtle">Passenger</dt>
              <dd className="mt-0.5 font-heading text-lg font-bold text-heading">{result.fullName}</dd>
            </div>
            <div>
              <dt className="text-micro font-semibold uppercase tracking-wider text-subtle">Ticket no.</dt>
              <dd className="mt-0.5 font-mono text-base font-bold text-primary">{result.ticket}</dd>
            </div>
            <div>
              <dt className="text-micro font-semibold uppercase tracking-wider text-subtle">Class</dt>
              <dd className="mt-0.5 font-semibold text-heading">Express {BOARDIN_EXPRESS_EDITION}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-micro font-semibold uppercase tracking-wider text-subtle">Destination</dt>
              <dd className="mt-0.5 font-semibold text-heading">{result.preferredCluster}</dd>
            </div>
          </dl>
          <div className="border-t border-dashed border-border bg-surface-muted px-6 py-5 text-sm text-body sm:px-8">
            A confirmation email is on its way to <strong className="break-all">{result.email}</strong>.
            Check your spam folder if you can&apos;t find it. Next steps will reach you by email.
          </div>
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 px-6 font-semibold text-white transition-colors hover:bg-white/10"
          >
            Back to the website
          </Link>
        </div>
      </div>
    );
  }

  const factSentences = countSentences(baggage.fact);

  return (
    <div ref={topRef} className="scroll-mt-28">
      <StationLine step={step} />

      {submitError && (
        <div role="alert" className="mb-6 rounded-[var(--radius-lg)] border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {submitError}
        </div>
      )}

      {/* ---------- Platform 1: Your Ticket ---------- */}
      {step === 1 && (
        <section className="bx-panel" aria-labelledby="bx-step-title">
          <p className="text-micro font-semibold uppercase tracking-[0.2em] text-primary-light">Segment 01</p>
          <h2 id="bx-step-title" ref={headingRef} tabIndex={-1} className="mt-1 font-heading text-2xl font-bold text-white outline-none sm:text-3xl">
            Platform 1: Your Ticket
          </h2>
          <p className="mt-1 text-sm text-on-dark-muted">The basics, so we know who&apos;s boarding.</p>

          <form
            className="mt-6 grid gap-5 sm:grid-cols-2"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              goTicket();
            }}
          >
            <div className="sm:col-span-2">
              <Field id="bx-fullName" label="Your full name" error={errors.fullName}>
                <input id="bx-fullName" className="bx-input" autoComplete="name" value={ticket.fullName}
                  onChange={(e) => setT("fullName", e.target.value)} placeholder="e.g. Ahmed Rahman"
                  aria-invalid={!!errors.fullName} aria-describedby={describedBy("bx-fullName", errors.fullName)} />
              </Field>
            </div>
            <Field id="bx-studentId" label="Student ID" error={errors.studentId}>
              <input id="bx-studentId" className="bx-input" inputMode="numeric" value={ticket.studentId}
                onChange={(e) => setT("studentId", e.target.value.replace(/\D/g, ""))} placeholder="2625xxxxxxxx"
                aria-invalid={!!errors.studentId} aria-describedby={describedBy("bx-studentId", errors.studentId)} />
            </Field>
            <Field id="bx-email" label="Email" error={errors.email}>
              <input id="bx-email" type="email" className="bx-input" autoComplete="email" value={ticket.email}
                onChange={(e) => setT("email", e.target.value)} placeholder="ahmed@gmail.com"
                aria-invalid={!!errors.email} aria-describedby={describedBy("bx-email", errors.email)} />
            </Field>
            <Field id="bx-phone" label="Phone (WhatsApp preferred)" error={errors.phone}>
              <input id="bx-phone" type="tel" className="bx-input" autoComplete="tel" value={ticket.phone}
                onChange={(e) => setT("phone", e.target.value)} placeholder="01XXXXXXXXX"
                aria-invalid={!!errors.phone} aria-describedby={describedBy("bx-phone", errors.phone)} />
            </Field>
            <div>
              <span id="bx-batch-label" className="mb-1.5 block text-sm font-semibold text-white">
                Batch<span className="ml-0.5 text-red-300" aria-hidden="true">*</span>
              </span>
              <div role="radiogroup" aria-labelledby="bx-batch-label" className="grid grid-cols-2 gap-3">
                {BOARDIN_EXPRESS_BATCHES.map((b, i) => (
                  <label key={b} className={`bx-choice ${ticket.batch === b ? "bx-choice-on" : ""}`}>
                    <input id={i === 0 ? "bx-batch" : undefined} type="radio" name="batch" value={b} checked={ticket.batch === b}
                      onChange={() => setT("batch", b)} className="sr-only" />
                    {b}
                  </label>
                ))}
              </div>
              {errors.batch && <p role="alert" className="mt-1.5 text-sm text-red-300">{errors.batch}</p>}
            </div>
            <div className="sm:col-span-2">
              <Field id="bx-department" label="Department" error={errors.department}>
                <select id="bx-department" className="bx-input" value={ticket.department}
                  onChange={(e) => setT("department", e.target.value)}
                  aria-invalid={!!errors.department} aria-describedby={describedBy("bx-department", errors.department)}>
                  <option value="">Select your department</option>
                  {BOARDIN_EXPRESS_DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </Field>
            </div>
            <div className="flex justify-end sm:col-span-2">
              <button type="submit" className="bx-btn-primary">
                Next platform <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </form>
        </section>
      )}

      {/* ---------- Platform 2: Choose Your Route ---------- */}
      {step === 2 && (
        <section className="bx-panel" aria-labelledby="bx-step-title">
          <p className="text-micro font-semibold uppercase tracking-[0.2em] text-primary-light">Segment 02</p>
          <h2 id="bx-step-title" ref={headingRef} tabIndex={-1} className="mt-1 font-heading text-2xl font-bold text-white outline-none sm:text-3xl">
            Platform 2: Choose Your Route
          </h2>

          {!started ? (
            <div className="mt-6">
              <div className="rounded-[var(--radius-xl)] border border-primary-light/30 bg-primary/10 p-5 sm:p-6">
                <p className="text-micro font-semibold uppercase tracking-[0.2em] text-primary-light">Disclaimer</p>
                <p className="mt-2 text-base leading-relaxed text-white">{SWIPE_DISCLAIMER}</p>
                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 rounded-[var(--radius-md)] bg-white/5 px-3 py-3 text-on-dark-muted">
                    <ArrowLeft className="h-5 w-5 shrink-0 text-red-300" aria-hidden="true" />
                    <span><strong className="text-white">Left</strong>: nope, not me</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-[var(--radius-md)] bg-white/5 px-3 py-3 text-on-dark-muted">
                    <ArrowRight className="h-5 w-5 shrink-0 text-primary-light" aria-hidden="true" />
                    <span><strong className="text-white">Right</strong>: this is me</span>
                  </div>
                </div>
                <p className="mt-4 text-sm text-on-dark-muted">
                  {SWIPE_CARDS.length} quick cards. Go with your first instinct; there are no right or wrong answers.
                </p>
              </div>
              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <button type="button" onClick={() => setStep(1)} className="bx-btn-ghost">
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Back
                </button>
                <button type="button" onClick={() => setStarted(true)} className="bx-btn-primary">
                  Start the ride <TrainFront className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : !allAnswered ? (
            <div className="mt-6">
              <SwipeDeck cards={cards} answers={answers} onAnswer={onAnswer} onUndo={onUndo} />
            </div>
          ) : (
            <div className="mt-6">
              {/* Suggestion: names only, never a score */}
              <div className="rounded-[var(--radius-xl)] border border-primary-light/40 bg-gradient-to-br from-primary/25 to-primary/5 p-5 sm:p-6" aria-live="polite">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-micro font-semibold uppercase tracking-[0.2em] text-primary-light">Route suggestion</p>
                    {suggestion ? (
                      <p className="mt-1 text-base leading-relaxed text-white">
                        Based on your answers, we suggest you pick the{" "}
                        {suggestion.map((s, i) => (
                          <span key={s.id}>
                            {i > 0 && (i === suggestion.length - 1 ? " and " : ", ")}
                            <strong>{s.name}</strong>
                          </span>
                        ))}{" "}
                        {suggestion.length > 1 ? "clusters" : "cluster"}.
                      </p>
                    ) : suggestError ? (
                      <p className="mt-1 text-sm text-red-200">
                        {suggestError}{" "}
                        <button type="button" className="font-semibold underline" onClick={() => fetchSuggestion(answers)}>
                          Try again
                        </button>
                      </p>
                    ) : (
                      <p className="mt-1 flex items-center gap-2 text-white">
                        <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> Plotting your route...
                      </p>
                    )}
                    <p className="mt-2 text-xs text-on-dark-muted">It&apos;s only a suggestion. The choice below is yours.</p>
                  </div>
                </div>
              </div>

              <fieldset className="mt-6">
                <legend className="mb-3 text-sm font-semibold text-white">
                  Preferred cluster<span className="ml-0.5 text-red-300" aria-hidden="true">*</span>
                </legend>
                <div className="grid gap-3">
                  {BOARDIN_EXPRESS_CLUSTERS.map((c, i) => {
                    const on = preferredCluster === c.id;
                    const suggested = suggestion?.some((s) => s.id === c.id);
                    return (
                      <label key={c.id} className={`bx-choice justify-start gap-3 text-left ${on ? "bx-choice-on" : ""}`}>
                        <input id={i === 0 ? "bx-preferredCluster" : undefined} type="radio" name="cluster" value={c.id} checked={on}
                          onChange={() => {
                            setPreferredCluster(c.id);
                            setErrors((e) => ({ ...e, preferredCluster: undefined }));
                          }}
                          className="sr-only" />
                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${on ? "border-white bg-white" : "border-white/40"}`} aria-hidden="true">
                          {on && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
                        </span>
                        <span className="flex-1">{c.name}</span>
                        {suggested && (
                          <span className="shrink-0 rounded-full bg-primary-light/20 px-2 py-0.5 text-micro font-semibold uppercase tracking-wider text-primary-light">
                            Suggested
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
                {errors.preferredCluster && <p role="alert" className="mt-2 text-sm text-red-300">{errors.preferredCluster}</p>}
              </fieldset>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <button type="button" onClick={() => setStep(1)} className="bx-btn-ghost">
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Back
                </button>
                <button type="button" onClick={goBaggage} className="bx-btn-primary">
                  Next platform <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* ---------- Platform 3: Baggage Check ---------- */}
      {step === 3 && (
        <section className="bx-panel" aria-labelledby="bx-step-title">
          <p className="text-micro font-semibold uppercase tracking-[0.2em] text-primary-light">Segment 03</p>
          <h2 id="bx-step-title" ref={headingRef} tabIndex={-1} className="mt-1 font-heading text-2xl font-bold text-white outline-none sm:text-3xl">
            Platform 3: Baggage Check
          </h2>
          <p className="mt-1 text-sm text-on-dark-muted">Last stop before departure.</p>

          <form className="mt-6 grid gap-6" noValidate onSubmit={submit}>
            {/* CV */}
            <div>
              <span className="mb-1.5 block text-sm font-semibold text-white">
                CV upload<span className="ml-0.5 text-red-300" aria-hidden="true">*</span>
              </span>
              {cvFile ? (
                <div className="flex items-center gap-3 rounded-[var(--radius-lg)] border border-primary-light/50 bg-primary/15 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-primary text-white">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">{cvFile.name}</p>
                    <p className="text-xs text-on-dark-muted">{(cvFile.size / 1024).toFixed(0)} KB · ready to board</p>
                  </div>
                  <button type="button" onClick={() => setCvFile(null)} aria-label="Remove CV"
                    className="flex h-11 w-11 items-center justify-center rounded-full text-on-dark-muted hover:bg-white/10 hover:text-white">
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="bx-cv"
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={(e) => { e.preventDefault(); setDragOver(false); pickFile(e.dataTransfer.files?.[0]); }}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-[var(--radius-lg)] border-2 border-dashed px-4 py-8 text-center transition-colors ${
                    dragOver ? "border-primary-light bg-primary/15" : errors.cv ? "border-red-300/60 bg-white/5" : "border-white/20 bg-white/5 hover:border-primary-light/60"
                  }`}
                >
                  <CloudUpload className="h-8 w-8 text-primary-light" aria-hidden="true" />
                  <span className="mt-2 text-sm font-semibold text-white">Tap to choose your CV</span>
                  <span className="mt-0.5 text-xs text-on-dark-muted">PDF only, smaller than 1 MB</span>
                </label>
              )}
              <input id="bx-cv" type="file" accept="application/pdf,.pdf" className="sr-only"
                aria-describedby={errors.cv ? "bx-cv-error" : undefined}
                onChange={(e) => { pickFile(e.target.files?.[0]); e.target.value = ""; }} />
              {errors.cv && <p id="bx-cv-error" role="alert" className="mt-1.5 text-sm text-red-300">{errors.cv}</p>}
            </div>

            <Field id="bx-portfolioUrl" label="Portfolio or GitHub" optional hint="If you have one." error={errors.portfolioUrl}>
              <input id="bx-portfolioUrl" type="url" inputMode="url" className="bx-input" value={baggage.portfolioUrl}
                onChange={(e) => setB("portfolioUrl", e.target.value)} placeholder="https://github.com/yourname"
                aria-invalid={!!errors.portfolioUrl} aria-describedby={describedBy("bx-portfolioUrl", errors.portfolioUrl, true)} />
            </Field>

            <fieldset>
              <legend className="mb-1.5 text-sm font-semibold text-white">
                Skills<span className="ml-0.5 text-red-300" aria-hidden="true">*</span>
                <span className="ml-1.5 font-normal text-on-dark-muted">(pick all that apply)</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {BOARDIN_EXPRESS_SKILLS.map((s, i) => {
                  const on = baggage.skills.includes(s);
                  return (
                    <button key={s} id={i === 0 ? "bx-skills" : undefined} type="button" aria-pressed={on} onClick={() => toggleSkill(s)}
                      className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors ${
                        on ? "border-primary-light bg-primary text-white" : "border-white/20 bg-white/5 text-white hover:border-primary-light/60"
                      }`}>
                      {on && <Check className="h-4 w-4" aria-hidden="true" />}
                      {s}
                    </button>
                  );
                })}
              </div>
              {errors.skills && <p role="alert" className="mt-1.5 text-sm text-red-300">{errors.skills}</p>}
              {baggage.skills.includes("Other") && (
                <div className="mt-3">
                  <Field id="bx-otherSkill" label="Other skill(s)" error={errors.otherSkill}>
                    <input id="bx-otherSkill" className="bx-input" value={baggage.otherSkill} maxLength={200}
                      onChange={(e) => setB("otherSkill", e.target.value)} placeholder="Write it down"
                      aria-invalid={!!errors.otherSkill} aria-describedby={describedBy("bx-otherSkill", errors.otherSkill)} />
                  </Field>
                </div>
              )}
            </fieldset>

            <Field id="bx-linkedinUrl" label="LinkedIn link" optional error={errors.linkedinUrl}>
              <input id="bx-linkedinUrl" type="url" inputMode="url" className="bx-input" value={baggage.linkedinUrl}
                onChange={(e) => setB("linkedinUrl", e.target.value)} placeholder="https://linkedin.com/in/yourname"
                aria-invalid={!!errors.linkedinUrl} aria-describedby={describedBy("bx-linkedinUrl", errors.linkedinUrl)} />
            </Field>

            <Field id="bx-fact" label="A fact about you before departure" error={errors.fact}
              hint={`Write it in 3 to 5 sentences. ${factSentences} sentence${factSentences === 1 ? "" : "s"} so far.`}>
              <textarea id="bx-fact" rows={5} className="bx-input resize-y" value={baggage.fact} maxLength={FACT_MAX_CHARS}
                onChange={(e) => setB("fact", e.target.value)} placeholder="Something we wouldn't guess from your CV..."
                aria-invalid={!!errors.fact} aria-describedby={describedBy("bx-fact", errors.fact, true)} />
            </Field>

            <Field id="bx-password" label={`Type the word ${BOARDIN_EXPRESS_PASSWORD} here`} error={errors.password}>
              <div className="relative">
                <input id="bx-password" className="bx-input pr-11 font-mono uppercase tracking-[0.3em]" autoComplete="off" autoCapitalize="characters"
                  spellCheck={false} value={baggage.password} onChange={(e) => setB("password", e.target.value)}
                  aria-invalid={!!errors.password} aria-describedby={describedBy("bx-password", errors.password)} />
                {baggage.password.trim() === BOARDIN_EXPRESS_PASSWORD && (
                  <Check className="absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-emerald-300" aria-hidden="true" />
                )}
              </div>
            </Field>

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-between">
              <button type="button" onClick={() => setStep(2)} className="bx-btn-ghost" disabled={submitting}>
                <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Back
              </button>
              <button type="submit" disabled={submitting} className="bx-btn-primary bx-btn-board">
                {submitting ? (
                  <>
                    <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" /> Boarding...
                  </>
                ) : (
                  <>
                    Board NOW <TrainFront className="h-5 w-5" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
