"use client";
// The website enquiry form. Send stays enabled; what is missing is said under its field and the
// first one takes the focus. The Send button carries its own progress, then the card hands over to
// the confirmation. It posts to /api/enquire and reaches info@ like every other form. Nothing is stored here.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Honeypot, deliver, emailOk, phoneOk } from "@/directions/b/FormStrip";
import type { Mail, Privacy, Status } from "@/directions/b/FormStrip";
import s from "./enquire.module.css";

type Copy = {
  title: string; name: string; business: string; email: string; phone: string; after: string;
  options: { label: string; phrase: string }[]; what: string; whatHint: string; send: string;
  errors: { name: string; business: string; email: string; phone: string; what: string };
  sentTitle: string; again: string;
};
type Key = "name" | "business" | "email" | "phone" | "what";
const empty = { name: "", business: "", email: "", phone: "", what: "" };

export default function EnquiryForm({ copy, mail, consentNote, privacy, optional }: { copy: Copy; mail: Mail; consentNote: string; privacy: Privacy; optional: string }) {
  const [v, setV] = useState<Record<Key, string>>(empty);
  const [after, setAfter] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [hp, setHp] = useState("");
  const opened = useRef(0);
  const sentRef = useRef<HTMLDivElement>(null);
  const refs = useRef<Partial<Record<Key, HTMLInputElement | HTMLTextAreaElement | null>>>({});

  useEffect(() => { opened.current = Date.now(); }, []); // when the form was opened, for the minimum time to fill
  // a half-written enquiry is not lost to a stray tap
  const dirty = status !== "sent" && Object.values(v).some((x) => x.trim());
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = (k: Key, x: string) => { setV((a) => ({ ...a, [k]: x })); if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined })); };
  const chosen = copy.options.find((o) => o.label === after) ?? copy.options[copy.options.length - 1];
  const check = (): Partial<Record<Key, string>> => ({
    ...(v.name.trim().length > 1 ? {} : { name: copy.errors.name }),
    ...(v.business.trim().length > 1 ? {} : { business: copy.errors.business }),
    ...(emailOk(v.email) ? {} : { email: copy.errors.email }),
    ...(!v.phone.trim() || phoneOk(v.phone) ? {} : { phone: copy.errors.phone }),
    ...(v.what.trim().length > 1 ? {} : { what: copy.errors.what }),
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = check();
    setErrors(found);
    const first = (["name", "business", "email", "phone", "what"] as Key[]).find((k) => found[k]);
    if (first) { refs.current[first]?.focus(); return; }
    setStatus("sending");
    const name = v.name.trim(), email = v.email.trim(), phone = v.phone.trim();
    const answers = [
      { label: copy.business, value: v.business.trim() },
      { label: copy.after, value: chosen.label },
      { label: copy.what, value: v.what.trim() },
      { label: copy.phone, value: phone },
    ];
    const sentence = `${name} from ${v.business.trim()} is after ${chosen.phrase}. Reach ${name} on ${email}${phone ? ` or ${phone}` : ""}. The site should: ${v.what.trim()}`;
    const ok = await deliver({ form: "website", title: copy.title, answers, sentence, name, email, hp, t: Date.now() - opened.current });
    setStatus(ok ? "sent" : "failed");
    if (ok) requestAnimationFrame(() => sentRef.current?.focus());
  };
  const again = () => { setV(empty); setAfter(""); setErrors({}); setStatus("idle"); opened.current = Date.now(); requestAnimationFrame(() => refs.current.name?.focus()); };

  const field = (k: Key, label: string, props: React.InputHTMLAttributes<HTMLInputElement>, opt = false) => (
    <label className={s.field}>
      <span className={s.label}>{label}{opt ? <i> ({optional})</i> : null}</span>
      <input ref={(el) => { refs.current[k] = el; }} name={k} value={v[k]} onChange={(e) => set(k, e.target.value)} aria-invalid={errors[k] ? true : undefined} aria-describedby={errors[k] ? `err-${k}` : undefined} required={!opt} {...props} />
      {errors[k] && <span id={`err-${k}`} className={s.bad}>{errors[k]}</span>}
    </label>
  );
  const sending = status === "sending";

  if (status === "sent") return (
    <div ref={sentRef} className={`${s.card} ${s.sent}`} tabIndex={-1} role="status">
      <svg className={s.tick} viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d="M10 25l9 9 19-20" /></svg>
      <h2 className={s.h2}>{copy.sentTitle}</h2>
      <p>{mail.sent.replace(/^Sent\.\s*/, "")}</p>
      <button type="button" className={s.again} onClick={again}>{copy.again}</button>
    </div>
  );
  return (
    <form className={`${s.card} ${s.form}`} onSubmit={onSubmit} noValidate>
      <div className={s.pair}>
        {field("name", copy.name, { type: "text", autoComplete: "name" })}
        {field("business", copy.business, { type: "text", autoComplete: "organization" })}
      </div>
      <div className={s.pair}>
        {field("email", copy.email, { type: "email", inputMode: "email", autoComplete: "email", spellCheck: false, autoCapitalize: "none" })}
        {field("phone", copy.phone, { type: "tel", inputMode: "tel", autoComplete: "tel" }, true)}
      </div>
      <fieldset className={s.after}>
        <legend className={s.label}>{copy.after}</legend>
        <div className={s.tiles}>
          {copy.options.map((o) => (
            <label key={o.label} className={s.tile}>
              <input type="radio" name="after" value={o.label} checked={after === o.label} onChange={() => setAfter(o.label)} />
              <span>{o.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className={s.field}>
        <span className={s.label}>{copy.what}</span>
        <textarea ref={(el) => { refs.current.what = el; }} name="what" rows={5} maxLength={1500} value={v.what} onChange={(e) => set("what", e.target.value)} aria-invalid={errors.what ? true : undefined} aria-describedby={errors.what ? "err-what" : "hint-what"} required />
        {errors.what ? <span id="err-what" className={s.bad}>{errors.what}</span> : <span id="hint-what" className={s.hint}>{copy.whatHint}</span>}
      </label>
      <Honeypot value={hp} set={setHp} />
      <div className={s.sendRow}>
        <button type="submit" className={s.send} data-sending={sending || undefined} aria-disabled={sending || undefined}>
          <span>{sending ? mail.sending : copy.send}</span><span className={s.arr} aria-hidden="true">&rarr;</span>
        </button>
        <p className={s.note}>{consentNote} <Link href={privacy.href}>{privacy.label}</Link>.</p>
      </div>
      <p className={`${s.bad} ${s.failed}`} role="status" aria-live="polite">{status === "failed" ? mail.failed : ""}</p>
    </form>
  );
}
