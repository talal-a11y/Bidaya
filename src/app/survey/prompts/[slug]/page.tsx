// One prompt on its own page, so a slide's QR can land straight on it: what it does, how to use it,
// one tap to copy, and the full text to read. Unlisted.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { surveyCopy } from "@/lib/survey";
import { allPrompts } from "@/lib/prompts";
import Shell from "../../Shell";
import CopyPrompt from "../CopyPrompt";
import s from "../../survey.module.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return surveyCopy.prompts.items.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = surveyCopy.prompts.items.find((p) => p.slug === slug);
  return { title: item?.title ?? surveyCopy.prompts.title, robots: { index: false, follow: false } };
}

export default async function PromptPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = surveyCopy.prompts;
  const prompts = allPrompts();
  const at = prompts.findIndex((p) => p.slug === slug);
  if (at < 0) notFound();
  const p = prompts[at];
  const next = prompts[at + 1]; // the last prompt has no "next"; the list link under it leads back
  return (
    <Shell copy={surveyCopy}>
      <section className={s.thanks}>
        <p className={s.promptNo}>{`${at + 1} ${c.of} ${prompts.length}`}</p>
        <h1 className={s.title}>{p.title}</h1>
        <p className={s.intro}>{p.line}</p>
        <ol className={s.how}>
          {p.how.map((step) => <li key={step}>{step}</li>)}
        </ol>
        <CopyPrompt text={p.text} labels={c} />
        {p.tip && <p className={s.note}>{p.tip}</p>}
        <h2 className={s.small} id="full">{c.full}</h2>
        <pre className={s.promptText} tabIndex={0} aria-labelledby="full">{p.text}</pre>
        <p className={s.safe}>{c.safe}</p>
        {next && (
          <Link className={`${s.send} ${s.linkBtn} ${s.ghost}`} href={`/survey/prompts/${next.slug}`}>{`${c.next}: ${next.title}`}</Link>
        )}
        <p className={s.note}><Link href="/survey/prompts">{c.all}</Link></p>
      </section>
    </Shell>
  );
}
