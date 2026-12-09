"use client";
// The survey itself: three tap questions, two one-line answers, then name and email (required) and an
// optional phone number (none of them shown on the screen, except the name of someone who ticks the on-stage box). One screen, one send; then on to the slides and the questions page.
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { surveyCopy } from "@/lib/survey";
import Shell from "./Shell";
import s from "./survey.module.css";

type Copy = typeof surveyCopy;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function Choice({ name, label, hint, options, value, onChange }: { name: string; label: string; hint?: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className={s.field}>
      <legend className={s.label}>{label}</legend>
      {hint && <p className={s.hint}>{hint}</p>}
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
  const router = useRouter();
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);
  const [stage, setStage] = useState("");
  const [build, setBuild] = useState("");
  const [aiUse, setAiUse] = useState("");
  const [blocker, setBlocker] = useState("");
  const [wish, setWish] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [onStage, setOnStage] = useState(false);
  const [hp, setHp] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (!name.trim() || !EMAIL.test(email.trim())) { setError(copy.needContact); return; }
    if (!stage && !build && !aiUse && !blocker.trim() && !wish.trim()) { setError(copy.needOne); return; }
    setError(""); setSending(true);
    try {
      const res = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage, build, aiUse, blocker, wish, name, email, phone, consent, onStage, hp, t: Math.max(Date.now() - started.current, 0) }),
      });
      if (!res.ok) throw new Error(String(res.status));
      try { localStorage.setItem("bwb-name", name.trim()); localStorage.setItem("bwb-done", "1"); } catch { /* private mode: the next page still works */ }
      router.push("/survey/next");
    } catch {
      setSending(false); setError(copy.failed);
    }
  }

  return (
    <Shell copy={copy}>
      <form className={s.form} onSubmit={send} noValidate>
        <h1 className={s.title}>{copy.title}</h1>
        <p className={s.intro}>{copy.intro}</p>
        <Choice name="stage" label={copy.stage.label} options={copy.stage.options} value={stage} onChange={setStage} />
        <Choice name="build" label={copy.build.label} options={copy.build.options} value={build} onChange={setBuild} />
        <Choice name="aiUse" label={copy.aiUse.label} hint={copy.aiUse.hint} options={copy.aiUse.options} value={aiUse} onChange={setAiUse} />
        <div className={s.field}>
          <label className={s.label} htmlFor="blocker">{copy.blocker.label}</label>
          <textarea id="blocker" className={s.input} rows={2} maxLength={240} value={blocker} onChange={(e) => setBlocker(e.target.value)} placeholder={copy.blocker.hint} />
          <label className={s.check}>
            <input type="checkbox" checked={onStage} onChange={(e) => setOnStage(e.target.checked)} />
            <span>{copy.blocker.stage}</span>
          </label>
        </div>
        <div className={s.field}>
          <label className={s.label} htmlFor="wish">{copy.wish.label}</label>
          <textarea id="wish" className={s.input} rows={2} maxLength={240} value={wish} onChange={(e) => setWish(e.target.value)} placeholder={copy.wish.hint} />
        </div>
        <fieldset className={`${s.field} ${s.contact}`}>
          <legend className={s.label}>{copy.contact.label}</legend>
          <p className={s.hint}>{copy.contact.hint}</p>
          <label className={s.small} htmlFor="name">{copy.contact.name}</label>
          <input id="name" className={s.input} type="text" autoComplete="name" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
          <label className={s.small} htmlFor="email">{copy.contact.email}</label>
          <input id="email" className={s.input} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" required maxLength={160} value={email} onChange={(e) => setEmail(e.target.value)} />
          <label className={s.small} htmlFor="phone">{copy.contact.phone}</label>
          <input id="phone" className={s.input} type="tel" inputMode="tel" autoComplete="tel" maxLength={30} value={phone} onChange={(e) => setPhone(e.target.value)} />
          <label className={s.check}>
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>{copy.contact.consent}</span>
          </label>
        </fieldset>
        <div className={s.trap} aria-hidden="true">
          <label>Leave this empty<input type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
        </div>
        <p className={s.error} role="alert">{error}</p>
        <button className={s.send} type="submit" disabled={sending}>{sending ? copy.sending : copy.send}</button>
        <p className={s.privacy}>{copy.privacy}</p>
      </form>
    </Shell>
  );
}
