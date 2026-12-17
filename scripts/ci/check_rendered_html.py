#!/usr/bin/env python3
"""Rendered-HTML SEO, GEO & hygiene guard for `out/` static export of memepouch.com.

Checks every built HTML page under `out/`:
  1. Zero `localhost:3000` metadataBase leaks.
  2. Zero template/runtime bugs (`undefined`, `NaN`, `[object Object]`, `{{...}}`) in visible prose.
  3. Zero glued JSX prose words (`Verdict:For`, `2026MemePouch`, `</tag>Word`, `Word<tag>`).
  4. Valid JSON in every `<script type="application/ld+json">` block, AND root `@graph` JSON-LD
     rendered AFTER `</main>` so crawlers hit `<h1>` & Direct Answer near byte 0.
  5. `<h1>` byte offset <= 12 KB across all pages (configurable via --max-h1-kb).
  6. Localized pages (`/blog/{es,pt-BR,ja,ko,zh,zh-Hant}/*`) strictly < 100 KB, with exact
     `<html lang="...">`, `<meta http-equiv="content-language">`, and matching single-locale
     `WebSite.inLanguage`.
  7. Every internal `<a href="/...">` link resolves to an existing built route/asset in `out/`.

Usage:
  python3 scripts/ci/check_rendered_html.py
  python3 scripts/ci/check_rendered_html.py --self-test
"""

from __future__ import annotations

import argparse
import html as html_lib
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

SITE_ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = SITE_ROOT / "out"

LOCALE_DIR_MAP: dict[str, str] = {
    "es": "es",
    "pt-BR": "pt-BR",
    "ja": "ja",
    "ko": "ko",
    "zh": "zh-Hans",
    "zh-Hant": "zh-Hant",
}

TEMPLATE_BUG_RE = re.compile(r"\bundefined\b|\bNaN\b|\[object Object\]|\{\{[^}]*\}\}")
GLUED_PROSE_RE = re.compile(
    r"(?:Verdict:[A-Z]|202[0-9]MemePouch|MemePouch\([A-Za-z]|trialof|freefor|daystrial)"
)
GLUED_INLINE_HTML_RE = re.compile(r"</(?:strong|em|code|a)>([A-Za-z(])")
JSON_LD_SCRIPT_RE = re.compile(
    r'<script\b[^>]*\btype=["\']application/ld\+json["\'][^>]*>(.*?)</script>',
    re.S | re.I,
)
ARTICLE_TYPES = frozenset({"Article", "BlogPosting", "TechArticle", "NewsArticle"})
HEAVY_JSON_LD_TYPES = frozenset(
    {
        "Article",
        "BlogPosting",
        "TechArticle",
        "NewsArticle",
        "FAQPage",
        "HowTo",
        "WebApplication",
        "SoftwareApplication",
        "MobileApplication",
        "CollectionPage",
        "ItemList",
        "VideoObject",
    }
)


def iter_jsonld_nodes(obj: object):
    """Yield every dict node recursively inside a JSON-LD object or array."""
    if isinstance(obj, list):
        for item in obj:
            yield from iter_jsonld_nodes(item)
    elif isinstance(obj, dict):
        yield obj
        for v in obj.values():
            if isinstance(v, (dict, list)):
                yield from iter_jsonld_nodes(v)
SKIP_TAGS = frozenset({"script", "style", "svg", "noscript", "template"})
INLINE_PROSE_TAGS = frozenset({"strong", "em", "code", "b", "i", "a"})


class ProseAndLinkExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.skip_depth = 0
        self.in_body = False
        self.prose_chunks: list[str] = []
        self.links: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag == "body":
            self.in_body = True
        if tag in SKIP_TAGS:
            self.skip_depth += 1
            return
        if self.in_body and self.skip_depth == 0:
            if tag == "a":
                for k, v in attrs:
                    if k == "href" and v:
                        self.links.append(v)
            if tag not in INLINE_PROSE_TAGS:
                self.prose_chunks.append(" ")

    def handle_endtag(self, tag: str) -> None:
        if tag in SKIP_TAGS and self.skip_depth > 0:
            self.skip_depth -= 1
            return
        if self.in_body and self.skip_depth == 0 and tag not in INLINE_PROSE_TAGS:
            self.prose_chunks.append(" ")

    def handle_data(self, data: str) -> None:
        if self.in_body and self.skip_depth == 0:
            self.prose_chunks.append(data)


def build_valid_out_paths(out_dir: Path) -> set[str]:
    valid: set[str] = {"/"}
    for p in out_dir.rglob("*"):
        if not p.is_file():
            continue
        rel = p.relative_to(out_dir).as_posix()
        if rel.startswith("_next/"):
            continue
        valid.add("/" + rel)
        if rel.endswith(".html"):
            stem = rel[: -len(".html")]
            if stem == "index":
                valid.add("/")
            elif stem.endswith("/index"):
                valid.add("/" + stem[: -len("/index")])
            else:
                valid.add("/" + stem)
    return valid


def expected_locale_for(rel_path: str) -> tuple[str, str, bool]:
    """Return (expected_html_lang, expected_ws_inLanguage, is_localized)."""
    m = re.match(r"^blog/(es|pt-BR|ja|ko|zh|zh-Hant)/", rel_path)
    if m:
        bcp = LOCALE_DIR_MAP[m.group(1)]
        return bcp, bcp, True
    return "en", "en-US", False


def audit_html_document(
    rel_path: str,
    raw_bytes: bytes,
    valid_paths: set[str] | None,
    max_h1_kb: float = 12.0,
    max_localized_kb: float = 100.0,
) -> list[str]:
    errs: list[str] = []
    txt = raw_bytes.decode("utf-8", errors="replace")
    size_kb = len(raw_bytes) / 1024.0
    exp_lang, exp_ws, is_loc = expected_locale_for(rel_path)

    # 1. Zero localhost:3000 leaks
    if "localhost:3000" in txt:
        errs.append(f"{rel_path}: contains localhost:3000 leak")

    # 2. Exact <html lang> and content-language
    m_lang = re.search(r'<html[^>]*\blang="([^"]+)"', txt)
    if not m_lang or m_lang.group(1) != exp_lang:
        errs.append(f"{rel_path}: <html lang>={m_lang.group(1) if m_lang else 'MISSING'} (expected {exp_lang})")

    m_cl = re.search(r'http-equiv="content-language"\s+content="([^"]+)"', txt, re.I)
    if not m_cl or m_cl.group(1) != exp_lang:
        errs.append(f"{rel_path}: content-language={m_cl.group(1) if m_cl else 'MISSING'} (expected {exp_lang})")

    # 3. Non-homepage HTML size budget (< 100 KiB across all subpages, incl. localized)
    if rel_path != "index.html" and size_kb >= max_localized_kb:
        errs.append(f"{rel_path}: non-home HTML {size_kb:.1f} KiB >= {max_localized_kb:.0f} KiB budget")

    # 4. <h1> byte offset (skip <head> and <script> blocks when locating <h1>)
    body_start = txt.find("<body")
    search_from = body_start if body_start != -1 else 0
    m_h1 = re.search(r"<h1(?:\s|>)", txt[search_from:], re.I)
    h1_pos = (search_from + m_h1.start()) if m_h1 else -1
    if h1_pos != -1:
        h1_kb = len(txt[:h1_pos].encode("utf-8")) / 1024.0
        if h1_kb > max_h1_kb:
            errs.append(f"{rel_path}: <h1> at {h1_kb:.1f} KB > {max_h1_kb:.1f} KB limit")

    # 5. JSON-LD validity + root @graph after </main> + single-locale WebSite.inLanguage
    #    + no heavy JSON-LD before <h1> + no duplicate BreadcrumbList
    #    + every Article (incl. subclasses) author must point to #founder
    main_end = txt.find("</main>")
    found_root_graph = False
    breadcrumb_blocks = 0
    for idx, m in enumerate(JSON_LD_SCRIPT_RE.finditer(txt)):
        payload = m.group(1)
        try:
            obj = json.loads(payload)
        except json.JSONDecodeError as e:
            errs.append(f"{rel_path}: invalid JSON-LD block #{idx + 1}: {e}")
            continue

        block_heavy_reported = False
        for n in iter_jsonld_nodes(obj):
            ntypes = n.get("@type")
            type_set = set(ntypes) if isinstance(ntypes, list) else ({ntypes} if isinstance(ntypes, str) else set())
            if "BreadcrumbList" in type_set:
                breadcrumb_blocks += 1
            if not block_heavy_reported and (type_set & HEAVY_JSON_LD_TYPES) and h1_pos != -1 and m.start() < h1_pos:
                errs.append(f"{rel_path}: heavy JSON-LD ({sorted(type_set & HEAVY_JSON_LD_TYPES)[0]}) rendered BEFORE <h1>")
                block_heavy_reported = True
            if type_set & ARTICLE_TYPES:
                raw_author = n.get("author")
                authors = raw_author if isinstance(raw_author, list) else ([raw_author] if raw_author is not None else [])
                has_founder = any(
                    isinstance(a, dict) and str(a.get("@id", "")).endswith("#founder")
                    for a in authors
                )
                if not authors or not has_founder:
                    errs.append(f"{rel_path}: Article.author must reference #founder (got {raw_author!r})")
        if isinstance(obj, dict) and "@graph" in obj:
            ws_nodes = [n for n in obj["@graph"] if isinstance(n, dict) and n.get("@type") == "WebSite"]
            if ws_nodes:
                found_root_graph = True
                if main_end != -1 and m.start() < main_end:
                    errs.append(f"{rel_path}: root @graph JSON-LD rendered BEFORE </main>")
                ws_lang = ws_nodes[0].get("inLanguage")
                if ws_lang != exp_ws:
                    errs.append(f"{rel_path}: WebSite.inLanguage={ws_lang!r} (expected {exp_ws!r})")

    if breadcrumb_blocks > 1:
        errs.append(f"{rel_path}: duplicate BreadcrumbList JSON-LD blocks ({breadcrumb_blocks})")

    if not found_root_graph:
        errs.append(f"{rel_path}: missing root @graph WebSite JSON-LD")

    # 6. Prose extraction: template bugs, glued words, and internal links
    parser = ProseAndLinkExtractor()
    parser.feed(txt)
    prose = re.sub(r"\s+", " ", html_lib.unescape("".join(parser.prose_chunks)))

    for m in TEMPLATE_BUG_RE.finditer(prose):
        ctx = prose[max(0, m.start() - 25) : m.end() + 25]
        errs.append(f"{rel_path}: template bug {m.group(0)!r} in “…{ctx}…”")

    for m in GLUED_PROSE_RE.finditer(prose):
        # Korean prose normally omits a space before parentheses, e.g. `MemePouch(iPhone...)`
        if exp_lang == "ko" and m.group(0).startswith("MemePouch("):
            continue
        ctx = prose[max(0, m.start() - 20) : m.end() + 20]
        errs.append(f"{rel_path}: glued prose {m.group(0)!r} in “…{ctx}…”")

    # 6b. Structural SWC-stripped inline closing tag check (`</strong>Word`, `</code>bug`, `</strong>(`)
    html_no_scripts = re.sub(r"<(script|style)\b[^>]*>.*?</\1>", "", txt, flags=re.S)
    for m in GLUED_INLINE_HTML_RE.finditer(html_no_scripts):
        if exp_lang in ("zh-Hans", "zh-Hant", "ja", "ko"):
            # CJK typography legitimately places ASCII words or '(' right after CJK bold phrases
            prefix = html_no_scripts[max(0, m.start() - 12) : m.start()]
            if re.search(r"[\u3000-\u9fff\uac00-\ud7af]", prefix):
                continue
        ctx = html_no_scripts[max(0, m.start() - 25) : m.end() + 25]
        errs.append(f"{rel_path}: glued inline tag in “…{ctx}…”")

    if valid_paths is not None:
        for href in set(parser.links):
            if not href.startswith("/") or href.startswith("//"):
                continue
            clean = urlsplit(href).path.rstrip("/") or "/"
            if clean not in valid_paths:
                errs.append(f"{rel_path}: broken internal link {href!r}")

    return errs


def run_self_test() -> int:
    bad_html = (
        '<!doctype html><html lang="en"><head></head><body><main>'
        '<script id="bc" type="application/ld+json">[{"@type":"BreadcrumbList","itemListElement":[]}]</script>'
        '<script type="application/ld+json">{"@graph":[{"@type":"BlogPosting","author":[{"@type":"Organization","name":"MemePouch"}]},{"@type":"WebSite","inLanguage":["en","es"]}]}</script>'
        '<h1>Title</h1><p>Verdict:For users with undefined value and 2026MemePouch <a href="/">Link</a>Glued.</p>'
        '<a href="/does-not-exist">Broken</a><a href="http://localhost:3000/og">Leak</a>'
        '<script type="application/ld+json">{"@type":"WebPage","breadcrumb":{"@type":"BreadcrumbList","itemListElement":[]}}</script>'
        "</main></body></html>"
    ).encode("utf-8")
    errs = audit_html_document("blog/ja/sample.html", bad_html, {"/", "/blog"})
    checks = [
        ("localhost:3000 leak", any("localhost:3000" in e for e in errs)),
        ("wrong <html lang>", any("<html lang>" in e for e in errs)),
        ("missing content-language", any("content-language" in e for e in errs)),
        ("root JSON-LD before </main>", any("BEFORE </main>" in e for e in errs)),
        ("heavy JSON-LD (BlogPosting in @graph) before <h1>", any("BEFORE <h1>" in e for e in errs)),
        ("duplicate BreadcrumbList (top array + nested WebPage)", any("duplicate BreadcrumbList" in e for e in errs)),
        ("Article/BlogPosting author array without #founder", any("Article.author must reference #founder" in e for e in errs)),
        ("wrong WebSite.inLanguage", any("WebSite.inLanguage" in e for e in errs)),
        ("template bug undefined", any("undefined" in e for e in errs)),
        ("glued prose Verdict:For", any("Verdict:For" in e for e in errs)),
        ("glued prose 2026MemePouch", any("2026MemePouch" in e for e in errs)),
        ("glued inline </a>Glued", any("glued inline tag" in e for e in errs)),
        ("broken internal link", any("/does-not-exist" in e for e in errs)),
    ]
    failed = [name for name, ok in checks if not ok]
    for name, ok in checks:
        print(f"  {'✅' if ok else '❌'}  {name}")
    if failed:
        print(f"FAIL self-test missed: {failed}", file=sys.stderr)
        return 1
    print(f"PASS  check_rendered_html.py self-test caught all {len(checks)} bad HTML probes.")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--self-test", action="store_true")
    ap.add_argument("--max-h1-kb", type=float, default=12.0)
    ap.add_argument("--max-localized-kb", type=float, default=100.0)
    args = ap.parse_args()

    if args.self_test:
        return run_self_test()

    if not OUT_DIR.is_dir():
        print(f"FAIL: {OUT_DIR} missing — run `npm run build` first.", file=sys.stderr)
        return 1

    valid_paths = build_valid_out_paths(OUT_DIR)
    html_files = sorted(
        p for p in OUT_DIR.rglob("*.html") if p.name != "_not-found.html"
    )
    all_errs: list[str] = []
    for p in html_files:
        rel = p.relative_to(OUT_DIR).as_posix()
        all_errs.extend(
            audit_html_document(
                rel,
                p.read_bytes(),
                valid_paths,
                max_h1_kb=args.max_h1_kb,
                max_localized_kb=args.max_localized_kb,
            )
        )

    if all_errs:
        print(f"FAIL  {len(all_errs)} rendered HTML issues across {len(html_files)} pages:\n")
        for e in all_errs[:50]:
            print("  -", e)
        if len(all_errs) > 50:
            print(f"  ... and {len(all_errs) - 50} more")
        return 1

    print(
        f"PASS  {len(html_files)} rendered HTML pages passed all checks "
        f"(0 localhost leaks, 0 glued prose, 0 template bugs, 0 dead links, "
        f"all <h1> <= {args.max_h1_kb:.0f} KB, root JSON-LD > </main>, all localized < {args.max_localized_kb:.0f} KB)."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
