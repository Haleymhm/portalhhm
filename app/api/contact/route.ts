import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas";
import { getResend } from "@/lib/resend";

export const runtime = "nodejs";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 10_000;

// Best-effort: cada instancia serverless tiene su propio Map, así que esto
// frena abusos simples por IP pero no sustituye a un rate limit distribuido.
const requestLog = new Map<string, number[]>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);

  // Evita que el Map crezca sin límite en instancias de larga vida.
  if (requestLog.size > 1000) {
    for (const [key, timestamps] of requestLog) {
      if (timestamps.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) {
        requestLog.delete(key);
      }
    }
  }

  return false;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Demasiadas solicitudes. Inténtalo de nuevo más tarde." },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)),
        },
      },
    );
  }

  const contentLength = Number(req.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "La solicitud es demasiado grande" }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Cuerpo JSON inválido" },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Error de validación",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  const { name, email, subject, message, website } = parsed.data;

  // Honeypot: si el campo oculto viene relleno, es un bot.
  // Respondemos 200 para no darle pistas.
  if (website && website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";
  const resend = getResend();

  if (!resend || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact] (dev) email payload:", { to, from, ...parsed.data });
      return NextResponse.json({ ok: true, devMode: true });
    }
    return NextResponse.json(
      { error: "El servicio de correo no está configurado" },
      { status: 503 },
    );
  }

  const escapeHtml = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  const html = `
    <h2>Nuevo mensaje de contacto</h2>
    <p><strong>De:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
    <p><strong>Asunto:</strong> ${escapeHtml(subject)}</p>
    <hr />
    <p style="white-space:pre-line">${escapeHtml(message)}</p>
  `;

  try {
    await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      html,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] resend error", err);
    return NextResponse.json(
      { error: "No se pudo enviar el correo" },
      { status: 502 },
    );
  }
}
