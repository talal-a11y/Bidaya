"use client";
// One tap puts the prompt on the phone's clipboard. Camera apps often open the page inside their own
// small browser, where the modern clipboard call can be refused, so an older way is tried after it;
// if both fail, the line under the button says how to copy by hand.
import { useState } from "react";
import s from "../survey.module.css";

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
  } catch { /* try the older way */ }
  try {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.insetBlockStart = "0"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy"); ta.remove();
    return ok;
  } catch { return false; }
}

export default function CopyPrompt({ text, labels }: { text: string; labels: { copy: string; copied: string; failed: string } }) {
  const [note, setNote] = useState<{ text: string; bad: boolean }>({ text: "", bad: false });
  async function copy() {
    const ok = await copyText(text);
    setNote(ok ? { text: labels.copied, bad: false } : { text: labels.failed, bad: true });
  }
  return (
    <>
      <button className={s.send} type="button" onClick={copy}>{labels.copy}</button>
      <p className={s.copyNote} role={note.bad ? "alert" : "status"}>{note.text}</p>
    </>
  );
}
