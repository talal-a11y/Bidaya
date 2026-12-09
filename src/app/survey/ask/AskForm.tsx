"use client";
// One question at a time, as many times as they like. The name is remembered on the phone from
// the survey (or the first question) so it is typed once; it is stored with the question and shown on the
// screen only when the asker ticks "Show my name on screen".
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { surveyCopy } from "@/lib/survey";
import Shell from "../Shell";
import s from "../survey.module.css";

export default function AskForm({ copy }: { copy: typeof surveyCopy }) {
  const c = copy.ask;
  const started = useRef(0);
  const nameRef = useRef<HTMLInputElement>(null);
  const backRef = useRef<HTMLParagraphElement>(null);
  const [question, setQuestion] = useState("");
  const [showName, setShowName] = useState(false);
  const [hp, setHp] = useState("");
  const [sending, setSending] = useState(false);
  const [note, setNote] = useState<{ text: string; bad: boolean }>({ text: "", bad: false });

  useEffect(() => {
    started.current = Date.now();
    try {
      const saved = localStorage.getItem("bwb-name");
      if (saved && nameRef.current && !nameRef.current.value) nameRef.current.value = saved;
      if (localStorage.getItem("bwb-done") && backRef.current) backRef.current.hidden = false;
    } catch { /* private mode: they type the name */ }
  }, []);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    const name = nameRef.current?.value.trim() ?? "";
    if (!name || !question.trim()) { setNote({ text: c.needBoth, bad: true }); return; }
    setNote({ text: "", bad: false }); setSending(true);
    try {
      const res = await fetch("/api/survey/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, question, showName, hp, t: Math.max(Date.now() - started.current, 0) }),
      });
      if (!res.ok) throw new Error(String(res.status));
      try { localStorage.setItem("bwb-name", name); } catch { /* fine */ }
      setQuestion(""); started.current = Date.now();
      setNote({ text: c.sent, bad: false });
    } catch {
      setNote({ text: c.failed, bad: true });
    }
    setSending(false);
  }

  return (
    <Shell copy={copy}>
      <form className={s.form} onSubmit={send} noValidate>
        <h1 className={s.title}>{c.title}</h1>
        <p className={s.intro}>{c.intro}</p>
        <div className={s.field}>
          <label className={s.label} htmlFor="askName">{c.name}</label>
          <p className={s.hint}>{c.nameHint}</p>
          <input id="askName" ref={nameRef} className={s.input} type="text" autoComplete="name" required maxLength={80} />
          <label className={s.check}>
            <input type="checkbox" checked={showName} onChange={(e) => setShowName(e.target.checked)} />
            <span>{c.showName}</span>
          </label>
        </div>
        <div className={s.field}>
          <label className={s.label} htmlFor="question">{c.question}</label>
          <textarea id="question" className={s.input} rows={3} maxLength={300} required value={question} onChange={(e) => setQuestion(e.target.value)} placeholder={c.hint} />
        </div>
        <div className={s.trap} aria-hidden="true">
          <label>Leave this empty<input type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
        </div>
        <p className={s.error} role={note.bad ? "alert" : "status"}>{note.text}</p>
        <button className={s.send} type="submit" disabled={sending}>{sending ? c.sending : c.send}</button>
        <p className={s.note} ref={backRef} hidden><Link href="/survey/next">{c.back}</Link></p>
      </form>
    </Shell>
  );
}
