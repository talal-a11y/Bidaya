"use client";
// One preview video. The poster carries a Play button that leans toward the cursor on a desktop
// pointer; pressing it starts the video and hands over to the browser's own controls.
// Reduced motion and touch: the button stays still.
import { useRef, useState } from "react";
import s from "./previews.module.css";

export default function PreviewVideo({ title, src, poster, width, height, play }: { title: string; src: string; poster: string; width: number; height: number; play: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const [started, setStarted] = useState(false);

  const lean = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || started || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = btn.current; if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    el.style.setProperty("--lx", `${(x * 14).toFixed(1)}px`);
    el.style.setProperty("--ly", `${(y * 10).toFixed(1)}px`);
  };
  const settle = () => { btn.current?.style.setProperty("--lx", "0px"); btn.current?.style.setProperty("--ly", "0px"); };
  const start = () => {
    const v = video.current; if (!v) return;
    setStarted(true);
    v.controls = true;
    v.play().catch(() => {});
    v.focus({ preventScroll: true });
  };

  return (
    <div className={s.stage} style={{ aspectRatio: `${width} / ${height}` }} onPointerMove={lean} onPointerLeave={settle}>
      <video ref={video} className={s.video} src={src} poster={poster} width={width} height={height} playsInline muted preload="none" aria-label={title} />
      <button ref={btn} type="button" className={s.play} data-gone={started || undefined} onClick={start} tabIndex={started ? -1 : 0} aria-hidden={started || undefined}>
        <span className={s.playLabel}><span className={s.tri} aria-hidden="true" />{play}<span className="visually-hidden">: {title}</span></span>
      </button>
    </div>
  );
}
