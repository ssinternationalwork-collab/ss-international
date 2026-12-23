import { NextResponse } from "next/server";
export const runtime = "nodejs";
const SCRIPT_URL = process.env.CUSTOMER_REGISTRATION_SCRIPT_URL ||
  "https://script.google.com/macros/s/AKfycbwhtyuEm0feVEcdFCTGDoC-XWK4bvV0eQd6PXrKKARHYDhnDOeP75bD8CEVZrFY6Xi0/exec";

export async function POST(request: Request) {
  const size = Number(request.headers.get("content-length") || "0");
  if (size > 30000) return NextResponse.json({ error: "Registration data exceeds the allowed size." }, { status: 413 });
  let data: Record<string, unknown>;
  try {
    data = await request.json();
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Invalid data");
  } catch {
    return NextResponse.json({ error: "Invalid registration data." }, { status: 400 });
  }
  if (typeof data.company !== "string" || !data.company.trim() ||
      typeof data.gst !== "string" || data.gst.length !== 15 ||
      typeof data.gstFileUrl !== "string" || !data.gstFileUrl.startsWith("https://")) {
    return NextResponse.json({ error: "Company, GSTIN and uploaded GST certificate are required." }, { status: 400 });
  }
  try {
    const upstream = await fetch(SCRIPT_URL, {
      method: "POST", cache: "no-store",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ data: JSON.stringify(data) }),
      signal: AbortSignal.timeout(25000),
    });
    const body = await upstream.text();
    if (!upstream.ok || /<title>[^<]*(error|permission|sign in|exception)/i.test(body)) {
      return NextResponse.json({ error: "The registration service could not accept your details. Please contact SSI." }, { status: 502 });
    }
    let parsed: Record<string, unknown> | null = null;
    try { parsed = JSON.parse(body); } catch { /* Some Apps Script deployments return plain text. */ }
    const responseValue = typeof parsed?.result === "string" ? parsed.result.toLowerCase()
      : typeof parsed?.status === "string" ? parsed.status.toLowerCase() : "";
    const success = parsed?.success === true || ["success", "ok", "saved"].includes(responseValue)
      || ["ok", "success", "saved"].includes(body.trim().toLowerCase());
    if (!success) {
      return NextResponse.json({
        error: "The registration gateway responded, but did not confirm the record was saved. Please contact info@ssinternationalpolymers.com before submitting again.",
      }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "The registration service is unavailable. Please try again later or email SSI." }, { status: 502 });
  }
}
