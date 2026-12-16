// Website previews: unlisted, reached from a proposal's link or QR only. Not in the nav, the sitemap or search.
// No client names on the page (CLAUDE.md §4); the proposal that links here names them.
import type { Metadata } from "next";
import Link from "next/link";
import s from "./previews.module.css";

export const metadata: Metadata = { title: "Website previews", robots: { index: false, follow: false } };

const videos = [
  { id: "corporate", title: "A corporate site", note: "The old site, then the new one, then the staff login.", src: "/previews/corporate-site.mp4", poster: "/previews/corporate-site.jpg" },
  { id: "retail", title: "A retail concept", note: "The brand's current site, then the new concept and its admin.", src: "/previews/retail-concept.mp4", poster: "/previews/retail-concept.jpg" },
];

export default function WebsitePreviews() {
  return (
    <main id="main" tabIndex={-1} className={s.wrap}>
      <h1 className={s.h1}>Website previews</h1>
      {videos.map((v) => (
        <section key={v.id} id={v.id} className={s.item} aria-labelledby={`${v.id}-title`}>
          <h2 id={`${v.id}-title`} className={s.h2}>{v.title}</h2>
          <p className={s.note}>{v.note}</p>
          <video className={s.video} src={v.src} poster={v.poster} controls playsInline muted preload="none" aria-label={v.title} />
        </section>
      ))}
      <Link className={s.cta} href="/previews/websites/enquire"><span>Put in an enquiry</span><span aria-hidden="true">&rarr;</span></Link>
    </main>
  );
}
