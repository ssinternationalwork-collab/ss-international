import { NextResponse } from "next/server";
export const runtime = "nodejs";
const SCRIPT_URL = process.env.CUSTOMER_REGISTRATION_SCRIPT_URL ||
  "https://script.google.com/macros/s/AKfycbwhtyuEm0feVEcdFCTGDoC-XWK4bvV0eQd6PXrKKARHYDhnDOeP75bD8CEVZrFY6Xi0/exec";

const DRIVE_FOLDER_ID = "1KfblW_z5y86yK1sKuFmMGpLm0LNeSM-B";

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") || "0");
  if (length > 3400000) return NextResponse.json({ error: "File exceeds the 2 MB upload limit." }, { status: 413 });
  let file: { fileName?: string; base64?: string; mimeType?: string };
  try { file = await request.json(); }
  catch { return NextResponse.json({ error: "Invalid upload request." }, { status: 400 }); }
  if (!file || typeof file.fileName !== "string" || typeof file.base64 !== "string" || typeof file.mimeType !== "string" ||
      file.fileName.length > 220 || file.base64.length < 100 || file.base64.length > 2900000 ||
      !/^[A-Za-z0-9+/=]+$/.test(file.base64) ||
      !["application/pdf", "image/jpeg", "image/png"].includes(file.mimeType)) {
    return NextResponse.json({ error: "Only PDF, JPG or PNG files up to 2 MB are allowed." }, { status: 400 });
  }
  const name = file.fileName.replace(/[\\/\r\n]/g, "_");
  try {
    const upstream = await fetch(SCRIPT_URL, {
      method: "POST", cache: "no-store",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ fileData: JSON.stringify({ fileName: name, base64: file.base64, mimeType: file.mimeType, folderId: DRIVE_FOLDER_ID }) }),
      signal: AbortSignal.timeout(25000),
    });
    if (!upstream.ok) throw new Error("Upstream upload failed");
    const result = await upstream.json();
    if (typeof result?.url !== "string" || !result.url.startsWith("https://")) throw new Error("Missing Drive URL");
    return NextResponse.json({ url: result.url });
  } catch {
    return NextResponse.json({ error: "Document upload could not be verified. Please retry or contact SSI." }, { status: 502 });
  }
}
