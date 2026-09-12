/** Structured request logging (JSON lines to stdout). */
export function logRequest(fields: Record<string, unknown>): void {
  console.info(
    JSON.stringify({ ts: new Date().toISOString(), ...fields })
  );
}
