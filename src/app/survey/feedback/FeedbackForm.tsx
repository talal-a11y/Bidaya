"use client";
// Four questions, all optional, one send. No name, no email, nothing remembered on the phone.
import { useEffect, useRef, useState } from "react";
import type { surveyCopy } from "@/lib/survey";
import Shell from "../Shell";
import s from "../survey.module.css";

const RATINGS = [1, 2, 3, 4, 5];

export default function FeedbackForm({ copy }: { copy: typeof surveyCopy }) {
  const c = copy.feedback;
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);
  const [rating, setRating] = useState(0);
  const [useful, setUseful] = useState("");
  const [why, setWhy] = useState("");
  const [better, setBetter] = useState("");
  const [hp, setHp] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (!rating && !useful && !why.trim() && !better.trim()) { setError(c.needOne); return; }
    setError(""); setSending(true);
    try {
      const res = await fetch("/api/survey/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, useful, why, better, hp, t: Math.max(Date.now() - started.current, 0) }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setDone(true);
    } catch {
      setSending(false); setError(c.failed);
    }
  }

  if (done) return (
    <Shell copy={copy}>
      <section className={s.thanks}>
        <h1 className={s.title} tabIndex={-1}>{c.done}</h1>
        <p className={s.intro} role="status">{c.doneBody}</p>
      </section>
    </Shell>
  );

  return (
    <Shell copy={copy}>
      <form className={s.form} onSubmit={send} noValidate>
        <h1 className={s.title}>{c.title}</h1>
        <p className={s.intro}>{c.intro}</p>
        <fieldset className={s.field}>
          <legend className={s.label}>{c.rating.label}</legend>
          <div className={s.rating}>
            {RATINGS.map((n) => (
              <label key={n} className={`${s.rate} ${rating === n ? s.on : ""}`}>
                <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} aria-label={`${n} / 5`} />
                <span aria-hidden="true">{n}</span>
              </label>
            ))}
          </div>
          <p className={s.rateEnds} aria-hidden="true"><span>{`1 = ${c.rating.low}`}</span><span>{`5 = ${c.rating.high}`}</span></p>
        </fieldset>
        <fieldset className={s.field}>
          <legend className={s.label}>{c.useful.label}</legend>
          <div className={s.options}>
            {c.useful.options.map((o) => (
              <label key={o} className={`${s.option} ${useful === o ? s.on : ""}`}>
                <input type="radio" name="useful" value={o} checked={useful === o} onChange={() => setUseful(o)} />
                <span>{o}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className={s.field}>
          <label className={s.label} htmlFor="why">{c.why.label}</label>
          <textarea id="why" className={s.input} rows={2} maxLength={400} value={why} onChange={(e) => setWhy(e.target.value)} placeholder={c.why.hint} />
        </div>
        <div className={s.field}>
          <label className={s.label} htmlFor="better">{c.better.label}</label>
          <textarea id="better" className={s.input} rows={2} maxLength={400} value={better} onChange={(e) => setBetter(e.target.value)} placeholder={c.better.hint} />
        </div>
        <div className={s.trap} aria-hidden="true">
          <label>Leave this empty<input type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
        </div>
        <p className={s.error} role="alert">{error}</p>
        <button className={s.send} type="submit" disabled={sending}>{sending ? c.sending : c.send}</button>
      </form>
    </Shell>
  );
}
