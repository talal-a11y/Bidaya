// Website previews: unlisted, reached from a proposal's link or QR. Not in the nav, the sitemap or search.
// Two videos and the enquiry form on one page, in the site's own grid (direction B).
// No client names on the page (CLAUDE.md §4); the proposal that links here names them.
import type { Metadata } from "next";
import { getGlobal } from "@/lib/content";
import HeaderB from "@/directions/b/HeaderB";
import FooterB from "@/directions/b/FooterB";
import MotionB from "@/directions/b/MotionB";
import Typed from "@/directions/b/Typed";
import b from "@/directions/b/b.module.css";
import forms from "../../../../content/forms.json";
import copy from "../../../../content/previews.json";
import PreviewVideo from "./PreviewVideo";
import EnquiryForm from "./EnquiryForm";
import ToForm from "./ToForm";
import s from "./previews.module.css";

export const metadata: Metadata = { title: copy.title, robots: { index: false, follow: false } };

const pad = (n: number) => String(n).padStart(2, "0");

export default function WebsitePreviews() {
  const g = getGlobal();
  return (
    <>
      <HeaderB current="/previews/websites" />
      <main id="main" tabIndex={-1}>
        <div className={b.page}>
          <MotionB />
          <section className={`${b.row} ${b.intentHero} ${b.formHero}`}>
            <div className={`${b.panel} ${b.stone}`}>
              <Typed text={g.shortName} delay={200} speed={90} className={`${b.mono} ${b.intentSmall}`} as="p" />
              <Typed text={copy.title} delay={900} speed={60} className={b.intentName} as="h1" />
            </div>
            <div className={`${b.panel} ${b.aqua}`}>
              <p className={b.lead}>{copy.lead}</p>
              <ToForm className={`${b.action} ${s.down}`}>{copy.toForm}</ToForm>
            </div>
          </section>

          {copy.videos.map((v, i) => (
            <section key={v.id} id={v.id} className={`${b.row} ${s.videoRow}`} aria-labelledby={`${v.id}-title`}>
              <div className={`${b.panel} ${b.paper}`}>
                <p className={b.mono}>[ {pad(i + 1)} ]</p>
                <div className={s.videoText}>
                  <h2 id={`${v.id}-title`} className={s.videoTitle}>{v.title}</h2>
                  <p className={b.body}>{v.note}</p>
                  <ol className={`${b.mono} ${s.shows}`}>
                    {v.shows.map((x) => <li key={x}>{x}</li>)}
                  </ol>
                </div>
              </div>
              <PreviewVideo title={v.title} src={v.src} poster={v.poster} width={v.width} height={v.height} play={copy.play} />
            </section>
          ))}

          <EnquiryForm copy={copy.form} mail={forms.mail} consentNote={forms.consentNote} privacy={forms.privacy} optional={forms.labels.optional} />
        </div>
      </main>
      <FooterB />
    </>
  );
}
