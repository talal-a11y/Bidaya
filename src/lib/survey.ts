// The workshop survey's one door to the database. The table is locked; everything goes through
// functions (see docs/decisions.md, 2026-12-07). The address and the publishable key live in
// Vercel as SURVEY_SUPABASE_URL and SURVEY_SUPABASE_KEY and never reach the browser.
import survey from "../../content/survey.json";

export const surveyCopy = survey;
export const surveySession = survey.session;

export async function surveyRpc<T>(fn: string, args: Record<string, unknown>): Promise<{ ok: true; data: T } | { ok: false; status: number }> {
  const url = process.env.SURVEY_SUPABASE_URL;
  const key = process.env.SURVEY_SUPABASE_KEY;
  if (!url || !key) return { ok: false, status: 503 };
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/${fn}`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(args),
      cache: "no-store",
    });
    if (!res.ok) return { ok: false, status: res.status };
    return { ok: true, data: (await res.json()) as T };
  } catch {
    return { ok: false, status: 502 };
  }
}
