"""Localize generated content: replace every remote dependency with local files.

- Hostinger wp-content URLs  -> /wp-content/... (public/wp-content)
- Unsplash URLs               -> /images/unsplash/... (via media-mapping.json)
- YouTube play buttons        -> outbound watch anchors; modal containers removed;
                                 modal scripts guarded by element existence
- Rewrites src/content/*.data.ts + *.css in place. Idempotent.

Usage: python3 scripts/localize.py   (run from deepedge-react/)
"""
import json
import re
import sys
import pathlib
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parent.parent
CONTENT = ROOT / "src/content"
HOST = "https://orchid-gull-980634.hostingersite.com"
YT_MODAL_IDS = {"de03VsModal", "caseYoutubeModal"}
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link",
        "meta", "param", "source", "track", "wbr", "path", "circle", "ellipse",
        "line", "polyline", "polygon", "rect", "stop", "use"}

MAPPING: dict[str, str] = json.load(
    open(ROOT / "scripts/media-mapping.json"))["mapping"]


def norm_text(html: str) -> str:
    txt = re.sub(r"<[^>]+>", " ", html)
    return " ".join(txt.split())


class TopElements(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.depth = 0
        self.elements: list[str] = []
        self.buf: list[str] | None = None

    def _open(self, tag, _attrs):
        text = self.get_starttag_text()
        if self.depth == 0 and tag not in ("link", "meta", "style", "script"):
            self.buf = [text]
        elif self.buf is not None:
            self.buf.append(text)
        if tag not in VOID:
            self.depth += 1

    def handle_starttag(self, tag, attrs):
        self._open(tag.lower(), attrs)

    def handle_startendtag(self, tag, attrs):
        text = self.get_starttag_text()
        if self.depth == 0 and tag.lower() not in ("link", "meta", "style", "script"):
            self.elements.append(text)
        elif self.buf is not None:
            self.buf.append(text)

    def handle_endtag(self, tag):
        if tag.lower() not in VOID:
            self.depth = max(0, self.depth - 1)
        if self.buf is not None:
            self.buf.append(f"</{tag}>")
            if self.depth == 0:
                self.elements.append("".join(self.buf))
                self.buf = None

    def handle_data(self, data):
        if self.buf is not None:
            self.buf.append(data)
        elif data.strip():
            self.elements.append(data)


def split_inner(element: str):
    m = re.match(r"\s*(<([a-zA-Z0-9]+)[^>]*>)(.*)", element, re.S)
    if not m:
        return None
    open_tag, tag = m.group(1), m.group(2).lower()
    rest = m.group(3)
    if tag in VOID:
        return None
    cm = re.search(r"</" + tag + r">\s*$", rest, re.I | re.S)
    if not cm:
        return None
    return open_tag, rest[:cm.start()], cm.group(0)


def drop_ids(html: str, ids: set[str]) -> str:
    p = TopElements()
    p.feed(html)
    kept: list[str] = []
    for el in p.elements:
        if not el.strip():
            continue
        parts = split_inner(el)
        if parts is not None:
            open_tag, inner, close_tag = parts
            sub = TopElements()
            sub.feed(inner)
            kids = [k for k in sub.elements if k.strip()]
            if kids and (len(kids) > 1 or len(kids[0]) < len(inner) * 0.9):
                inner2 = drop_ids(inner, ids)
                if norm_text(inner2).strip() or re.search(
                        r"<(img|video|iframe|button|a)", inner2, re.I):
                    kept.append(open_tag + inner2 + close_tag)
                continue
        el_ids = {b for _, b in re.findall(r'''(?<![\w-])id=(["'])([^"']+)\1''', el)}
        if el_ids & ids:
            continue
        kept.append(el)
    return "".join(kept)


def preview_videos_to_thumbs(widgets: list[str]) -> list[str]:
    """Hover-preview videos each download full multi-MB files; swap for
    8KB poster frames (same layout via .em-preview img CSS)."""
    def repl(m: re.Match) -> str:
        src = m.group(1)
        thumb = src.rsplit(".mp4", 1)[0] + "-thumb.jpg"
        return f'<img src="{thumb}" alt="" loading="lazy">'

    return [
        re.sub(r"<video(?![^>]*em-bg-video)[^>]*>\s*<source src=\"([^\"]+\.mp4)\"[^>]*>\s*</video>",
               repl, w)
        for w in widgets
    ]


def preview_videos_to_thumbs(widgets: list[str]) -> list[str]:
    """Hover-preview videos each download full multi-MB files; swap for
    8KB poster frames (same layout via .em-preview img CSS)."""

    def repl(m: re.Match) -> str:
        src = m.group(1)
        thumb = src.rsplit(".mp4", 1)[0] + "-thumb.jpg"
        return f'<img src="{thumb}" alt="" loading="lazy">'

    return [
        re.sub(r'<video(?![^>]*em-bg-video)[^>]*>\s*<source src="([^"]+\.mp4)"[^>]*>\s*</video>',
               repl, w)
        for w in widgets
    ]


def lazy_nonfirst_bg_videos(widgets: list[str]) -> list[str]:
    """Slider-controlled bg videos after the first must not autoplay (they
    would each fully download upfront); the slider JS plays them on demand."""
    if not widgets:
        return widgets
    seen_first = False

    def repl(m: re.Match) -> str:
        nonlocal seen_first
        tag = m.group(0)
        if "em-bg-video" not in tag:
            return tag
        if not seen_first:
            seen_first = True
            return tag
        tag = tag.replace(" autoplay", "")
        tag = re.sub(r'preload="[^"]*"', 'preload="none"', tag)
        if "preload=" not in tag:
            tag = tag.replace("<video ", '<video preload="none" ', 1)
        return tag

    widgets[0] = re.sub(r"<video[^>]*>", repl, widgets[0])
    return widgets


def yt_buttons_to_links(html: str) -> str:
    """Convert YouTube play <button data-youtube> into outbound anchors."""

    def repl(m: re.Match) -> str:
        attrs, vid, inner = m.group(1), m.group(2), m.group(3)
        return (
            f"<a{attrs}href=\"https://www.youtube.com/watch?v={vid}\" "
            f"target=\"_blank\" rel=\"noopener\">{inner}</a>"
        )

    return re.sub(
        r"<button([^>]*data-(?:de03-)?youtube=\"([A-Za-z0-9_-]+)\"[^>]*)>(.*?)</button>",
        repl, html, flags=re.S | re.I)


def guard_modal_scripts(scripts: list[str]) -> list[str]:
    out = []
    for code in scripts:
        hits = YT_MODAL_IDS & set(
            re.findall(r"getElementById\(['\"]([^'\"]+)['\"]\)", code))
        if hits:
            gid = sorted(hits)[0]
            code = f"if(document.getElementById('{gid}')){{\n{code}\n}}"
        out.append(code)
    return out


def localize_urls(html: str) -> str:
    # Stray <title> tags inside widget bodies would duplicate the document
    # title — widget <head> content is not used in the React shell.
    html = re.sub(r"<title[^>]*>.*?</title>", "", html, flags=re.S | re.I)
    html = html.replace(HOST + "/wp-content/", "/wp-content/")
    for remote in sorted(MAPPING, key=len, reverse=True):
        if remote in html:
            html = html.replace(remote, MAPPING[remote])
    # any straggler hostinger references become local paths
    html = html.replace(HOST + "/", "/").replace(HOST, "/")
    return html


DATA_TEMPLATE = """import type {{ MigratedPageData }} from "@/components/WidgetPage";

export const data: MigratedPageData = {payload};
"""


def main() -> int:
    n_data = n_css = 0
    for f in sorted(CONTENT.glob("*.data.ts")):
        raw = f.read_text()
        payload = json.loads(raw.split("=", 1)[1].strip().rstrip(";"))
        widgets = []
        for w in payload["widgets"]:
            w = localize_urls(w)
            if "data-" in w and "youtube=" in w:
                w = yt_buttons_to_links(w)
            if any(mid in w for mid in YT_MODAL_IDS):
                w = drop_ids(w, YT_MODAL_IDS)
            widgets.append(w)
        if f.stem == "home_aug":
            # Home hero hover-previews only (other pages keep real videos).
            widgets = preview_videos_to_thumbs(widgets)
        payload["widgets"] = lazy_nonfirst_bg_videos(widgets)
        supp = localize_urls(payload["supplement"])
        if any(mid in supp for mid in YT_MODAL_IDS):
            supp = drop_ids(supp, YT_MODAL_IDS)
        payload["supplement"] = supp
        payload["scripts"] = guard_modal_scripts(
            [localize_urls(s) for s in payload["scripts"]])
        f.write_text(DATA_TEMPLATE.format(
            payload=json.dumps(payload, ensure_ascii=False)))
        n_data += 1
    for f in sorted(CONTENT.glob("*.css")):
        t = f.read_text()
        t2 = localize_urls(t)
        if t2 != t:
            f.write_text(t2)
        n_css += 1
    print(f"localized {n_data} data files, scanned {n_css} css files")
    return 0


if __name__ == "__main__":
    sys.exit(main())
