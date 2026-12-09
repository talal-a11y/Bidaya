// A survey answer arrives as JSON and is stored through the database's submit function.
// Name and email are required (founder ruling 2026-12-07); they are kept for the download and never reach the screen.
// Against bots: a hidden field that must stay empty and a minimum time to fill. The per-address
// cap is high on purpose: a whole room answers from one wifi address.
import { NextResponse } from "next/server";
import { surveyRpc, surveySession } from "@/lib/survey";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const bad = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });

const hits = new Map<string, number[]>();
const capped = (ip: string) => {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  list.push(now); hits.set(ip, list);
  return list.length > 400;
};

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return bad("json"); }
  if (typeof body.hp === "string" && body.hp.trim()) return NextResponse.json({ ok: true }); // a bot filled the hidden field
  if (typeof body.t !== "number" || body.t < 2000) return bad("too-fast");

  const name = str(body.name, 80);
  const email = str(body.email, 160);
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return bad("contact");
  const stage = str(body.stage, 80);
  const build = str(body.build, 80);
  const aiUse = str(body.aiUse, 80);
  const blocker = str(body.blocker, 240);
  const wish = str(body.wish, 240);
  if (!stage && !build && !aiUse && !blocker && !wish) return bad("empty");
  const consent = body.consent === true;
  const phone = str(body.phone, 30);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (capped(ip)) return bad("too-many", 429);

  const saved = await surveyRpc<string>("workshop_survey_submit", {
    p_session: surveySession, p_stage: stage, p_ai_use: aiUse, p_build: build, p_blocker: blocker, p_wish: wish,
    p_first_name: name, p_contact: email, p_consent: consent, p_on_stage: body.onStage === true, p_phone: phone,
  });
  if (!saved.ok) return bad(saved.status === 503 ? "not-configured" : "save-failed", saved.status === 503 ? 503 : 502);
  return NextResponse.json({ ok: true });
}
