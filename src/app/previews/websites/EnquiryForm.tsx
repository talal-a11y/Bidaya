"use client";
// The website enquiry, on the previews page itself. The site's own idea of a form: a sentence
// on the left that fills in as the visitor answers, the fields on the right. Send stays enabled;
// what is missing is said beside its field and the first one takes the focus. The Send button
// carries its own progress, then the fields hand over to the confirmation.
// It posts to /api/enquire and reaches info@ like every other form. Nothing is stored here.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import b from "@/directions/b/b.module.css";
import { Honeypot, deliver, emailOk, phoneOk } from "@/directions/b/FormStrip";
import type { Mail, Privacy, Status } from "@/directions/b/FormStrip";
import s from "./previews.module.css";

type Copy = {
  title: string; heading: string; name: string; business: string; email: string; phone: string; after: string;
  options: { label: string; phrase: string }[]; what: string; whatHint: string; send: string;
  blanks: { name: string; business: string; after: string; what: string; email: string };
  errors: { name: string; business: string; email: string; phone: string; what: string };
  sentTitle: string; again: string;
};
type Key = "name" | "business" | "email" | "phone" | "what";
const empty = { name: "", business: "", email: "", phone: "", what: "" };

// one gap in the sentence: the blank until it is answered, then the answer
function Slot({ value, blank }: { value: string; blank: string }) {
  return value.trim() ? <b className={s.filled}>{value.trim()}</b> : <u>{blank}</u>;
}

export default function EnquiryForm({ copy, mail, consentNote, privacy, optional }: { copy: Copy; mail: Mail; consentNote: string; privacy: Privacy; optional: string }) {
  const [v, setV] = useState<Record<Key, string>>(empty);
  const [after, setAfter] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [hp, setHp] = useState("");
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState<number | undefined>(undefined); // the form's height, kept on wide screens so the confirmation does not make the page jump
  const opened = useRef(0);
  const root = useRef<HTMLElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const refs = useRef<Partial<Record<Key, HTMLInputElement | HTMLTextAreaElement | null>>>({});

  useEffect(() => { opened.current = Date.now(); }, []); // when the form was opened, for the minimum time to fill
  // the fields arrive one after another, once, when the form reaches the screen
  useEffect(() => {
    const el = root.current; if (!el) return;
    if (!("IntersectionObserver" in window)) { const r = requestAnimationFrame(() => setSeen(true)); return () => cancelAnimationFrame(r); }
    el.dataset.armed = "";
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // a half-written enquiry is not lost to a stray tap
  const dirty = status !== "sent" && Object.values(v).some((x) => x.trim());
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = (k: Key, x: string) => { setV((a) => ({ ...a, [k]: x })); if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined })); };
  const phrase = copy.options.find((o) => o.label === after)?.phrase ?? "";
  const check = (): Partial<Record<Key, string>> => ({
    ...(v.name.trim().length > 1 ? {} : { name: copy.errors.name }),
    ...(v.business.trim().length > 1 ? {} : { business: copy.errors.business }),
    ...(emailOk(v.email) ? {} : { email: copy.errors.email }),
    ...(!v.phone.trim() || phoneOk(v.phone) ? {} : { phone: copy.errors.phone }),
    ...(v.what.trim().length > 1 ? {} : { what: copy.errors.what }),
  });
  const sentenceText = () => `${v.name.trim()} from ${v.business.trim()} is after ${phrase || copy.blanks.after}. Reach ${v.name.trim()} on ${v.email.trim()}${v.phone.trim() ? ` or ${v.phone.trim()}` : ""}. The site should: ${v.what.trim()}`;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = check();
    setErrors(found);
    const first = (["name", "business", "email", "phone", "what"] as Key[]).find((k) => found[k]);
    if (first) { refs.current[first]?.focus(); return; }
    setHeld(window.matchMedia("(min-width: 901px)").matches ? root.current?.offsetHeight : undefined);
    setStatus("sending");
    const answers = [
      { label: copy.business, value: v.business.trim() },
      { label: copy.after, value: after || copy.options[copy.options.length - 1].label },
      { label: copy.what, value: v.what.trim() },
      { label: copy.phone, value: v.phone.trim() },
    ];
    const ok = await deliver({ form: "website", title: copy.title, answers, sentence: sentenceText(), name: v.name.trim(), email: v.email.trim(), hp, t: Date.now() - opened.current });
    setStatus(ok ? "sent" : "failed");
    if (ok) requestAnimationFrame(() => sentRef.current?.focus());
  };
  const again = () => { setV(empty); setAfter(""); setErrors({}); setStatus("idle"); opened.current = Date.now(); requestAnimationFrame(() => refs.current.name?.focus()); };

  const field = (k: Key, label: string, props: React.InputHTMLAttributes<HTMLInputElement>, opt = false) => (
    <label className={`${b.field} ${s.field}`} data-stagger>
      <span>{label}{opt ? ` (${optional})` : ""}</span>
      <input ref={(el) => { refs.current[k] = el; }} name={k} value={v[k]} onChange={(e) => set(k, e.target.value)} aria-invalid={errors[k] ? true : undefined} aria-describedby={errors[k] ? `err-${k}` : undefined} required={!opt} {...props} />
      {errors[k] && <span id={`err-${k}`} className={b.bad}>{errors[k]}</span>}
    </label>
  );
  const sending = status === "sending";

  return (
    <section ref={root} id="enquire" className={`${b.row} ${s.enquire}`} data-in={seen || undefined} style={status === "sent" && held ? { minBlockSize: held } : undefined} aria-labelledby="enquire-title">
      <div className={`${b.formSide} ${b.plumLight} ${s.side}`}>
        <p className={b.mono}>[ {copy.title} ]</p>
        <p className={`${b.sentence} ${s.sentence}`} aria-hidden="true">
          <Slot value={v.name} blank={copy.blanks.name} /> from <Slot value={v.business} blank={copy.blanks.business} /> is after <Slot value={phrase} blank={copy.blanks.after} />. Reach <Slot value={v.name} blank={copy.blanks.name} /> on <Slot value={v.email} blank={copy.blanks.email} />{v.phone.trim() ? <> or <b className={s.filled}>{v.phone.trim()}</b></> : null}. The site should: <Slot value={v.what} blank={copy.blanks.what} />
        </p>
        <span />
      </div>

      <div className={`${b.paper} ${s.formCol}`}>
        {status === "sent" ? (
          <div ref={sentRef} className={s.sent} tabIndex={-1} role="status">
            <svg className={s.tick} viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><path d="M10 25l9 9 19-20" /></svg>
            <h2 id="enquire-title" className={s.formTitle}>{copy.sentTitle}</h2>
            <p className={b.body}>{mail.sent.replace(/^Sent\.\s*/, "")}</p>
            <button type="button" className={`${b.action} ${s.againBtn}`} onClick={again}>{copy.again}</button>
          </div>
        ) : (
          <form className={s.form} onSubmit={onSubmit} noValidate>
            <h2 id="enquire-title" className={s.formTitle} data-stagger>{copy.heading}</h2>
            <div className={s.pair}>
              {field("name", copy.name, { type: "text", autoComplete: "name" })}
              {field("business", copy.business, { type: "text", autoComplete: "organization" })}
            </div>
            <div className={s.pair}>
              {field("email", copy.email, { type: "email", inputMode: "email", autoComplete: "email", spellCheck: false, autoCapitalize: "none" })}
              {field("phone", copy.phone, { type: "tel", inputMode: "tel", autoComplete: "tel" }, true)}
            </div>
            <fieldset className={s.after} data-stagger>
              <legend className={b.mono}>{copy.after}</legend>
              <div className={s.tiles}>
                {copy.options.map((o) => (
                  <label key={o.label} className={`${b.tile} ${s.tile}`}>
                    <input type="radio" name="after" value={o.label} checked={after === o.label} onChange={() => setAfter(o.label)} />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className={`${b.field} ${s.field}`} data-stagger>
              <span>{copy.what}</span>
              <textarea ref={(el) => { refs.current.what = el; }} name="what" rows={4} maxLength={1500} value={v.what} onChange={(e) => set("what", e.target.value)} aria-invalid={errors.what ? true : undefined} aria-describedby={errors.what ? "err-what" : "hint-what"} required />
              {errors.what ? <span id="err-what" className={b.bad}>{errors.what}</span> : <span id="hint-what" className={s.hint}>{copy.whatHint}</span>}
            </label>
            <Honeypot value={hp} set={setHp} />
            <div className={s.sendRow} data-stagger>
              <button type="submit" className={`${b.action} ${b.actionFill} ${s.send}`} data-sending={sending || undefined} aria-disabled={sending || undefined}>
                <span>{sending ? mail.sending : copy.send}</span>
              </button>
              <p className={b.qHint}>{consentNote} <Link href={privacy.href}>{privacy.label}</Link>.</p>
            </div>
            <p className={`${b.bad} ${s.failed}`} role="status" aria-live="polite">{status === "failed" ? mail.failed : ""}</p>
          </form>
        )}
      </div>
    </section>
  );
}
