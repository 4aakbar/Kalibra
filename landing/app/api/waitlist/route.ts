/**
 * POST /api/waitlist
 * Body: { email, plan?, source?, website? (honeypot) }
 *
 * Writes one row to the team's Google Sheet through a Google Apps Script
 * web app (see landing/apps-script/Code.gs). Its URL lives in the Vercel
 * env var WAITLIST_WEBHOOK_URL, never in code.
 *
 * Responses: 200 {status:"ok"|"exists"}, 400 invalid email, 500 save failed,
 * 503 not configured (production only, so signups are never silently lost).
 *
 * GET /api/waitlist → {configured, secret} to check the Vercel env vars
 * without submitting anything.
 */

export async function GET() {
  return Response.json(
    {
      configured: Boolean(process.env.WAITLIST_WEBHOOK_URL),
      secret: Boolean(process.env.WAITLIST_SECRET),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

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
    console.warn("[waitlist] WAITLIST_WEBHOOK_URL belum diisi. Entry:", JSON.stringify(entry));
    // On the live site, say it failed instead of pretending the email was saved.
    if (process.env.VERCEL_ENV === "production") {
      return Response.json({ status: "error", reason: "not_configured" }, { status: 503 });
    }
    // Local dev / preview: keep the form usable, entry only goes to the logs.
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
      signal: AbortSignal.timeout(15000),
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
