// The private results. Every call carries the results key; the database checks it and answers
// nothing without it. GET reads the room (or the full list as a CSV file); POST hides or shows one answer.
import { NextResponse } from "next/server";
import { surveyRpc, surveySession } from "@/lib/survey";

type Row = Record<string, string | boolean | null>;
const cell = (v: unknown) => {
  const s = v === null || v === undefined ? "" : String(v);
  return /[",\n]/.test(s) || /^[=+\-@]/.test(s) ? `"${(/^[=+\-@]/.test(s) ? "'" : "") + s.replace(/"/g, '""')}"` : s;
};

export async function GET(req: Request) {
  const u = new URL(req.url);
  const k = u.searchParams.get("k") ?? "";
  if (!k) return NextResponse.json({ ok: false }, { status: 401 });
  if (u.searchParams.get("format") === "csv") {
    const rows = await surveyRpc<Row[]>("workshop_survey_export", { p_session: surveySession, p_key: k });
    if (!rows.ok) return NextResponse.json({ ok: false }, { status: 502 });
    const cols = ["created_at", "stage", "ai_use", "blocker", "wish", "first_name", "contact", "consent", "hidden"];
    const csv = [cols.join(","), ...rows.data.map((r) => cols.map((c) => cell(r[c])).join(","))].join("\n");
    return new NextResponse(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${surveySession}.csv"`, "Cache-Control": "no-store" } });
  }
  const res = await surveyRpc<unknown>("workshop_survey_results", { p_session: surveySession, p_key: k });
  if (!res.ok) return NextResponse.json({ ok: false }, { status: 502 });
  if (res.data === null) return NextResponse.json({ ok: false }, { status: 401 });
  return NextResponse.json({ ok: true, data: res.data }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  if (typeof body.k !== "string" || typeof body.id !== "string") return NextResponse.json({ ok: false }, { status: 400 });
  const res = await surveyRpc<boolean>("workshop_survey_set_hidden", { p_session: surveySession, p_key: body.k, p_id: body.id, p_hidden: body.hidden !== false });
  return NextResponse.json({ ok: res.ok && res.data === true }, { status: res.ok ? 200 : 502 });
}
