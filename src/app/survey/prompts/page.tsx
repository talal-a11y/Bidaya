// The workshop's prompts, listed: each can be copied here or opened on its own page. Unlisted.
import type { Metadata } from "next";
import Link from "next/link";
import { surveyCopy } from "@/lib/survey";
import { allPrompts } from "@/lib/prompts";
import Shell from "../Shell";
import CopyPrompt from "./CopyPrompt";
import s from "../survey.module.css";

export const metadata: Metadata = { title: surveyCopy.prompts.title, robots: { index: false, follow: false } };

export default function PromptsPage() {
  const c = surveyCopy.prompts;
  return (
    <Shell copy={surveyCopy}>
      <section className={s.thanks}>
        <h1 className={s.title}>{c.title}</h1>
        <p className={s.intro}>{c.intro}</p>
        {allPrompts().map((p) => (
          <article key={p.slug} className={s.promptCard}>
            <h2 className={s.promptName}>{p.title}</h2>
            <p className={s.promptLine}>{p.line}</p>
            <CopyPrompt text={p.text} labels={c} />
            <p className={s.note}><Link href={`/survey/prompts/${p.slug}`}>{c.read}</Link></p>
          </article>
        ))}
        <p className={s.safe}>{c.safe}</p>
      </section>
    </Shell>
  );
}
