// The poster frame every workshop page sits in: the arch, the series lines, the partners line under it.
import type { ReactNode } from "react";
import type { surveyCopy } from "@/lib/survey";
import s from "./survey.module.css";

export default function Shell({ copy, children }: { copy: typeof surveyCopy; children: ReactNode }) {
  return (
    <main id="main" className={s.page}>
      <div className={s.arch}>
        <header className={s.head}>
          <p className={s.ar} lang="ar" dir="rtl">{copy.series.ar}</p>
          <p className={s.series}>{copy.series.en}</p>
          <p className={s.line}>{copy.series.line}</p>
        </header>
        <hr className={s.rule} />
        {children}
      </div>
      <p className={s.partners}>{copy.series.partners}</p>
    </main>
  );
}
