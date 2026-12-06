/**
 * POST /api/waitlist
 * Body: { email, plan?, source?, website? (honeypot) }
 *
 * Writes one row to the team's Google Sheet through a Google Apps Script
 * web app (see landing/apps-script/Code.gs). Its URL lives in the Vercel
 * env var WAITLIST_WEBHOOK_URL, never in code.
 *
 * Responses: 200 {status:"ok"|"exists"}, 400 invalid email, 500 save failed.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PLANS = new Set(["gratis", "pro", "fakultas"]);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ status: "invalid" }, { status: 400 });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const plan = PLANS.has(String(body.plan)) ? String(body.plan) : "";
  const source = String(body.source ?? "").slice(0, 40).replace(/[^a-z0-9_-]/gi, "");
  const website = String(body.website ?? "");

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return Response.json({ status: "invalid" }, { status: 400 });
  }

  // Honeypot filled in: pretend it worked, store nothing.
  if (website) {
    return Response.json({ status: "ok" });
  }

  const entry = { email, plan, source, createdAt: new Date().toISOString() };
  const url = process.env.WAITLIST_WEBHOOK_URL;

  if (!url) {
    // Not configured yet: keep the form usable and leave a trace in the logs.
    console.warn("[waitlist] WAITLIST_WEBHOOK_URL belum diisi. Entry:", JSON.stringify(entry));
    return Response.json({ status: "ok", stored: "log" });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      // text/plain avoids a CORS preflight on the Apps Script side
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...entry, secret: process.env.WAITLIST_SECRET ?? "" }),
      redirect: "follow",
      cache: "no-store",
    });
    const data = (await res.json().catch(() => null)) as { status?: string } | null;
    if (!res.ok || !data || (data.status !== "ok" && data.status !== "exists")) {
      console.error("[waitlist] Apps Script error", res.status, data);
      return Response.json({ status: "error" }, { status: 500 });
    }
    return Response.json({ status: data.status });
  } catch (err) {
    console.error("[waitlist] fetch failed", err);
    return Response.json({ status: "error" }, { status: 500 });
  }
}
