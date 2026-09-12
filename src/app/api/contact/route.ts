import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { sendMail } from "@/lib/mailer";
import { rateLimit, clientIp } from "@/lib/rate-limit";
import { logRequest } from "@/lib/logger";

export async function POST(req: Request) {
  const started = Date.now();
  const ip = clientIp(req);
  const finish = (status: number, body: unknown) => {
    logRequest({
      route: "POST /api/contact",
      ip,
      status,
      ms: Date.now() - started,
    });
    return NextResponse.json(body, { status });
  };

  const rl = rateLimit(`contact:${ip}`, 5, 60_000);
  if (!rl.allowed) {
    return finish(429, {
      ok: false,
      error: "Too many requests — please wait a minute and try again.",
    });
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return finish(400, { ok: false, error: "Invalid JSON body." });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return finish(400, {
      ok: false,
      error: "Please fix the highlighted fields.",
      issues: parsed.error.issues.map((i) => ({
        field: i.path.join(".") || "form",
        message: i.message,
      })),
    });
  }
  const { name, email, company, message } = parsed.data;

  try {
    const result = await sendMail({
      subject: `Website contact — ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "-"}`,
        "",
        message,
      ].join("\n"),
    });
    return finish(200, { ok: true, dev: result.dev || undefined });
  } catch (err) {
    logRequest({
      route: "POST /api/contact",
      ip,
      status: 500,
      ms: Date.now() - started,
      error: err instanceof Error ? err.message : "mail failed",
    });
    return NextResponse.json(
      { ok: false, error: "Could not send your message. Please try again later." },
      { status: 500 }
    );
  }
}
