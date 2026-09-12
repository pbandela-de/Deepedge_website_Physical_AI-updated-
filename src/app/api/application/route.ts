import { NextResponse } from "next/server";
import {
  applicationSchema,
  MAX_RESUME_BYTES,
  RESUME_MIME,
} from "@/lib/validation";
import { sendMail } from "@/lib/mailer";
import { rateLimit, clientIp } from "@/lib/rate-limit";
import { logRequest } from "@/lib/logger";

export async function POST(req: Request) {
  const started = Date.now();
  const ip = clientIp(req);
  const finish = (status: number, body: unknown) => {
    logRequest({
      route: "POST /api/application",
      ip,
      status,
      ms: Date.now() - started,
    });
    return NextResponse.json(body, { status });
  };

  const rl = rateLimit(`application:${ip}`, 3, 60_000);
  if (!rl.allowed) {
    return finish(429, {
      ok: false,
      error: "Too many requests — please wait a minute and try again.",
    });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return finish(400, { ok: false, error: "Invalid form submission." });
  }

  const fields: Record<string, string> = {};
  for (const key of [
    "first_name", "last_name", "email", "phone", "location", "linkedin",
    "portfolio", "job_title", "work_authorization", "cover_note", "consent",
  ]) {
    const v = form.get(key);
    fields[key] = typeof v === "string" ? v : "";
  }

  const parsed = applicationSchema.safeParse(fields);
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

  const resume = form.get("resume");
  if (!(resume instanceof File) || resume.size === 0) {
    return finish(400, {
      ok: false,
      error: "Please attach your resume.",
      issues: [{ field: "resume", message: "Resume file is required." }],
    });
  }
  if (resume.size > MAX_RESUME_BYTES) {
    return finish(400, {
      ok: false,
      error: "Please upload a resume smaller than 10 MB.",
      issues: [{ field: "resume", message: "File exceeds 10 MB." }],
    });
  }
  if (resume.type && !RESUME_MIME.has(resume.type)) {
    return finish(400, {
      ok: false,
      error: "Resume must be PDF, DOC, or DOCX.",
      issues: [{ field: "resume", message: "Unsupported file type." }],
    });
  }

  const d = parsed.data;
  const text = [
    `Name: ${d.first_name} ${d.last_name}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone || "-"}`,
    `Location: ${d.location || "-"}`,
    `LinkedIn: ${d.linkedin || "-"}`,
    `Portfolio: ${d.portfolio || "-"}`,
    `Job: ${d.job_title || "-"}`,
    `Work authorization: ${d.work_authorization || "-"}`,
    "",
    "Cover note:",
    d.cover_note || "-",
  ].join("\n");

  try {
    const bytes = await resume.arrayBuffer();
    const result = await sendMail({
      subject: `Job application — ${d.first_name} ${d.last_name}${
        d.job_title ? ` (${d.job_title})` : ""
      }`,
      text,
      attachments: [
        {
          filename: resume.name || "resume",
          content: Buffer.from(bytes),
          contentType: resume.type || undefined,
        },
      ],
    });
    return finish(200, { ok: true, dev: result.dev || undefined });
  } catch (err) {
    logRequest({
      route: "POST /api/application",
      ip,
      status: 500,
      ms: Date.now() - started,
      error: err instanceof Error ? err.message : "mail failed",
    });
    return NextResponse.json(
      { ok: false, error: "Could not submit your application. Please try again later." },
      { status: 500 }
    );
  }
}
