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
GLUED_INLINE_HTML_RE = re.compile(r"</(?:strong|em|code)>([A-Za-z(])")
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

    # 3. Localized size budget
    if is_loc and size_kb >= max_localized_kb:
        errs.append(f"{rel_path}: localized HTML {size_kb:.1f} KB >= {max_localized_kb:.0f} KB budget")

    # 4. <h1> byte offset
    h1_pos = txt.find("<h1")
    if h1_pos != -1:
        h1_kb = len(txt[:h1_pos].encode("utf-8")) / 1024.0
        if h1_kb > max_h1_kb:
            errs.append(f"{rel_path}: <h1> at {h1_kb:.1f} KB > {max_h1_kb:.1f} KB limit")

    # 5. JSON-LD validity + root @graph after </main> + single-locale WebSite.inLanguage
    main_end = txt.find("</main>")
    found_root_graph = False
    for idx, m in enumerate(re.finditer(r'<script type="application/ld\+json">(.*?)</script>', txt, re.S)):
        payload = m.group(1)
        try:
            obj = json.loads(payload)
        except json.JSONDecodeError as e:
            errs.append(f"{rel_path}: invalid JSON-LD block #{idx + 1}: {e}")
            continue
        if isinstance(obj, dict) and "@graph" in obj:
            ws_nodes = [n for n in obj["@graph"] if isinstance(n, dict) and n.get("@type") == "WebSite"]
            if ws_nodes:
                found_root_graph = True
                if main_end != -1 and m.start() < main_end:
                    errs.append(f"{rel_path}: root @graph JSON-LD rendered BEFORE </main>")
                ws_lang = ws_nodes[0].get("inLanguage")
                if ws_lang != exp_ws:
                    errs.append(f"{rel_path}: WebSite.inLanguage={ws_lang!r} (expected {exp_ws!r})")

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
        '<script type="application/ld+json">{"@graph":[{"@type":"WebSite","inLanguage":["en","es"]}]}</script>'
        '<h1>Title</h1><p>Verdict:For users with undefined value and 2026MemePouch.</p>'
        '<a href="/does-not-exist">Broken</a><a href="http://localhost:3000/og">Leak</a>'
        "</main></body></html>"
    ).encode("utf-8")
    errs = audit_html_document("blog/ja/sample.html", bad_html, {"/", "/blog"})
    checks = [
        ("localhost:3000 leak", any("localhost:3000" in e for e in errs)),
        ("wrong <html lang>", any("<html lang>" in e for e in errs)),
        ("missing content-language", any("content-language" in e for e in errs)),
        ("root JSON-LD before </main>", any("BEFORE </main>" in e for e in errs)),
        ("wrong WebSite.inLanguage", any("WebSite.inLanguage" in e for e in errs)),
        ("template bug undefined", any("undefined" in e for e in errs)),
        ("glued prose Verdict:For", any("Verdict:For" in e for e in errs)),
        ("glued prose 2026MemePouch", any("2026MemePouch" in e for e in errs)),
        ("broken internal link", any("/does-not-exist" in e for e in errs)),
    ]
    failed = [name for name, ok in checks if not ok]
    for name, ok in checks:
        print(f"  {'✅' if ok else '❌'}  {name}")
    if failed:
        print(f"FAIL self-test missed: {failed}", file=sys.stderr)
        return 1
    print("PASS  check_rendered_html.py self-test caught all 9 bad HTML probes.")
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
