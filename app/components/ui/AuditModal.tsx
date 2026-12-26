"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import type { AuditFinding, AuditResult } from "../../lib/audit";

type ModalState = "form" | "loading" | "result" | "error";

const STAGES = [
    "Loading your homepage",
    "Measuring response time",
    "Checking mobile setup",
    "Reviewing search signals",
    "Checking how customers reach you",
    "Scoring the results",
];

const statusStyles: Record<AuditFinding["status"], { dot: string; label: string; icon: string }> = {
    fail: { dot: "bg-rose-400", label: "Needs fixing", icon: "✕" },
    warn: { dot: "bg-amber-400", label: "Could be better", icon: "!" },
    pass: { dot: "bg-emerald-400", label: "Passing", icon: "✓" },
};

const ScoreRing = ({ score }: { score: number }) => {
    const radius = 46;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;
    const color = score >= 70 ? "#34d399" : score >= 50 ? "#fbbf24" : "#fb7185";

    return (
        <div className="relative h-28 w-28 shrink-0">
            <svg viewBox="0 0 110 110" className="h-full w-full -rotate-90">
                <circle
                    cx="55"
                    cy="55"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="8"
                />
                <motion.circle
                    cx="55"
                    cy="55"
                    r={radius}
                    fill="none"
                    stroke={color}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1, ease: "easeOut" }}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[28px] leading-none font-bold text-white">{score}</span>
                <span className="text-secondary mt-1 text-[11px] tracking-wide uppercase">
                    of 100
                </span>
            </div>
        </div>
    );
};

const AuditModal = () => {
    const [open, setOpen] = useState(false);
    const [state, setState] = useState<ModalState>("form");
    const [url, setUrl] = useState("");
    const [business, setBusiness] = useState("");
    const [error, setError] = useState("");
    const [result, setResult] = useState<AuditResult | null>(null);
    const [stage, setStage] = useState(0);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const abortRef = useRef<AbortController | null>(null);
    const lastFocused = useRef<Element | null>(null);

    const close = useCallback(() => {
        abortRef.current?.abort();
        setOpen(false);
        setState("form");
        setError("");
        setResult(null);
        setStage(0);
    }, []);

    const openModal = useCallback(() => {
        lastFocused.current = document.activeElement;
        setOpen(true);
        setState("form");
        setError("");
        setResult(null);
    }, []);

    useEffect(() => {
        const onDocumentClick = (event: MouseEvent) => {
            const target = event.target as HTMLElement | null;
            const trigger = target?.closest?.("[data-audit-open]");
            if (!trigger) return;
            event.preventDefault();
            openModal();
        };

        document.addEventListener("click", onDocumentClick);
        return () => document.removeEventListener("click", onDocumentClick);
    }, [openModal]);

    useEffect(() => {
        if (!open) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") close();
        };
        document.addEventListener("keydown", onKeyDown);

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.body.classList.add("audit-modal-open");
        const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 80);

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = previousOverflow;
            document.body.classList.remove("audit-modal-open");
            window.clearTimeout(focusTimer);
            (lastFocused.current as HTMLElement | null)?.focus?.();
        };
    }, [open, close]);

    useEffect(() => {
        if (state !== "loading") return;
        const interval = window.setInterval(() => {
            setStage((current) => (current + 1) % STAGES.length);
        }, 1500);
        return () => window.clearInterval(interval);
    }, [state]);

    const submit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!url.trim()) {
            setError("Enter your website address first.");
            return;
        }

        setError("");
        setState("loading");
        setStage(0);

        const controller = new AbortController();
        abortRef.current = controller;

        try {
            const response = await fetch("/api/audit", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ url, business }),
                signal: controller.signal,
            });

            const payload = await response.json();

            if (!response.ok) {
                setError(payload?.error ?? "I could not run that audit. Try again.");
                setState("error");
                return;
            }

            setResult(payload as AuditResult);
            setState("result");
        } catch (thrown) {
            if (thrown instanceof DOMException && thrown.name === "AbortError") return;
            setError("I could not reach the audit service. Check your connection and try again.");
            setState("error");
        }
    };

    const reset = () => {
        setState("form");
        setResult(null);
        setError("");
    };

    const reportMailto = result
        ? `mailto:me@findmak.com?subject=${encodeURIComponent(
              `Audit results for ${result.finalUrl}`
          )}&body=${encodeURIComponent(
              `I ran the Findmak audit on ${result.finalUrl}.\n\nScore: ${result.score}/100 (${result.grade}).\n\n${result.findings
                  .filter((finding) => finding.status !== "pass")
                  .map((finding) => `- ${finding.label}: ${finding.detail}`)
                  .join("\n")}\n\nI'd like to talk about fixing these.`
          )}`
        : "mailto:me@findmak.com";

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    key="audit-modal"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-100 flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm sm:items-center"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) close();
                    }}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="audit-modal-title"
                        initial={{ opacity: 0, y: 24, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 16, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="bg-primary border-secondary/25 relative my-8 w-full max-w-2xl rounded-2xl border p-6 shadow-2xl sm:p-8"
                    >
                        <button
                            type="button"
                            onClick={close}
                            aria-label="Close audit"
                            className="text-secondary hover:text-white absolute top-4 right-4 rounded-lg p-2 transition-colors"
                        >
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                className="h-5 w-5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            >
                                <path d="M6 6l12 12M18 6L6 18" />
                            </svg>
                        </button>

                        {state === "form" && (
                            <div>
                                <p className="text-[#F97316] text-[12px] font-semibold tracking-[0.18em] uppercase">
                                    Free website audit
                                </p>
                                <h2
                                    id="audit-modal-title"
                                    className="mt-3 pr-10 text-[26px] leading-tight font-bold text-white sm:text-[30px]"
                                >
                                    See what your site is costing you.
                                </h2>
                                <p className="text-secondary mt-3 text-[15px] leading-7">
                                    I run 16 checks against your live site: speed, mobile setup,
                                    search signals, and whether visitors can actually reach you.
                                    It takes about ten seconds and nothing is stored.
                                </p>

                                <form onSubmit={submit} className="mt-7 flex flex-col gap-5">
                                    <label className="flex flex-col gap-2">
                                        <span className="text-[14px] font-medium text-white">
                                            Your website
                                        </span>
                                        <input
                                            ref={inputRef}
                                            type="text"
                                            value={url}
                                            onChange={(event) => setUrl(event.target.value)}
                                            placeholder="yourbusiness.com"
                                            autoComplete="url"
                                            inputMode="url"
                                            className="bg-tertiary border-secondary/30 focus:border-[#F97316] rounded-lg border px-4 py-3 text-[15px] text-white outline-none transition-colors placeholder:text-[#6b6885]"
                                        />
                                    </label>

                                    <label className="flex flex-col gap-2">
                                        <span className="text-[14px] font-medium text-white">
                                            Business name{" "}
                                            <span className="text-secondary font-normal">
                                                (optional)
                                            </span>
                                        </span>
                                        <input
                                            type="text"
                                            value={business}
                                            onChange={(event) => setBusiness(event.target.value)}
                                            placeholder="Jazzy Cleaning Services"
                                            autoComplete="organization"
                                            className="bg-tertiary border-secondary/30 focus:border-[#F97316] rounded-lg border px-4 py-3 text-[15px] text-white outline-none transition-colors placeholder:text-[#6b6885]"
                                        />
                                    </label>

                                    {error && (
                                        <p className="text-[14px] text-rose-400" role="alert">
                                            {error}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        className="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-[#F97316] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                                    >
                                        Run my free audit
                                    </button>

                                    <p className="text-secondary text-[13px] leading-6">
                                        No website yet?{" "}
                                        <a
                                            href="#contact"
                                            onClick={close}
                                            className="text-[#F97316] underline underline-offset-4 hover:no-underline"
                                        >
                                            Tell me what you do
                                        </a>{" "}
                                        and I will tell you what one would take.
                                    </p>
                                </form>
                            </div>
                        )}

                        {state === "loading" && (
                            <div
                                className="flex min-h-80 flex-col items-center justify-center py-10 text-center"
                                aria-live="polite"
                            >
                                <div className="relative h-16 w-16">
                                    <div className="border-secondary/20 absolute inset-0 rounded-full border-4" />
                                    <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-[#F97316]" />
                                </div>
                                <p
                                    id="audit-modal-title"
                                    className="mt-8 text-[20px] font-semibold text-white"
                                >
                                    Auditing {url || "your site"}
                                </p>
                                <AnimatePresence mode="wait">
                                    <motion.p
                                        key={stage}
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -6 }}
                                        transition={{ duration: 0.25 }}
                                        className="text-secondary mt-3 text-[15px]"
                                    >
                                        {STAGES[stage]}…
                                    </motion.p>
                                </AnimatePresence>
                                <div className="bg-tertiary mt-8 h-1.5 w-full max-w-sm overflow-hidden rounded-full">
                                    <motion.div
                                        className="h-full rounded-full bg-[#F97316]"
                                        initial={{ width: "6%" }}
                                        animate={{ width: "92%" }}
                                        transition={{ duration: 9, ease: "easeOut" }}
                                    />
                                </div>
                                <p className="text-secondary mt-6 max-w-sm text-[13px] leading-6">
                                    Keep this open. I am loading your live site from my server, which
                                    can take a few seconds on slower hosts.
                                </p>
                            </div>
                        )}

                        {state === "error" && (
                            <div className="flex min-h-60 flex-col items-start justify-center py-6">
                                <h2
                                    id="audit-modal-title"
                                    className="text-[24px] font-bold text-white"
                                >
                                    That audit did not run
                                </h2>
                                <p className="text-secondary mt-3 text-[15px] leading-7" role="alert">
                                    {error}
                                </p>
                                <div className="mt-7 flex flex-wrap gap-3">
                                    <button
                                        type="button"
                                        onClick={reset}
                                        className="rounded-lg bg-[#F97316] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                                    >
                                        Try another address
                                    </button>
                                    <a
                                        href="#contact"
                                        onClick={close}
                                        className="border-secondary hover:bg-tertiary rounded-lg border px-5 py-3 text-sm font-semibold text-white transition-colors"
                                    >
                                        Just contact me
                                    </a>
                                </div>
                            </div>
                        )}

                        {state === "result" && result && (
                            <div>
                                <p className="text-[#F97316] text-[12px] font-semibold tracking-[0.18em] uppercase">
                                    Audit complete
                                </p>
                                <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
                                    <ScoreRing score={result.score} />
                                    <div>
                                        <h2
                                            id="audit-modal-title"
                                            className="text-[22px] leading-tight font-bold text-white"
                                        >
                                            {result.grade}
                                        </h2>
                                        <p className="text-secondary mt-2 text-[14px] leading-6 break-words">
                                            {result.finalUrl.replace(/^https?:\/\//, "")}
                                        </p>
                                        <p className="text-secondary mt-1 text-[14px]">
                                            {result.summary}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-5">
                                    {result.categories.map((category) => (
                                        <div key={category.name} className="bg-tertiary rounded-lg p-3">
                                            <p className="text-secondary text-[11px] tracking-wide uppercase">
                                                {category.name}
                                            </p>
                                            <p className="mt-1 text-[18px] font-bold text-white">
                                                {category.score}
                                            </p>
                                            <div className="bg-black-100 mt-2 h-1 overflow-hidden rounded-full">
                                                <div
                                                    className="h-full rounded-full bg-[#F97316]"
                                                    style={{ width: `${category.score}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-7 pr-1 sm:max-h-72 sm:overflow-y-auto">
                                    <ul className="flex flex-col gap-4">
                                        {result.findings.map((finding) => {
                                            const style = statusStyles[finding.status];
                                            return (
                                                <li key={finding.id} className="flex gap-3">
                                                    <span
                                                        aria-hidden="true"
                                                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-black ${style.dot}`}
                                                    >
                                                        {style.icon}
                                                    </span>
                                                    <div>
                                                        <p className="text-[14px] font-semibold text-white">
                                                            {finding.label}
                                                            <span className="text-secondary ml-2 text-[12px] font-normal">
                                                                {style.label}
                                                            </span>
                                                        </p>
                                                        <p className="text-secondary mt-1 text-[13px] leading-6">
                                                            {finding.detail}
                                                        </p>
                                                    </div>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>

                                <div className="border-secondary/20 mt-7 flex flex-wrap gap-3 border-t pt-6">
                                    <a
                                        href="#contact"
                                        onClick={close}
                                        className="rounded-lg bg-[#F97316] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                                    >
                                        Fix these with me
                                    </a>
                                    <a
                                        href={reportMailto}
                                        className="border-secondary hover:bg-tertiary rounded-lg border px-5 py-3 text-sm font-semibold text-white transition-colors"
                                    >
                                        Email me this report
                                    </a>
                                    <button
                                        type="button"
                                        onClick={reset}
                                        className="text-secondary hover:text-white px-2 py-3 text-sm font-medium transition-colors"
                                    >
                                        Audit another site
                                    </button>
                                </div>

                                <p className="text-secondary mt-4 text-[12px] leading-5">
                                    This is an automated first pass based on your public homepage,
                                    not a full technical or Lighthouse report.
                                </p>
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default AuditModal;
