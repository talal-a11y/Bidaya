"use client";
// The link down to the enquiry form. It goes through the smooth scroll where that is running; otherwise it is a plain anchor.
import type { ReactNode } from "react";

export default function ToForm({ className, children }: { className?: string; children: ReactNode }) {
  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("enquire");
    if (!el) return;
    e.preventDefault();
    const w = window as Window & { __lenis?: { scrollTo: (t: Element, o?: { offset?: number }) => void } };
    if (w.__lenis) w.__lenis.scrollTo(el, { offset: -60 }); else el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", "#enquire");
    el.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
  };
  return <a href="#enquire" className={className} onClick={onClick}>{children}</a>;
}
