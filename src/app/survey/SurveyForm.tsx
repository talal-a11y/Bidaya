"use client";
// The survey itself: two tap questions, two one-line answers, an optional contact block. One screen, one send.
import { useEffect, useRef, useState } from "react";
import type { surveyCopy } from "@/lib/survey";
import s from "./survey.module.css";

type Copy = typeof surveyCopy;

function Choice({ name, label, options, value, onChange }: { name: string; label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className={s.field}>
      <legend className={s.label}>{label}</legend>
      <div className={s.options}>
        {options.map((o) => (
          <label key={o} className={`${s.option} ${value === o ? s.on : ""}`}>
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function SurveyForm({ copy }: { copy: Copy }) {
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);
  const [stage, setStage] = useState("");
  const [aiUse, setAiUse] = useState("");
  const [blocker, setBlocker] = useState("");
  const [wish, setWish] = useState("");
  const [firstName, setFirstName] = useState("");
  const [contact, setContact] = useState("");
  const [consent, setConsent] = useState(false);
  const [hp, setHp] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    if (!stage && !aiUse && !blocker.trim() && !wish.trim()) { setError(copy.needOne); return; }
    setError(""); setState("sending");
    try {
      const res = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage, aiUse, blocker, wish, firstName, contact, consent, hp, t: Math.max(Date.now() - started.current, 0) }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("done");
      window.scrollTo({ top: 0 });
    } catch {
      setState("idle"); setError(copy.failed);
    }
  }

  return (
    <main id="main" className={s.page}>
      <div className={s.arch}>
        <header className={s.head}>
          <p className={s.ar} lang="ar" dir="rtl">{copy.series.ar}</p>
          <p className={s.series}>{copy.series.en}</p>
          <p className={s.line}>{copy.series.line}</p>
        </header>
        <hr className={s.rule} />
        {state === "done" ? (
          <section className={s.thanks} aria-live="polite">
            <h1 className={s.title}>{copy.thanks.title}</h1>
            <p className={s.intro}>{copy.thanks.body}</p>
          </section>
        ) : (
          <form className={s.form} onSubmit={send} noValidate>
            <h1 className={s.title}>{copy.title}</h1>
            <p className={s.intro}>{copy.intro}</p>
            <Choice name="stage" label={copy.stage.label} options={copy.stage.options} value={stage} onChange={setStage} />
            <Choice name="aiUse" label={copy.aiUse.label} options={copy.aiUse.options} value={aiUse} onChange={setAiUse} />
            <div className={s.field}>
              <label className={s.label} htmlFor="blocker">{copy.blocker.label}</label>
              <textarea id="blocker" className={s.input} rows={2} maxLength={240} value={blocker} onChange={(e) => setBlocker(e.target.value)} placeholder={copy.blocker.hint} />
            </div>
            <div className={s.field}>
              <label className={s.label} htmlFor="wish">{copy.wish.label}</label>
              <textarea id="wish" className={s.input} rows={2} maxLength={240} value={wish} onChange={(e) => setWish(e.target.value)} placeholder={copy.wish.hint} />
            </div>
            <fieldset className={`${s.field} ${s.contact}`}>
              <legend className={s.label}>{copy.contact.label}</legend>
              <p className={s.hint}>{copy.contact.hint}</p>
              <label className={s.small} htmlFor="firstName">{copy.contact.name}</label>
              <input id="firstName" className={s.input} type="text" autoComplete="given-name" maxLength={80} value={firstName} onChange={(e) => setFirstName(e.target.value)} />
              <label className={s.small} htmlFor="contact">{copy.contact.contact}</label>
              <input id="contact" className={s.input} type="text" autoComplete="email" autoCapitalize="none" maxLength={160} value={contact} onChange={(e) => setContact(e.target.value)} />
              <label className={s.check}>
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>{copy.contact.consent}</span>
              </label>
            </fieldset>
            <div className={s.trap} aria-hidden="true">
              <label>Leave this empty<input type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
            </div>
            <p className={s.error} role="alert">{error}</p>
            <button className={s.send} type="submit" disabled={state === "sending"}>{state === "sending" ? copy.sending : copy.send}</button>
            <p className={s.privacy}>{copy.privacy}</p>
          </form>
        )}
      </div>
      <p className={s.partners}>{copy.series.partners}</p>
    </main>
  );
}
