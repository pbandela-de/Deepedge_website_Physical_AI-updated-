/** In-memory sliding-window rate limiter (per process; sufficient for
 *  single-instance self-hosting — put a shared store here for multi-replica).
 */
const hits = new Map<string, number[]>();

export interface RateLimit {
  allowed: boolean;
  retryAfterSec: number;
}

export function rateLimit(
  key: string,
  maxHits: number,
  windowMs: number
): RateLimit {
  const now = Date.now();
  const arr = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (arr.length >= maxHits) {
    const oldest = arr[0];
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)),
    };
  }
  arr.push(now);
  hits.set(key, arr);
  // light GC
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (v.length === 0 || now - v[v.length - 1] > windowMs) hits.delete(k);
    }
  }
  return { allowed: true, retryAfterSec: 0 };
}

export function clientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}
