import { contactSchema } from "@/lib/validation";
import { sendMail } from "@/lib/mailer";
import { rateLimit, clientIp } from "@/lib/rate-limit";
import { logRequest } from "@/lib/logger";
import { apiJson } from "@/lib/api-response";
import { saveInquiry } from "@/lib/inquiries";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const started = Date.now();
  const ip = clientIp(req);
  const finish = (
    status: number,
    body: Parameters<typeof apiJson>[1]
  ) => {
    logRequest({
      route: "POST /api/contact",
      ip,
      status,
      ms: Date.now() - started,
    });
    return apiJson(status, body);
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
  const { name, email, company, jobtitle, industry, message, source } = parsed.data;

  try {
    await saveInquiry({ name, email, company, jobtitle, industry, message, source });
  } catch (err) {
    logRequest({
      route: "POST /api/contact",
      ip,
      status: 500,
      ms: Date.now() - started,
      error: err instanceof Error ? err.message : "storage failed",
    });
    return apiJson(500, {
      ok: false,
      error: "Could not save your message. Please try again later.",
    });
  }

  if (process.env.SMTP_HOST && process.env.MAIL_TO) {
    try {
      await sendMail({
        subject: `Website contact — ${name.replace(/[\r\n]+/g, " ")}`,
        replyTo: email,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Company: ${company || "-"}`,
          `Job title: ${jobtitle || "-"}`,
          `Industry: ${industry || "-"}`,
          "",
          message,
        ].join("\n"),
      });
    } catch (err) {
      logRequest({
        route: "POST /api/contact",
        ip,
        status: 200,
        ms: Date.now() - started,
        error: `Inquiry saved; email notification failed: ${err instanceof Error ? err.message : "mail failed"}`,
      });
    }
  }

  return finish(200, { ok: true });
}
