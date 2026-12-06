#!/usr/bin/env python3
"""Verify that every conversion page on memepouch.com shows a primary App Store download CTA
above the fold across iPhone, iPhone Duo, iPad (landscape & portrait), Desktop, and 320px narrow split view.

Runs against the built static `out/` directory via a local ThreadingHTTPServer + Dedicated Chrome 9333
background tab (never steals focus). Enforces:
  1. Explicit `a[data-above-fold-cta="true"]` present (no fragile fallback to inline text links)
  2. Real load completion (`Page.loadEventFired` + `document.readyState === "complete"` + `document.fonts.ready`)
  3. `prefers-reduced-motion: reduce` so entrance animations don't skew geometry or screenshots
  4. HTTP 200 / non-404 title, `window.scrollY === 0`, `opacity > 0`
  5. CTA sits strictly below fixed SiteNav (`r.top >= navRect.bottom`), inside vertical & horizontal viewport
  6. Sticky SiteNav Download pill is visible and fully inside bounds across all viewports (incl. 320px Slide Over)
  7. Zero horizontal overflow (`scrollWidth <= innerWidth + 1`) and zero console errors / JS exceptions

Usage:
  python3 scripts/ci/check_above_fold.py
  python3 scripts/ci/check_above_fold.py --screenshots /tmp/mp-af-shots
"""

from __future__ import annotations

import argparse
import base64
import http.server
import json
import pathlib
import re
import sys
import threading
import time
import urllib.request
import websocket

SITE_ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT_DIR = SITE_ROOT / "out"
CHROME_BASE = "http://127.0.0.1:9333"

# Real usable browser viewport heights (after Safari / desktop browser chrome bars).
VIEWPORTS = [
    ("iPhone", 390, 664, True),      # iPhone 15/16/17 Safari usable viewport
    ("iPhoneDuo", 660, 680, True),   # Foldable unfolded viewport
    ("iPadLand", 1024, 620, False),  # iPad landscape Safari (strictest vertical budget)
    ("iPadPort", 768, 880, True),    # iPad portrait Safari
    ("Desktop", 1280, 720, False),   # 13" laptop browser viewport
]

NARROW_CHECK = ("SlideOver320", 320, 664, True)

# Utility legal/support pages still carry the always-visible SiteNav Download pill,
# but are not required to embed a main-body download button.
NON_CONVERSION_PATHS = {"/privacy", "/support"}

SCREENSHOT_PAGES = [
    ("/", "home"),
    ("/blog/save-sticker-someone-sent-imessage", "friend-sticker"),
    ("/blog/save-stickers-to-camera-roll", "camera-roll"),
    ("/blog/save-tiktok-gifs-to-imessage", "tiktok-imessage"),
]


class StaticExportHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(OUT_DIR), **kwargs)

    def translate_path(self, path: str) -> str:
        p = super().translate_path(path).rstrip("/")
        pp = pathlib.Path(p)
        if pp.is_dir() and not (pp / "index.html").exists() and pathlib.Path(p + ".html").exists():
            return p + ".html"
        if not pp.exists() and pathlib.Path(p + ".html").exists():
            return p + ".html"
        return p

    def log_message(self, *args) -> None:
        pass


def load_sitemap_paths() -> list[str]:
    sm = OUT_DIR / "sitemap.xml"
    if not sm.is_file():
        sys.exit(f"Missing {sm} — run `npm run build` first.")
    locs = re.findall(r"<loc>([^<]+)</loc>", sm.read_text(encoding="utf-8"))
    paths = []
    for loc in locs:
        path = re.sub(r"^https?://[^/]+", "", loc) or "/"
        if path not in NON_CONVERSION_PATHS:
            paths.append(path)
    return paths


class CdpSession:
    def __init__(self) -> None:
        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
        ws_url = json.loads(opener.open(f"{CHROME_BASE}/json/version", timeout=5).read())["webSocketDebuggerUrl"]
        self.ws = websocket.create_connection(ws_url, timeout=30, suppress_origin=True)
        self.seq = 0
        self.tid: str | None = None
        self.sid: str | None = None
        self.errors: list[str] = []
        self._load_fired = False

    def open(self) -> None:
        self.tid = self.call("Target.createTarget", {"url": "about:blank", "background": True})["targetId"]
        self.sid = self.call("Target.attachToTarget", {"targetId": self.tid, "flatten": True})["sessionId"]
        self.call("Runtime.enable", sid=self.sid)
        self.call("Page.enable", sid=self.sid)
        self.call("Emulation.setFocusEmulationEnabled", {"enabled": True}, sid=self.sid)
        self.call(
            "Emulation.setEmulatedMedia",
            {"features": [{"name": "prefers-reduced-motion", "value": "reduce"}]},
            sid=self.sid,
        )

    def _handle_event(self, msg: dict) -> None:
        method = msg.get("method")
        if msg.get("sessionId") != self.sid:
            return
        if method == "Page.loadEventFired":
            self._load_fired = True
        elif method == "Runtime.exceptionThrown":
            desc = msg.get("params", {}).get("exceptionDetails", {}).get("text", "exception")
            self.errors.append(f"exception: {desc}")
        elif method == "Runtime.consoleAPICalled":
            params = msg.get("params", {})
            if params.get("type") == "error":
                args = " ".join(str(a.get("value") or a.get("description") or "") for a in params.get("args", []))
                self.errors.append(f"console.error: {args[:140]}")

    def call(self, method: str, params: dict | None = None, sid: str | None = None) -> dict:
        self.seq += 1
        target_id = self.seq
        msg = {"id": target_id, "method": method, "params": params or {}}
        if sid:
            msg["sessionId"] = sid
        self.ws.send(json.dumps(msg))
        while True:
            r = json.loads(self.ws.recv())
            if r.get("id") == target_id:
                if "error" in r:
                    raise RuntimeError(r["error"])
                return r.get("result", {})
            self._handle_event(r)

    def navigate_and_wait(self, url: str, timeout: float = 12.0) -> None:
        self.errors.clear()
        self._load_fired = False
        self.call("Page.navigate", {"url": url}, sid=self.sid)
        deadline = time.monotonic() + timeout
        self.ws.settimeout(0.25)
        try:
            while not self._load_fired and time.monotonic() < deadline:
                try:
                    self._handle_event(json.loads(self.ws.recv()))
                except websocket.WebSocketTimeoutException:
                    pass
        finally:
            self.ws.settimeout(30)
        # Ensure DOM complete, web fonts loaded, and scroll position strictly at 0 (never hang on background rAF)
        self.call(
            "Runtime.evaluate",
            {
                "expression": """(async () => {
                    if (document.readyState !== 'complete') {
                        await Promise.race([
                            new Promise(res => window.addEventListener('load', res, { once: true })),
                            new Promise(res => setTimeout(res, 4000)),
                        ]);
                    }
                    if (document.fonts && document.fonts.ready) {
                        await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]);
                    }
                    window.scrollTo(0, 0);
                    void document.documentElement.offsetHeight;
                    await new Promise(r => setTimeout(r, 60));
                    return true;
                })()""",
                "awaitPromise": True,
                "returnByValue": True,
            },
            sid=self.sid,
        )

    def reflow_at_top(self) -> None:
        self.call(
            "Runtime.evaluate",
            {
                "expression": """(async () => {
                    window.scrollTo(0, 0);
                    void document.documentElement.offsetHeight;
                    await new Promise(r => setTimeout(r, 50));
                    return true;
                })()""",
                "awaitPromise": True,
                "returnByValue": True,
            },
            sid=self.sid,
        )

    def close(self) -> None:
        try:
            if self.tid:
                try:
                    self.call("Target.closeTarget", {"targetId": self.tid})
                except Exception:
                    pass
        finally:
            try:
                self.ws.close()
            except Exception:
                pass


MEASURE_JS = """(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const overflow = document.documentElement.scrollWidth > w + 1;
    const title = document.title || '';
    const is404 = !title || /404|not found/i.test(title) || Boolean(document.querySelector('[data-track-location="not_found_cta"]'));
    const nav = document.querySelector('nav');
    const navBottom = nav ? Math.round(nav.getBoundingClientRect().bottom) : 0;
    const navBtn = document.querySelector('nav a[data-track-location="nav_button"]');
    let navVis = false;
    if (navBtn) {
        const nr = navBtn.getBoundingClientRect();
        navVis = nr.width > 0 && nr.height > 0 && nr.top >= 0 && nr.left >= 0 && nr.right <= w + 1 && nr.bottom <= h;
    }
    const primary = document.querySelector('a[data-above-fold-cta="true"]');
    if (!primary) return { found: false, navVis, overflow, is404, scrollY: window.scrollY };
    const r = primary.getBoundingClientRect();
    const cs = window.getComputedStyle(primary);
    const opacity = parseFloat(cs.opacity || '1');
    const visible = r.width > 0 && r.height > 0 && opacity > 0.5 && cs.visibility !== 'hidden' && cs.display !== 'none';
    const belowNav = r.top >= navBottom - 1;
    const inHoriz = r.left >= -1 && r.right <= w + 1;
    const inVert = r.bottom <= h;
    // Also detect accidental duplicate dark rounded-full App Store pills within first 700px of main content
    const darkPills = [...document.querySelectorAll('a[href*="apps.apple.com"]')].filter(a => {
        if (a.closest('nav') || a.closest('footer')) return false;
        const cls = a.className || '';
        const isDarkPill = cls.includes('rounded-full') && (cls.includes('bg-ink') || cls.includes('bg-slate-900'));
        const ar = a.getBoundingClientRect();
        return isDarkPill && ar.width > 0 && ar.top >= 0 && ar.top < 700;
    }).length;
    return {
        found: true,
        top: Math.round(r.top),
        bottom: Math.round(r.bottom),
        navBottom,
        navVis,
        overflow,
        is404,
        scrollY: Math.round(window.scrollY),
        visible,
        belowNav,
        inHoriz,
        inVert,
        darkPills,
    };
})()"""


def main() -> None:
    parser = argparse.ArgumentParser(description="Check above-the-fold CTA visibility across real viewports.")
    parser.add_argument("--screenshots", type=str, default="", help="Optional directory to save 4-device screenshots")
    parser.add_argument("--only", nargs="*", help="Optional subset of paths to check")
    args = parser.parse_args()

    paths = args.only if args.only else load_sitemap_paths()
    shot_dir = pathlib.Path(args.screenshots) if args.screenshots else None
    if shot_dir:
        shot_dir.mkdir(parents=True, exist_ok=True)
    shot_map = dict(SCREENSHOT_PAGES)

    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), StaticExportHandler)
    port = httpd.server_address[1]
    threading.Thread(target=httpd.serve_forever, daemon=True).start()

    cdp = CdpSession()
    try:
        cdp.open()
        failures: list[str] = []
        print(f"{'Page':50s} | {'iPhone':10s} | {'Duo':10s} | {'iPadL':10s} | {'iPadP':10s} | {'Desk':10s}")
        print("-" * 114)

        for path in paths:
            cells = []
            for vp_idx, (vp_name, w, h, mobile) in enumerate(VIEWPORTS):
                cdp.call(
                    "Emulation.setDeviceMetricsOverride",
                    {"width": w, "height": h, "deviceScaleFactor": 2, "mobile": mobile},
                    sid=cdp.sid,
                )
                if vp_idx == 0:
                    cdp.navigate_and_wait(f"http://127.0.0.1:{port}{path}")
                else:
                    cdp.reflow_at_top()
                info = cdp.call("Runtime.evaluate", {"expression": MEASURE_JS, "returnByValue": True}, sid=cdp.sid)["result"]["value"]
                js_errs = list(cdp.errors)

                if not info.get("found") or info.get("is404"):
                    tag = "404" if info.get("is404") else "NONE"
                    cells.append(tag)
                    failures.append(f"{path} [{vp_name}]: {tag}")
                else:
                    b = info["bottom"]
                    reasons = []
                    if not info["inVert"]:
                        reasons.append(f"OFF({b}/{h})")
                    if not info["belowNav"]:
                        reasons.append(f"OCCLUDED(top={info['top']}<nav={info['navBottom']})")
                    if not info["inHoriz"]:
                        reasons.append("HCLIP")
                    if not info["visible"]:
                        reasons.append("HIDDEN")
                    if not info["navVis"]:
                        reasons.append("NAV")
                    if info["overflow"]:
                        reasons.append("OVF")
                    if info["scrollY"] != 0:
                        reasons.append(f"SCROLL({info['scrollY']})")
                    if info["darkPills"] > 1:
                        reasons.append(f"DUP_CTA({info['darkPills']})")
                    if js_errs:
                        reasons.append(f"JSERR({len(js_errs)})")

                    if reasons:
                        cells.append(f"FAIL:{b}")
                        failures.append(f"{path} [{vp_name}]: {', '.join(reasons)} {js_errs[:2] if js_errs else ''}".strip())
                    else:
                        cells.append(f"OK:{b}/{h}")

                if shot_dir and path in shot_map and vp_name in ("iPhone", "iPhoneDuo", "iPadLand", "Desktop"):
                    shot = cdp.call("Page.captureScreenshot", {"format": "png"}, sid=cdp.sid)["data"]
                    (shot_dir / f"{shot_map[path]}-{vp_name}.png").write_bytes(base64.b64decode(shot))

            print(f"{path:50s} | {cells[0]:10s} | {cells[1]:10s} | {cells[2]:10s} | {cells[3]:10s} | {cells[4]:10s}")

        # Narrow 320px (iPad Slide Over) sanity check on home + flagship guide
        for narrow_path in ("/", "/blog/save-sticker-someone-sent-imessage"):
            vp_name, w, h, mobile = NARROW_CHECK
            cdp.call(
                "Emulation.setDeviceMetricsOverride",
                {"width": w, "height": h, "deviceScaleFactor": 2, "mobile": mobile},
                sid=cdp.sid,
            )
            cdp.navigate_and_wait(f"http://127.0.0.1:{port}{narrow_path}")
            info = cdp.call("Runtime.evaluate", {"expression": MEASURE_JS, "returnByValue": True}, sid=cdp.sid)["result"]["value"]
            if not (info.get("found") and info.get("navVis") and not info.get("overflow") and info.get("inVert") and info.get("inHoriz") and info.get("belowNav")):
                failures.append(f"{narrow_path} [{vp_name}]: {info}")
            else:
                print(f"  [OK] {vp_name} ({w}x{h}) {narrow_path}: bottom={info['bottom']}/{h}, navVis=True, overflow=False")

        print(f"\nChecked {len(paths)} pages × {len(VIEWPORTS)} viewports + 2 SlideOver320 checks = {len(paths) * len(VIEWPORTS) + 2} checks.")
        if failures:
            print(f"FAIL ({len(failures)} issues):")
            for f in failures[:25]:
                print("  -", f)
            sys.exit(1)
        print("PASS: 100% of conversion pages pass above-the-fold CTA, nav visibility, non-occlusion, single-CTA hygiene, 0 overflow, and 0 JS errors!")
    finally:
        cdp.close()
        httpd.shutdown()


if __name__ == "__main__":
    main()
