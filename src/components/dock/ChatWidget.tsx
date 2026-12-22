"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { serviceList, site } from "@/content/site";
import { ICON } from "@/components/ui/Logo";
import { EMAIL_RE, mailtoFor, sendEnquiry, type Enquiry } from "@/lib/enquiry";

const EASE = [0.16, 1, 0.3, 1] as const;
const SERVICES = [...serviceList.map((s) => s.title), "Other / not sure"];

type Step = "service" | "message" | "name" | "email" | "sending" | "done";
type Msg = { id: number; from: "bot" | "user"; text: string };

const firstName = (n: string) => n.trim().split(/\s+/)[0] ?? n;

function BotAvatar() {
  return (
    <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full border border-signal/30 bg-ink-800">
      <svg viewBox="0 0 94 100" className="h-3.5 w-3.5"><path d={ICON} fill="#3aa0d1" /></svg>
    </span>
  );
}

/** Guided chat: pick a service, describe the need, leave a name and email. Sent by email via the PHP endpoint. */
export function ChatWidget() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [nudge, setNudge] = useState(false);
  const opened = useRef(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [step, setStep] = useState<Step>("service");
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [failed, setFailed] = useState<null | "error" | "rate">(null);
  const [unsent, setUnsent] = useState<Enquiry | null>(null);
  const data = useRef<Partial<Enquiry>>({});
  const honeypot = useRef<HTMLInputElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const nextId = useRef(0);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement & HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const push = (from: Msg["from"], text: string) => setMsgs((m) => [...m, { id: nextId.current++, from, text }]);

  // Bot "types" for a moment before each message.
  const say = useCallback(
    (texts: string[], then?: () => void) => {
      setTyping(true);
      texts.forEach((t, i) => {
        timers.current.push(
          setTimeout(() => {
            push("bot", t);
            if (i === texts.length - 1) {
              setTyping(false);
              then?.();
            }
          }, (reduce ? 150 : 650) * (i + 1)),
        );
      });
    },
    [reduce],
  );

  const start = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    data.current = {};
    setMsgs([]);
    setInput("");
    setFailed(null);
    setUnsent(null);
    setStep("service");
    say(["Hi, welcome to EsseTech Secure.", "Which service can we help you with?"]);
  }, [say]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // A small "Need help?" hint, once per visit, a few seconds after load.
  useEffect(() => {
    if (sessionStorage.getItem("chat-nudged")) return;
    const show = setTimeout(() => {
      if (opened.current) return;
      setNudge(true);
      sessionStorage.setItem("chat-nudged", "1");
    }, 6000);
    const hide = setTimeout(() => setNudge(false), 16000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  const toggle = () => {
    setNudge(false);
    opened.current = true;
    setOpen((o) => {
      if (!o && msgs.length === 0) start();
      return !o;
    });
  };

  // Keep the newest message in view; focus the composer when it is shown.
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [msgs, typing, reduce]);
  useEffect(() => {
    if (open && !typing && (step === "message" || step === "name" || step === "email")) inputRef.current?.focus();
    if (open && !typing && step === "service") panelRef.current?.querySelector<HTMLButtonElement>("[data-chip]")?.focus();
  }, [open, typing, step]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send() {
    setStep("sending");
    setTyping(true);
    const e = { ...data.current, source: "chat" } as Enquiry;
    const r = await sendEnquiry(e, honeypot.current?.value ?? "");
    setTyping(false);
    if (r === "sent") {
      setStep("done");
      push("bot", `Thank you, ${firstName(e.name)}! Your message has been sent to our team. We'll reply to ${e.email}.`);
    } else if (r === "mailto") {
      setStep("done");
      push("bot", `Your email app should open with your message ready to send to ${site.email}.`);
    } else {
      setStep("email");
      setFailed(r);
      setUnsent(e);
      push(
        "bot",
        r === "rate"
          ? `You've sent several messages in a short time. Please try again in a few minutes, or call us on ${site.phone}.`
          : `Sorry, we couldn't send that right now. You can try again, email us at ${site.email} or call ${site.phone}.`,
      );
    }
  }

  function pickService(s: string) {
    data.current.service = s;
    push("user", s);
    setStep("message");
    say(["Got it. Briefly tell us what you need help with."]);
  }

  function submit(ev?: React.FormEvent) {
    ev?.preventDefault();
    const v = input.trim();
    if (!v || typing) return;
    if (step === "message") {
      data.current.message = v;
      push("user", v);
      setInput("");
      setStep("name");
      say(["Thanks. What's your name?"]);
    } else if (step === "name") {
      data.current.name = v.slice(0, 100);
      push("user", v);
      setInput("");
      setStep("email");
      say([`Nice to meet you, ${firstName(v)}. What email should we reply to?`]);
    } else if (step === "email") {
      push("user", v);
      setInput("");
      if (!EMAIL_RE.test(v)) {
        say(["That email doesn't look right. Could you check it?"]);
        return;
      }
      data.current.email = v;
      setFailed(null);
      void send();
    }
  }

  const composer = step === "message" || step === "name" || step === "email";
  const placeholder = step === "message" ? "Type your message…" : step === "name" ? "Your name" : "you@company.com";

  return (
    <>
      <AnimatePresence>
        {nudge && !open && (
          <motion.button
            type="button"
            onClick={toggle}
            initial={{ opacity: 0, x: 10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 6 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="pointer-events-auto absolute bottom-1.5 right-[4.25rem] w-max max-w-[min(15rem,calc(100vw-6rem))] rounded-2xl rounded-br-md border border-white/10 bg-ink-800/95 px-4 py-3 text-left text-sm text-white shadow-[0_20px_50px_-15px_rgb(0_0_0/0.8)] backdrop-blur"
          >
            Need help with security? <span className="text-signal-soft">Chat with us</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="chat-panel"
            role="dialog"
            aria-labelledby="chat-title"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.35, ease: EASE }}
            style={{ transformOrigin: "bottom right" }}
            className="pointer-events-auto fixed inset-x-3 bottom-[5.25rem] flex max-h-[min(560px,calc(100dvh-7rem))] flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900/95 shadow-[0_40px_100px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl sm:absolute sm:inset-x-auto sm:bottom-[4.5rem] sm:right-0 sm:h-[540px] sm:w-[370px]"
          >
            {/* header */}
            <div className="relative flex items-center gap-3 border-b border-white/[0.07] px-5 py-4">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/70 to-transparent" />
              <span className="relative grid size-10 place-items-center rounded-full border border-signal/30 bg-ink-800">
                <svg viewBox="0 0 94 100" className="h-5 w-5" aria-hidden="true"><path d={ICON} fill="#3aa0d1" /></svg>
                <span aria-hidden="true" className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-ink-900 bg-signal" />
              </span>
              <div className="min-w-0 flex-1">
                <p id="chat-title" className="font-display text-[15px] font-medium text-white">{site.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-fog">We reply by email</p>
              </div>
              <button type="button" onClick={start} aria-label="Start over" title="Start over" className="grid size-8 place-items-center rounded-full text-fog transition hover:bg-white/5 hover:text-white">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4M2.5 2.5V5h2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" onClick={() => { setOpen(false); launcherRef.current?.focus(); }} aria-label="Close chat" className="grid size-8 place-items-center rounded-full text-fog transition hover:bg-white/5 hover:text-white">
                <svg width="13" height="13" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </button>
            </div>

            {/* conversation */}
            <div ref={logRef} role="log" aria-live="polite" data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-5">
              {msgs.map((m) => (
                <motion.div
                  key={m.id}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className={`flex items-end gap-2 ${m.from === "user" ? "justify-end" : ""}`}
                >
                  {m.from === "bot" && <BotAvatar />}
                  <p
                    className={`max-w-[80%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed ${
                      m.from === "bot" ? "rounded-bl-md bg-white/[0.06] text-white/90" : "rounded-br-md bg-signal text-ink-950"
                    }`}
                  >
                    <span className="sr-only">{m.from === "bot" ? "EsseTech: " : "You: "}</span>
                    {m.text}
                  </p>
                </motion.div>
              ))}

              {typing && (
                <div className="flex items-end gap-2" aria-label="EsseTech is typing">
                  <BotAvatar />
                  <span className="flex gap-1 rounded-2xl rounded-bl-md bg-white/[0.06] px-3.5 py-3.5">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="size-1.5 animate-bounce rounded-full bg-signal-soft/80" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </span>
                </div>
              )}

              {step === "service" && !typing && (
                <div className="flex flex-wrap gap-2 pl-9" role="group" aria-label="Choose a service">
                  {SERVICES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      data-chip
                      onClick={() => pickService(s)}
                      className="rounded-full border border-signal/30 bg-signal/[0.06] px-3 py-1.5 text-left text-[13px] text-signal-soft transition hover:border-signal hover:bg-signal hover:text-ink-950"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {step === "email" && failed === "error" && !typing && unsent && (
                <div className="flex flex-wrap gap-2 pl-9">
                  <button type="button" onClick={() => void send()} className="rounded-full border border-signal/40 px-3 py-1.5 text-[13px] text-signal-soft hover:bg-signal hover:text-ink-950">Try again</button>
                  <a href={mailtoFor(unsent)} className="rounded-full border border-white/15 px-3 py-1.5 text-[13px] text-white/80 hover:border-white/40">Send by email app</a>
                </div>
              )}

              {step === "done" && (
                <div className="pl-9">
                  <button type="button" onClick={start} className="rounded-full border border-white/15 px-3 py-1.5 text-[13px] text-white/80 transition hover:border-signal hover:text-white">
                    Start a new message
                  </button>
                </div>
              )}
            </div>

            {/* composer */}
            <form onSubmit={submit} className="border-t border-white/[0.07] p-3">
              <input ref={honeypot} type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <div className={`flex items-end gap-2 rounded-2xl border bg-white/[0.03] p-1.5 pl-3.5 transition-colors ${composer ? "border-white/10 focus-within:border-signal/60" : "border-white/5 opacity-50"}`}>
                <label htmlFor="chat-input" className="sr-only">{composer ? placeholder : "Message"}</label>
                {step === "message" ? (
                  <textarea
                    id="chat-input"
                    ref={inputRef}
                    rows={1}
                    value={input}
                    maxLength={4000}
                    disabled={typing}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        submit();
                      }
                    }}
                    placeholder={placeholder}
                    className="max-h-28 min-h-9 flex-1 resize-none bg-transparent py-2 text-[14px] text-white outline-none placeholder:text-fog [field-sizing:content]"
                  />
                ) : (
                  <input
                    id="chat-input"
                    ref={inputRef}
                    type={step === "email" ? "email" : "text"}
                    autoComplete={step === "email" ? "email" : step === "name" ? "name" : "off"}
                    value={input}
                    maxLength={step === "email" ? 160 : 100}
                    disabled={!composer || typing}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={composer ? placeholder : step === "service" ? "Choose a service above" : ""}
                    className="h-9 flex-1 bg-transparent text-[14px] text-white outline-none placeholder:text-fog disabled:cursor-not-allowed"
                  />
                )}
                <button
                  type="submit"
                  disabled={!composer || typing || !input.trim()}
                  aria-label="Send"
                  className="grid size-9 shrink-0 place-items-center rounded-xl bg-signal text-ink-950 transition hover:bg-signal-soft disabled:bg-white/10 disabled:text-white/30"
                >
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* launcher */}
      <button
        ref={launcherRef}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? "Close chat" : "Chat with us"}
        className="group pointer-events-auto relative grid size-14 place-items-center rounded-full bg-gradient-to-br from-signal-soft via-signal to-signal-deep text-ink-950 shadow-[0_14px_40px_-10px_rgb(58_160_209/0.7)] transition-transform duration-300 hover:scale-105"
      >
        {!open && !reduce && <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-signal/30 [animation-duration:2.6s]" />}
        <AnimatePresence initial={false} mode="wait">
          {open ? (
            <motion.svg key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} width="18" height="18" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </motion.svg>
          ) : (
            <motion.svg key="c" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A1.5 1.5 0 0 1 4 14.5v-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              <circle cx="8.5" cy="9.5" r="1.1" fill="currentColor" /><circle cx="12" cy="9.5" r="1.1" fill="currentColor" /><circle cx="15.5" cy="9.5" r="1.1" fill="currentColor" />
            </motion.svg>
          )}
        </AnimatePresence>
      </button>
    </>
  );
}
