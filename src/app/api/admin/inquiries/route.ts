import { createHash, timingSafeEqual } from "node:crypto";
import { listInquiries, updateInquiryStatus, validInquiryId } from "@/lib/inquiries";
import { rateLimit, clientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
  });
}

function authorize(req: Request) {
  if (req.headers.get("x-inquiries-request") !== "1") {
    return json({ ok: false, error: "Invalid request." }, 403);
  }
  const password = process.env.INQUIRIES_ADMIN_PASSWORD;
  if (!password) {
    const host = req.headers.get("host") || "";
    let hostname = "";
    try {
      hostname = new URL(`http://${host}`).hostname;
    } catch {}
    if (
      process.env.NODE_ENV === "development" &&
      !process.env.VERCEL &&
      ["localhost", "127.0.0.1", "[::1]"].includes(hostname)
    ) {
      return null;
    }
    return json({ ok: false, error: "Admin access is not configured. Set INQUIRIES_ADMIN_PASSWORD on the server." }, 503);
  }

  let supplied = "";
  try {
    supplied = decodeURIComponent(req.headers.get("x-inquiries-password") || "");
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }
  const a = createHash("sha256").update(supplied).digest();
  const b = createHash("sha256").update(password).digest();
  if (supplied && timingSafeEqual(a, b)) return null;

  if (supplied) {
    const limit = rateLimit(`inquiries-login:${clientIp(req)}`, 10, 60_000);
    if (!limit.allowed) return json({ ok: false, error: "Too many attempts. Please wait a minute." }, 429);
  }
  return json({ ok: false, error: supplied ? "Incorrect password." : "Enter the admin password." }, 401);
}

export async function GET(req: Request) {
  const denied = authorize(req);
  if (denied) return denied;
  try {
    return json({ ok: true, inquiries: await listInquiries() });
  } catch (error) {
    console.error("Could not list inquiries:", error instanceof Error ? error.message : "unknown error");
    return json({ ok: false, error: "Could not load inquiries. Please try again." }, 500);
  }
}

export async function PATCH(req: Request) {
  const denied = authorize(req);
  if (denied) return denied;
  let body: { id?: unknown; status?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }
  if (!body || !validInquiryId(body.id) || (body.status !== "new" && body.status !== "contacted")) {
    return json({ ok: false, error: "Invalid inquiry or status." }, 400);
  }
  try {
    const updated = await updateInquiryStatus(body.id, body.status);
    if (!updated) return json({ ok: false, error: "Inquiry not found." }, 404);
    return json({ ok: true });
  } catch (error) {
    console.error("Could not update inquiry:", error instanceof Error ? error.message : "unknown error");
    return json({ ok: false, error: "Could not update inquiry. Please try again." }, 500);
  }
}
