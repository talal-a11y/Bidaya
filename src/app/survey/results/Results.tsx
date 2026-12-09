"use client";
// The live screen. Reads the room every few seconds while the tab is visible; four views to put
// on the big screen one at a time. A name shows only where its owner asked for it: beside a concern they
// ticked "happy to talk through", or beside a question they ticked "show my name" on. Hide takes an answer off the whole screen (wall, count and bars) without deleting it.
import { useCallback, useEffect, useState } from "react";
import type { surveyCopy } from "@/lib/survey";
import s from "../survey.module.css";

type Copy = typeof surveyCopy;
type Item = { id: string; text: string; hidden: boolean; name?: string };
type Data = { total: number; stage: Record<string, number>; ai_use: Record<string, number>; build: Record<string, number>; blockers: Item[]; wishes: Item[]; questions: Item[] };
type View = "room" | "blockers" | "wishes" | "questions";

function Bars({ title, options, counts }: { title: string; options: string[]; counts: Record<string, number> }) {
  const max = Math.max(1, ...options.map((o) => counts[o] ?? 0));
  return (
    <section className={s.panel}>
      <h2 className={s.panelTitle}>{title}</h2>
      <ul className={s.bars}>
        {options.map((o) => (
          <li key={o} className={s.barRow}>
            <span className={s.barLabel}>{o}</span>
            <span className={s.barTrack}><span className={s.barFill} style={{ inlineSize: `${((counts[o] ?? 0) / max) * 100}%` }} /></span>
            <span className={s.barCount}>{counts[o] ?? 0}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Wall({ title, items, copy, empty, onToggle }: { title: string; items: Item[]; copy: Copy; empty?: string; onToggle: (id: string, hidden: boolean) => void }) {
  const shown = items.filter((i) => !i.hidden);
  const hidden = items.filter((i) => i.hidden);
  return (
    <section className={s.wallWrap}>
      <h2 className={s.panelTitle}>{title}</h2>
      {shown.length === 0 ? <p className={s.empty}>{empty ?? copy.results.empty}</p> : (
        <ul className={s.wall}>
          {shown.map((i) => (
            <li key={i.id} className={s.card}>
              {i.name && <p className={s.who}>{i.name}</p>}
              <p>{i.text}</p>
              <button type="button" className={s.hide} onClick={() => onToggle(i.id, true)}>{copy.results.hide}</button>
            </li>
          ))}
        </ul>
      )}
      {hidden.length > 0 && (
        <details className={s.hiddenList}>
          <summary>{copy.results.hidden} ({hidden.length})</summary>
          <ul>
            {hidden.map((i) => (
              <li key={i.id}><span>{i.name ? `${i.name}: ${i.text}` : i.text}</span> <button type="button" className={s.hide} onClick={() => onToggle(i.id, false)}>{copy.results.show}</button></li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}

export default function Results({ copy, k }: { copy: Copy; k: string }) {
  const [data, setData] = useState<Data | null>(null);
  const [locked, setLocked] = useState(!k);
  const [view, setView] = useState<View>("room");

  const load = useCallback(async () => {
    if (!k || document.hidden) return;
    try {
      const res = await fetch(`/api/survey/results?k=${encodeURIComponent(k)}`, { cache: "no-store" });
      if (res.status === 401) { setLocked(true); return; }
      if (!res.ok) return;
      const json = await res.json();
      if (json.ok) setData(json.data as Data);
    } catch { /* the next read tries again */ }
  }, [k]);

  useEffect(() => {
    const first = setTimeout(load, 0);
    const id = setInterval(load, 4000);
    document.addEventListener("visibilitychange", load);
    return () => { clearTimeout(first); clearInterval(id); document.removeEventListener("visibilitychange", load); };
  }, [load]);

  async function toggle(id: string, hidden: boolean, kind: "answer" | "question" = "answer") {
    const flip = (list: Item[]) => list.map((i) => (i.id === id ? { ...i, hidden } : i));
    setData((d) => d && (kind === "question" ? { ...d, questions: flip(d.questions) } : { ...d, blockers: flip(d.blockers), wishes: flip(d.wishes) }));
    await fetch("/api/survey/results", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ k, id, hidden, kind }) }).catch(() => null);
    load(); // a hidden answer also leaves the count and the bars: read them again now
  }

  if (locked) return <main id="main" className={s.screen}><h1 className={s.screenTitle}>{copy.results.title}</h1><p className={s.empty}>{copy.results.locked}</p></main>;

  const views: View[] = ["room", "blockers", "wishes", "questions"];
  const csv = `/api/survey/results?k=${encodeURIComponent(k)}&format=csv`;
  return (
    <main id="main" className={s.screen}>
      <header className={s.screenHead}>
        <div>
          <p className={s.screenSeries}>{copy.series.en} <span aria-hidden="true">|</span> <span lang="ar" dir="rtl" className={s.screenAr}>{copy.series.ar}</span></p>
          <h1 className={s.screenTitle}>{copy.results.title}</h1>
        </div>
        <p className={s.count} aria-live="polite"><strong>{data?.total ?? 0}</strong> {copy.results.answers}</p>
      </header>
      <nav className={s.tabs} aria-label={copy.results.title}>
        {views.map((v) => (
          <button key={v} type="button" className={`${s.tab} ${view === v ? s.tabOn : ""}`} aria-pressed={view === v} onClick={() => setView(v)}>{copy.results.views[v]}</button>
        ))}
      </nav>
      {view === "questions" ? (
        <Wall title={copy.results.questions} items={data?.questions ?? []} copy={copy} empty={copy.results.noQuestions} onToggle={(id, hidden) => toggle(id, hidden, "question")} />
      ) : view === "room" ? (!data || data.total === 0 ? <p className={s.empty}>{copy.results.empty}</p> : (
        <div className={s.panels}>
          <Bars title={copy.results.stage} options={copy.stage.options} counts={data.stage} />
          <Bars title={copy.results.build} options={copy.build.options} counts={data.build ?? {}} />
          <Bars title={copy.results.aiUse} options={copy.aiUse.options} counts={data.ai_use} />
        </div>
      )) : view === "blockers" ? (
        <Wall title={copy.results.blockers} items={data?.blockers ?? []} copy={copy} onToggle={toggle} />
      ) : (
        <Wall title={copy.results.wishes} items={data?.wishes ?? []} copy={copy} onToggle={toggle} />
      )}
      <p className={s.foot}>
        <span className={s.footLinks}><a href={csv}>{copy.results.download}</a><a href={`${csv}&what=questions`}>{copy.results.downloadQuestions}</a><a href={`${csv}&what=feedback`}>{copy.results.downloadFeedback}</a></span>
        <span>{copy.series.partners}</span>
      </p>
    </main>
  );
}
