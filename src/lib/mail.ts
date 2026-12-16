// The confirmation a sender receives, as an email-safe page: tables and inline styles only, the
// brand's colours, the header lockup from the site, one paper card holding what they sent.
// Email clients cannot load the site's typeface, so the stack falls back to the system's own.
type Row = { label: string; value: string };
type Words = { heading: string; intro: string; outro: string; foot: string };

const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const lines = (v: string) => esc(v).replace(/\r?\n/g, "<br>");
const font = "'Readex Pro','Helvetica Neue',Helvetica,Arial,sans-serif";

export function confirmHtml({ site, words, sentence, rows }: { site: string; words: Words; sentence?: string; rows: Row[] }) {
  const logo = `${site}/brand/png/lockups/bidaya-lockup-3-header@2x-transparent.png`;
  const body = sentence
    ? `<tr><td style="padding:28px 28px;font:400 17px/1.55 ${font};color:#241B2E;">${lines(sentence)}</td></tr>`
    : rows.map((r, i) => `<tr><td style="padding:${i ? 18 : 26}px 28px 0;font:600 13px/1.4 ${font};color:#6A5F78;">${esc(r.label)}</td></tr><tr><td style="padding:4px 28px ${i === rows.length - 1 ? 26 : 18}px;font:400 16px/1.55 ${font};color:#241B2E;${i === rows.length - 1 ? "" : "border-bottom:1px solid #DCD6CE;"}">${lines(r.value)}</td></tr>`).join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light only"><title>${esc(words.heading)}</title></head>
<body style="margin:0;padding:0;background:#F4F1EC;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F4F1EC;"><tr><td align="center" style="padding:32px 16px 40px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
<tr><td style="padding:0 4px 36px;"><img src="${logo}" width="148" alt="Bidaya" style="display:block;border:0;height:auto;"></td></tr>
<tr><td style="padding:0 4px 10px;font:600 30px/1.15 ${font};color:#241B2E;letter-spacing:-0.01em;">${esc(words.heading)}</td></tr>
<tr><td style="padding:0 4px 24px;font:400 17px/1.55 ${font};color:#241B2E;">${esc(words.intro)}</td></tr>
<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FCFBF9;border:1px solid #DCD6CE;border-radius:14px;">${body}</table></td></tr>
<tr><td style="padding:24px 4px 36px;font:400 17px/1.55 ${font};color:#241B2E;">${esc(words.outro)}</td></tr>
<tr><td style="padding:18px 4px 0;border-top:1px solid #DCD6CE;font:400 13px/1.5 ${font};color:#6A5F78;">${esc(words.foot)}</td></tr>
</table></td></tr></table></body></html>`;
}
