// After the survey: the slides to follow from a seat, and the way to the questions page. Unlisted.
import type { Metadata } from "next";
import Link from "next/link";
import { surveyCopy } from "@/lib/survey";
import Shell from "../Shell";
import s from "../survey.module.css";

export const metadata: Metadata = { title: surveyCopy.next.title, robots: { index: false, follow: false } };

export default function NextPage() {
  const c = surveyCopy;
  return (
    <Shell copy={c}>
      <section className={s.thanks}>
        <h1 className={s.title}>{c.next.title}</h1>
        <p className={s.intro}>{c.next.body}</p>
        <a className={`${s.send} ${s.linkBtn}`} href={c.slidesUrl} target="_blank" rel="noopener">{c.next.slides}</a>
        <p className={s.note}>{c.next.slidesNote}</p>
        <Link className={`${s.send} ${s.linkBtn} ${s.ghost}`} href="/survey/ask">{c.next.ask}</Link>
        <p className={s.note}>{c.next.askNote}</p>
      </section>
    </Shell>
  );
}
