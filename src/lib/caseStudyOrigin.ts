const ORIGIN_KEY = "caseStudyOrigin:v1";

type StoredOrigin = {
  origin: string;
  study: string;
};

function normalizePath(path: string): string | null {
  const raw = path.split("?")[0].split("#")[0].trim();
  if (!raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) {
    return null;
  }
  const withSlash = raw.endsWith("/") ? raw : `${raw}/`;
  if (withSlash.includes("//", 1)) return null;
  return withSlash;
}

function readStored(): StoredOrigin | null {
  try {
    const raw = sessionStorage.getItem(ORIGIN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredOrigin;
    const origin = normalizePath(parsed.origin);
    const study = normalizePath(parsed.study);
    if (!origin || !study || !study.startsWith("/case-studies/")) return null;
    if (origin.startsWith("/case-studies/")) return null;
    return { origin, study };
  } catch {
    return null;
  }
}

export function rememberCaseStudyOrigin(fromPath: string, studyPath: string) {
  const origin = normalizePath(fromPath);
  const study = normalizePath(studyPath);
  if (!origin || !study || !study.startsWith("/case-studies/")) return;
  if (origin.startsWith("/case-studies/")) return;
  try {
    sessionStorage.setItem(ORIGIN_KEY, JSON.stringify({ origin, study }));
  } catch {
    /* private mode / quota */
  }
}

export function originForStudy(studyPath: string): string | null {
  const study = normalizePath(studyPath);
  const stored = readStored();
  if (!study || !stored || stored.study !== study) return null;
  return stored.origin;
}

export function applyCaseStudyBackHref() {
  const a = document.querySelector(".de-weed-intro-copy a.de-back");
  if (!(a instanceof HTMLAnchorElement)) return;
  const href = a.getAttribute("href");
  if (!href) return;
  const hash = href.match(/#(cs-tab-\d+)/)?.[1];
  if (!hash) return;
  const origin = originForStudy(window.location.pathname);
  if (!origin) return;
  a.setAttribute("href", `${origin}#${hash}`);
}

export function originPathFromReferer(
  referer: string | null,
  requestHost: string | null
): string | null {
  if (!referer || !requestHost) return null;
  try {
    const url = new URL(referer);
    const host = requestHost.split(",")[0]?.trim() || "";
    if (url.host !== host) return null;
    const path = normalizePath(url.pathname);
    if (!path || path === "/" || path.startsWith("/case-studies/")) return null;
    return path;
  } catch {
    return null;
  }
}

export function rewriteCaseStudyBackWidgets(
  widgets: string[],
  originPath: string | null
): string[] {
  if (!originPath || widgets.length === 0) return widgets;
  const next = widgets[0].replace(
    /(<a href=")[^"#]*(#cs-tab-\d+" class="de-back")/,
    `$1${originPath}$2`
  );
  if (next === widgets[0]) return widgets;
  return [next, ...widgets.slice(1)];
}
