// Website enquiry: unlisted, reached from the previews page or a proposal's link. Laid out like the
// proposal document: the header lockup, a heading, one paper card, the footer line.
import type { Metadata } from "next";
import Link from "next/link";
import forms from "../../../../../content/forms.json";
import copy from "../../../../../content/previews.json";
import EnquiryForm from "./EnquiryForm";
import s from "./enquire.module.css";

export const metadata: Metadata = { title: copy.title, robots: { index: false, follow: false } };

export default function WebsiteEnquiry() {
  return (
    <div className={s.page}>
      <header className={s.head}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/svg/bidaya-lockup-3-header.svg" alt="Bidaya" width={148} height={35} />
        <span>{copy.title}</span>
      </header>
      <main id="main" tabIndex={-1} className={s.main}>
        <h1 className={s.h1}>{copy.heading}</h1>
        <p className={s.lead}>{copy.lead}</p>
        <EnquiryForm copy={copy} mail={forms.mail} consentNote={forms.consentNote} privacy={forms.privacy} optional={copy.optional} />
        <p className={s.back}><Link href="/previews/websites"><span aria-hidden="true">&larr;</span> {copy.back}</Link></p>
      </main>
      <footer className={s.foot}>{copy.foot}</footer>
    </div>
  );
}
