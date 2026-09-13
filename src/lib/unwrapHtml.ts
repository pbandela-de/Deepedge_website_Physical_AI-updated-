/** Strip leftover WP/Elementor document shells from migrated widget HTML. */
export function unwrapMigratedHtml(html: string): string {
  let out = html.trim();
  out = out.replace(/^<!DOCTYPE[\s\S]*?>/i, "").trim();
  out = out.replace(/^<html[^>]*>/i, "").replace(/<\/html>\s*$/i, "").trim();
  out = out.replace(/<head[\s\S]*?<\/head>/i, "").trim();
  out = out.replace(/^<body[^>]*>/i, "").replace(/<\/body>\s*$/i, "").trim();
  return out;
}
