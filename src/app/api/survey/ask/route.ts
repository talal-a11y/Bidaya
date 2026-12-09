// A question from the room: a name (kept; shown only if the asker ticks the box) and the question. Same guards as the survey:
// a hidden field that must stay empty, a minimum time to fill, a high per-address cap for one wifi.
import { NextResponse } from "next/server";
import { surveyRpc, surveySession } from "@/lib/survey";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const bad = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });

const hits = new Map<string, number[]>();
const capped = (ip: string) => {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  list.push(now); hits.set(ip, list);
  return list.length > 800;
};

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return bad("json"); }
  if (typeof body.hp === "string" && body.hp.trim()) return NextResponse.json({ ok: true }); // a bot filled the hidden field
  if (typeof body.t !== "number" || body.t < 1200) return bad("too-fast");
  const name = str(body.name, 80);
  const question = str(body.question, 300);
  if (!name || !question) return bad("empty");
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (capped(ip)) return bad("too-many", 429);
  const saved = await surveyRpc<string>("workshop_question_submit", { p_session: surveySession, p_name: name, p_question: question, p_show_name: body.showName === true });
  if (!saved.ok) return bad(saved.status === 503 ? "not-configured" : "save-failed", saved.status === 503 ? 503 : 502);
  return NextResponse.json({ ok: true });
}
