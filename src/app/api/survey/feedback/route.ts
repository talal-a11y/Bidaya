// Anonymous feedback after the session. No name, no email, and the sender's address is used only
// for the hourly cap below; it is never stored. Same bot guards as the survey.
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
  if (typeof body.t !== "number" || body.t < 1500) return bad("too-fast");
  const rating = typeof body.rating === "number" && Number.isInteger(body.rating) && body.rating >= 1 && body.rating <= 5 ? body.rating : null;
  const useful = str(body.useful, 40);
  const why = str(body.why, 400);
  const better = str(body.better, 400);
  if (rating === null && !useful && !why && !better) return bad("empty");
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (capped(ip)) return bad("too-many", 429);
  const saved = await surveyRpc<string>("workshop_feedback_submit", { p_session: surveySession, p_rating: rating, p_useful: useful, p_why: why, p_better: better });
  if (!saved.ok) return bad(saved.status === 503 ? "not-configured" : "save-failed", saved.status === 503 ? 503 : 502);
  return NextResponse.json({ ok: true });
}
