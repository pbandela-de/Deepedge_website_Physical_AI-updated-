import nodemailer from "nodemailer";

export interface MailAttachment {
  filename: string;
  content: Buffer;
  contentType?: string;
}

export interface SendMailOptions {
  subject: string;
  text: string;
  replyTo?: string;
  attachments?: MailAttachment[];
}

function isSmtpConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST);
}

function transporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth:
      process.env.SMTP_USER && process.env.SMTP_PASS
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
  });
}

/**
 * Sends mail via SMTP. Without SMTP_HOST configured, submissions are logged
 * to stdout (dev fallback) and reported as delivered-dev so the UI can be
 * tested end to end before credentials exist.
 */
export async function sendMail(
  opts: SendMailOptions
): Promise<{ delivered: boolean; dev: boolean; messageId?: string }> {
  const to = process.env.MAIL_TO;
  if (!to) {
    console.warn(
      JSON.stringify({
        level: "warn",
        msg: "MAIL_TO not set — submission logged, not emailed",
        subject: opts.subject,
      })
    );
    return { delivered: false, dev: true };
  }
  if (!isSmtpConfigured()) {
    console.info(
      JSON.stringify({
        level: "info",
        msg: "dev-mail: SMTP not configured, logging submission",
        to,
        subject: opts.subject,
        body: opts.text.slice(0, 2000),
        attachments: (opts.attachments ?? []).map((a) => a.filename),
      })
    );
    return { delivered: true, dev: true };
  }
  const info = await transporter().sendMail({
    from: process.env.MAIL_FROM ?? process.env.SMTP_USER,
    to,
    subject: opts.subject,
    text: opts.text,
    replyTo: opts.replyTo,
    attachments: opts.attachments,
  });
  return { delivered: true, dev: false, messageId: info.messageId };
}
