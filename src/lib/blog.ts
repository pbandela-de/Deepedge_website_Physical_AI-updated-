import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked, type Tokens } from "marked";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface BlogHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  cover: string;
  date: string;
  readTime: string;
  html: string;
  headings: BlogHeading[];
}

const HEADING_ICONS: Record<string, string> = {
  "what is edge ai?": "fa-asterisk",
  "the four pillars of the edge advantage": "fa-layer-group",
  "speed and low latency": "fa-bolt",
  "enhanced privacy and security": "fa-shield-halved",
  "reliability and offline capability": "fa-wifi",
  "cost and bandwidth efficiency": "fa-coins",
  "the future is arriving at the edge": "fa-feather-pointed",
  "trend": "fa-chart-line",
  "seasonality": "fa-water",
  "noise (or residual)": "fa-braille",
  "ignoring stationarity": "fa-chart-column",
  "data leakage in validation": "fa-calendar-days",
  "overlooking external factors (exogenous variables)": "fa-dove",
  "choosing the wrong model": "fa-cube",
  "why optimization is non-negotiable": "fa-microchip",
  "hardware-specific compilation": "fa-gears",
  "why tracking, not just detection": "fa-crosshairs",
  "the hurdles of tracking": "fa-triangle-exclamation",
  "breaking the bottleneck": "fa-gears",
  "mastering high-speed hit detection": "fa-bullseye",
  "wartime drone detection & tracking in infrared": "fa-plane",
  "state-of-the-art alternatives": "fa-layer-group",
  "video demonstrations": "fa-clapperboard",
  "when a person walks off one screen and onto another": "fa-video",
  "why multi-camera tracking is difficult": "fa-triangle-exclamation",
  "why local tracking alone fails": "fa-unlink",
  "why person re-identification works": "fa-fingerprint",
  "ten stages, one pipeline": "fa-diagram-project",
  "a surveillance command center": "fa-display",
  "privacy-aware face anonymization": "fa-user-shield",
  "from demo to forensic platform: mysql storage": "fa-database",
  "challenges the system is built to survive": "fa-shield-halved",
  "toward fully intelligent surveillance analytics": "fa-road",
  "what the system produces": "fa-clapperboard",
  "the sound of success (and failure)": "fa-volume-high",
  "advantages of an audio-first approach": "fa-headphones",
  "listening smarter in industry 4.0": "fa-industry",
  "the silent driver of model performance": "fa-database",
  "best practices for a robust labeling pipeline": "fa-list-check",
  "clear and unambiguous guidelines": "fa-file-lines",
  "iterative labeling and review": "fa-rotate",
  "consensus and quality control": "fa-user-check",
  "the right tools for the job": "fa-wrench",
  "high-quality labeling is a continuous process": "fa-infinity",
  "mindset shift: from novelty to value": "fa-lightbulb",
  "strong software engineering fundamentals": "fa-code",
  "communication and collaboration": "fa-comments",
};

export function headingIcon(text: string): string | null {
  return HEADING_ICONS[text.trim().toLowerCase()] ?? null;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function stripLeadingTitle(content: string, title: string): string {
  const pattern = new RegExp(`^\\s*#\\s+${escapeRegExp(title)}\\s*\\n+`, "i");
  return content.replace(pattern, "");
}

function decodeEntities(value: string): string {
  return value
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function collectMarkdownHeadings(content: string): BlogHeading[] {
  const headings: BlogHeading[] = [];
  const used = new Map<string, number>();
  for (const match of content.matchAll(/^(#{2,3})\s+(.+)$/gm)) {
    const level = match[1].length === 2 ? 2 : 3;
    const text = match[2].trim();
    headings.push({
      id: uniqueId(slugifyHeading(text), used),
      text,
      level,
    });
  }
  return headings;
}

function headingText(inner: string): string {
  return decodeEntities(inner.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

function uniqueId(base: string, used: Map<string, number>): string {
  const seed = base || "section";
  const n = (used.get(seed) ?? 0) + 1;
  used.set(seed, n);
  return n === 1 ? seed : `${seed}-${n}`;
}

/** Stamp stable unique ids on h2/h3 so HTML-sourced posts still drive the TOC. */
function decorateHeadings(
  html: string,
  planned: BlogHeading[] = []
): { html: string; headings: BlogHeading[] } {
  const used = new Map<string, number>();
  const headings: BlogHeading[] = [];
  let index = 0;
  const next = html.replace(
    /<h([23])(\s[^>]*)?>([\s\S]*?)<\/h\1>/gi,
    (_full, levelStr: string, attrs = "", inner: string) => {
      const level = Number(levelStr) as 2 | 3;
      const fromMd = planned[index++];
      const text = fromMd?.text || headingText(inner);
      if (!text) return _full;
      const existing = /\sid=["']([^"']+)["']/i.exec(attrs);
      const id = uniqueId(fromMd?.id || existing?.[1] || slugifyHeading(text), used);
      const rest = attrs.replace(/\s+id=["'][^"']*["']/gi, "");
      headings.push({ id, text, level });
      return `<h${level}${rest} id="${id}">${inner}</h${level}>`;
    }
  );
  return { html: next, headings };
}

function constrainMedia(html: string): string {
  return html.replace(/<(img|video|iframe)(\s[^>]*)?>/gi, (_full, tag: string, attrs = "") => {
    const cleaned = String(attrs).replace(/\s(?:width|height)=["'][^"']*["']/gi, "");
    return `<${tag}${cleaned}>`;
  });
}

function brandCopy(value: string): string {
  return value
    .replace(/deAIlabs Team/g, "DeepEdge AI")
    .replace(/at deAIlabs/g, "at DeepEdge")
    .replace(/deAIlabs/g, "DeepEdge AI");
}

const renderer = new marked.Renderer();
renderer.heading = function ({ text, depth, tokens }: Tokens.Heading) {
  const icon = headingIcon(text);
  const inner = this.parser.parseInline(tokens);
  const label = `<span class="de-article-h-label">${inner}</span>`;
  const mark = icon
    ? `<span class="de-article-h-icon" aria-hidden="true"><i class="fas ${icon}"></i></span>`
    : "";
  return `<h${depth}>${mark}${label}</h${depth}>\n`;
};

function readPost(slug: string): BlogPost | null {
  const file = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf-8");
  const { data, content } = matter(raw);
  const title = brandCopy(String(data.title ?? slug));
  const body = brandCopy(stripLeadingTitle(content, String(data.title ?? title)));
  const parsed = marked.parse(body, { async: false, renderer }) as string;
  const fromMarkdown = collectMarkdownHeadings(body);
  const decorated = decorateHeadings(constrainMedia(parsed), fromMarkdown);
  return {
    slug,
    title,
    description: brandCopy(String(data.description ?? "").split("\n")[0] ?? ""),
    category: String(data.category ?? "Blog"),
    author: brandCopy(String(data.author ?? "DeepEdge AI")),
    cover: String(data.cover ?? ""),
    date: String(data.date ?? ""),
    readTime: String(data.readTime ?? ""),
    html: decorated.html,
    headings: decorated.headings.length > 0 ? decorated.headings : fromMarkdown,
  };
}

export function listPostSlugs(): string[] {
  const fromMarkdown = fs.existsSync(BLOG_DIR)
    ? fs
        .readdirSync(BLOG_DIR)
        .filter((f) => f.endsWith(".md"))
        .map((f) => f.slice(0, -3))
    : [];
  return [...new Set(fromMarkdown)].sort();
}

export function listPosts(): BlogPost[] {
  return listPostSlugs()
    .map((slug) => getPost(slug))
    .filter((p): p is BlogPost => p !== null);
}

/** Blog listing order: featured article, then Recent Articles. */
const BLOG_INDEX_ORDER = [
  "the-future-is-at-the-edge-why-on-device-ai-is-the-next-big-leap",
  "the-challenge-of-time-tackling-common-pitfalls-in-time-series-forecasting",
  "from-academia-to-industry-building-a-career-in-machine-learning",
  "beyond-the-visual-how-audio-ai-is-enabling-predictive-maintenance",
  "garbage-in-garbage-out-the-importance-of-high-quality-data-labeling",
  "5-techniques-for-optimizing-computer-vision-models-for-edge-devices",
  "object-tracking-and-re-identification-in-the-wild",
  "person-tracking-across-multiple-cameras",
] as const;

export function listIndexPosts(): BlogPost[] {
  const bySlug = new Map(listPosts().map((post) => [post.slug, post]));
  const seen = new Set<string>();
  const ordered: BlogPost[] = [];
  for (const slug of BLOG_INDEX_ORDER) {
    const post = bySlug.get(slug);
    if (!post) continue;
    ordered.push(post);
    seen.add(slug);
  }
  for (const post of bySlug.values()) {
    if (!seen.has(post.slug)) ordered.push(post);
  }
  return ordered;
}

export function getPost(slug: string): BlogPost | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  return readPost(slug);
}

export function neighborPosts(slug: string): {
  prev: BlogPost | null;
  next: BlogPost | null;
} {
  const posts = listPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index < 0) return { prev: null, next: null };
  return {
    prev: index > 0 ? posts[index - 1] : null,
    next: index < posts.length - 1 ? posts[index + 1] : null,
  };
}

export function otherPosts(slug: string, count: number, skip: string[] = []): BlogPost[] {
  const skipSet = new Set([slug, ...skip]);
  const titles = new Set<string>();
  const picked: BlogPost[] = [];
  for (const post of listPosts()) {
    if (skipSet.has(post.slug) || titles.has(post.title)) continue;
    titles.add(post.title);
    picked.push(post);
    if (picked.length >= count) break;
  }
  return picked;
}

export function groupToc(headings: BlogHeading[]): {
  item: BlogHeading;
  children: BlogHeading[];
}[] {
  const groups: { item: BlogHeading; children: BlogHeading[] }[] = [];
  for (const heading of headings) {
    if (heading.level === 2 || groups.length === 0) {
      groups.push({ item: heading, children: [] });
    } else {
      groups[groups.length - 1].children.push(heading);
    }
  }
  return groups;
}
