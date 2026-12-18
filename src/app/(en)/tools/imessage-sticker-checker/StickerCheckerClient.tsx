"use client";

import { useCallback, useRef, useState } from "react";
import { APP_STORE_URL } from "@/app/site";

type CheckVerdict = "pass" | "warn" | "fail";

type InspectionReport = {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  width: number;
  height: number;
  kind: "static" | "gif" | "video";
  // GIF specific
  frameCount?: number;
  avgFps?: number;
  durationSec?: number;
  loopsForever?: boolean;
  // Static PNG specific
  hasAlphaChannel?: boolean;
  // Verdicts
  sizeVerdict: CheckVerdict;
  sizeMessage: string;
  routeLabel: string;
  routeDetail: string;
  tips: string[];
};

const STATIC_LIMIT_BYTES = 500 * 1024; // Apple MSSticker 500 KB cap
const GIF_LIMIT_BYTES = 10 * 1024 * 1024; // iMessage insertAttachment 10 MB practical cap

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Pure client-side binary GIF87a / GIF89a parser (zero uploads, zero dependencies).
 * Walks the Logical Screen Descriptor, Graphic Control Extensions (0x21 0xF9),
 * NETSCAPE2.0 loop block, and Image Descriptors (0x2C) to extract exact width,
 * height, frame count, real FPS, duration, and loop flag.
 */
function parseGifBinary(buf: ArrayBuffer): {
  width: number;
  height: number;
  frameCount: number;
  durationSec: number;
  avgFps: number;
  loopsForever: boolean;
} | null {
  const bytes = new Uint8Array(buf);
  if (bytes.length < 14) return null;
  const sig = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5]);
  if (sig !== "GIF87a" && sig !== "GIF89a") return null;

  const width = bytes[6] | (bytes[7] << 8);
  const height = bytes[8] | (bytes[9] << 8);
  const packed = bytes[10];
  let offset = 13;

  // Skip Global Color Table
  if (packed & 0x80) {
    const gctSize = 3 * (1 << ((packed & 0x07) + 1));
    offset += gctSize;
  }

  let frameCount = 0;
  let totalCs = 0; // centiseconds (1/100s)
  let pendingDelayCs = 10; // default 100ms if omitted
  let loopsForever = false;

  const skipSubBlocks = () => {
    while (offset < bytes.length) {
      const len = bytes[offset++];
      if (len === 0) break;
      offset += len;
    }
  };

  while (offset < bytes.length) {
    const introducer = bytes[offset++];
    if (introducer === 0x3b) break; // Trailer

    if (introducer === 0x21) {
      if (offset >= bytes.length) break;
      const label = bytes[offset++];
      if (label === 0xf9 && offset + 5 < bytes.length) {
        // Graphic Control Extension
        const blockSize = bytes[offset++];
        if (blockSize >= 4) {
          const delayCs = bytes[offset + 1] | (bytes[offset + 2] << 8);
          // Browsers and iOS clamp 0–1 cs delays to 10 cs (100ms), while >=2 cs is exact (50 fps max)
          pendingDelayCs = delayCs >= 2 ? delayCs : 10;
        }
        offset += blockSize;
        if (offset < bytes.length && bytes[offset] === 0) offset++;
      } else if (label === 0xff && offset < bytes.length) {
        // Application Extension (check NETSCAPE2.0)
        const blockSize = bytes[offset++];
        if (blockSize === 11 && offset + 11 <= bytes.length) {
          const appId = String.fromCharCode(...bytes.slice(offset, offset + 11));
          offset += 11;
          if (appId === "NETSCAPE2.0" && offset + 4 <= bytes.length) {
            const subLen = bytes[offset];
            if (subLen >= 3 && bytes[offset + 1] === 1) {
              const loopCount = bytes[offset + 2] | (bytes[offset + 3] << 8);
              loopsForever = loopCount === 0;
            }
          }
          skipSubBlocks();
        } else {
          offset += blockSize;
          skipSubBlocks();
        }
      } else {
        skipSubBlocks();
      }
    } else if (introducer === 0x2c) {
      // Image Descriptor
      if (offset + 9 > bytes.length) break;
      frameCount++;
      totalCs += pendingDelayCs;
      pendingDelayCs = 10;
      const imgPacked = bytes[offset + 8];
      offset += 9;
      if (imgPacked & 0x80) {
        const lctSize = 3 * (1 << ((imgPacked & 0x07) + 1));
        offset += lctSize;
      }
      if (offset < bytes.length) offset++; // LZW minimum code size
      skipSubBlocks();
    } else {
      break;
    }
  }

  const durationSec = totalCs / 100;
  const avgFps = frameCount > 1 && durationSec > 0 ? frameCount / durationSec : 0;
  return { width, height, frameCount, durationSec, avgFps, loopsForever };
}

function pngHasAlpha(buf: ArrayBuffer): boolean | undefined {
  const bytes = new Uint8Array(buf);
  if (bytes.length < 26) return undefined;
  // PNG signature
  if (bytes[0] !== 0x89 || bytes[1] !== 0x50 || bytes[2] !== 0x4e || bytes[3] !== 0x47) {
    return undefined;
  }
  // IHDR color type is at byte 25: 4 = grayscale+alpha, 6 = RGBA
  const colorType = bytes[25];
  if (colorType === 4 || colorType === 6) return true;
  // Check for tRNS chunk (palette transparency) in first 4KB
  const limit = Math.min(bytes.length - 4, 4096);
  for (let i = 26; i < limit; i++) {
    if (bytes[i] === 0x74 && bytes[i + 1] === 0x52 && bytes[i + 2] === 0x4e && bytes[i + 3] === 0x53) {
      return true;
    }
  }
  return false;
}

function readImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not decode image dimensions"));
    };
    img.src = url;
  });
}

function readVideoMetadata(file: File): Promise<{ width: number; height: number; durationSec: number }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    video.preload = "metadata";
    video.onloadedmetadata = () => {
      URL.revokeObjectURL(url);
      resolve({
        width: video.videoWidth,
        height: video.videoHeight,
        durationSec: Number.isFinite(video.duration) ? video.duration : 0,
      });
    };
    video.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read video metadata in this browser"));
    };
    video.src = url;
  });
}

export default function StickerCheckerClient() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<InspectionReport | null>(null);

  const inspectFile = useCallback(async (file: File) => {
    setError(null);
    const lowerName = file.name.toLowerCase();
    const isGif = file.type === "image/gif" || lowerName.endsWith(".gif");
    const isVideo =
      file.type.startsWith("video/") || /\.(mp4|mov|m4v|webm)$/i.test(lowerName);
    const isImage =
      file.type.startsWith("image/") || /\.(png|jpe?g|webp|heic|heif)$/i.test(lowerName);

    if (!isGif && !isVideo && !isImage) {
      setError("Please choose a PNG, JPEG, WebP, GIF, MP4, or MOV file.");
      return;
    }

    try {
      if (isGif) {
        const buf = await file.arrayBuffer();
        const parsed = parseGifBinary(buf);
        if (!parsed) {
          setError("This file does not look like a valid GIF87a / GIF89a image.");
          return;
        }
        const over10mb = file.size > GIF_LIMIT_BYTES;
        const over500kb = file.size > STATIC_LIMIT_BYTES;
        const isSingleFrame = parsed.frameCount <= 1;
        const over200Frames = parsed.frameCount > 200;
        const tips: string[] = [];

        if (over10mb) {
          tips.push(
            `At ${formatBytes(file.size)}, this GIF exceeds iMessage's 10 MB attachment ceiling and will be rejected on direct GIF import. Compress it under 10 MB first with our free browser GIF compressor, or re-create it from the original video in MemePouch (7-tier 50 → 10 fps ladder auto-fits under 10 MB).`,
          );
        } else if (isSingleFrame) {
          tips.push(
            "Single-frame GIF detected — MemePouch keeps .gif files unmodified and routes 1-frame GIFs via iMessage's ≤10 MB attachment path instead of .heics or static MSSticker. Save or import as PNG/JPEG if you want bubble peel-and-stick.",
          );
        } else if (over200Frames) {
          tips.push(
            `At ${parsed.frameCount} frames (over the 200-frame ceiling for hardware .heics MSStickers), MemePouch skips .heics encoding and sends this GIF unmodified via iMessage's ≤10 MB attachment path (full animation preserved, tap-to-send rather than bubble peel).`,
          );
        } else if (over500kb) {
          tips.push(
            `Raw GIF is ${formatBytes(file.size)} (>500 KB) with ${parsed.frameCount} frames (≤200). On iOS 18+, MemePouch hardware-encodes it into a ≤500 KB transparent .heics MSSticker so it can peel onto chat bubbles once prepared; if the encoded .heics still exceeds 500 KB (or on iOS 16/17), it automatically falls back to iMessage's ≤10 MB attachment path.`,
          );
        } else {
          tips.push(
            `Fits under Apple's 500 KB and 200-frame envelope (${parsed.frameCount} frames) — on iOS 18+, MemePouch delivers a native .heics MSSticker with bubble peel-and-stick once prepared (and ≤10 MB attachment fallback on iOS 16/17).`,
          );
        }

        if (parsed.frameCount > 1 && parsed.avgFps > 0 && parsed.avgFps < 15) {
          tips.push(
            `Frame rate is ${parsed.avgFps.toFixed(1)} fps, which looks choppy. Re-creating from the original video in MemePouch supports up to 50 fps with perceptual Smart Loop.`,
          );
        }
        if (parsed.frameCount > 1 && !parsed.loopsForever) {
          tips.push(
            "No NETSCAPE2.0 infinite-loop header detected — this GIF may stop playing after one cycle in Messages.",
          );
        }

        const sizeMessage = over10mb
          ? `Too large for iMessage (${formatBytes(file.size)} > 10 MB limit)`
          : isSingleFrame
            ? `Single-frame GIF (${formatBytes(file.size)} / 10 MB max · sends inline; use PNG/JPEG for bubble peel)`
            : over200Frames
              ? `Ready for 10 MB attachment path (${formatBytes(file.size)}, ${parsed.frameCount} frames > 200-frame .heics cap)`
              : over500kb
                ? `Ready for iMessage (${formatBytes(file.size)} / 10 MB max · eligible for iOS 18+ .heics)`
                : `Ready for iMessage (${formatBytes(file.size)} — under 500 KB & 200-frame limits)`;

        const routeLabel = over10mb
          ? "Compress Under 10 MB First (or Re-encode from Original Video)"
          : isSingleFrame
            ? "10 MB Attachment Path (Single-Frame GIF)"
            : over200Frames
              ? "10 MB Animated Attachment Path (>200 Frames)"
              : over500kb
                ? "iOS 18+ .heics MSSticker (≤ 500 KB) / 10 MB Fallback"
                : "Native Animated MSSticker (.heics ≤ 500 KB on iOS 18+)";

        const routeDetail = over10mb
          ? "Files over 10 MB cannot send directly through iMessage's attachment limit or import as raw GIFs in MemePouch. Shrink this GIF under 10 MB with our free local browser compressor, or import the original video into MemePouch so the 7-tier encoder auto-fits under 10 MB."
          : isSingleFrame
            ? "Only 1 frame detected inside a .gif container. MemePouch preserves raw GIF bytes and routes single-frame GIFs through iMessage's ≤10 MB attachment path (tap-to-send inline); convert to PNG or JPEG if you want a ≤500 KB static MSSticker that peels onto chat bubbles."
            : over200Frames
              ? `Because ${parsed.frameCount} frames exceeds the 200-frame hardware .heics limit, MemePouch routes this file directly through iMessage's unmodified ≤10 MB attachment path (keeps full motion cleanly inline; tap-to-send only).`
              : over500kb
                ? "On iOS 18+, MemePouch tries hardware-encoding ≤200-frame GIFs into a ≤500 KB transparent .heics MSSticker for native sizing and peel-and-stick once prepared; if the encoded .heics still exceeds 500 KB (or on iOS 16/17), it falls back cleanly to iMessage's unmodified ≤10 MB attachment path (tap-to-send)."
                : "Under both 500 KB and 200 frames — on iOS 18+, MemePouch hardware-encodes to transparent .heics MSSticker for crisp native sizing and aspect-fit bubble peel-and-stick once prepared (with automatic 10 MB attachment fallback on iOS 16/17).";

        setReport({
          fileName: file.name,
          mimeType: file.type || "image/gif",
          sizeBytes: file.size,
          width: parsed.width,
          height: parsed.height,
          kind: "gif",
          frameCount: parsed.frameCount,
          avgFps: parsed.avgFps,
          durationSec: parsed.durationSec,
          loopsForever: parsed.loopsForever,
          sizeVerdict: over10mb ? "fail" : "pass",
          sizeMessage,
          routeLabel,
          routeDetail,
          tips,
        });
        return;
      }

      if (isVideo) {
        const meta = await readVideoMetadata(file);
        const tips = [
          "iMessage cannot send raw MP4/MOV clips as looping stickers — they send as tap-to-play video players instead.",
          meta.durationSec > 10
            ? `Clip is ${meta.durationSec.toFixed(1)}s long. MemePouch trims up to 10 seconds (2–4s loops best) and finds the cleanest seam with Smart Loop.`
            : `Great length (${meta.durationSec.toFixed(1)}s) for a looping reaction GIF. Share directly to MemePouch to convert at up to 50 fps with zero watermarks.`,
        ];
        setReport({
          fileName: file.name,
          mimeType: file.type || "video",
          sizeBytes: file.size,
          width: meta.width,
          height: meta.height,
          kind: "video",
          durationSec: meta.durationSec,
          sizeVerdict: "warn",
          sizeMessage: `Raw video (${formatBytes(file.size)}) — needs conversion to GIF for iMessage stickers`,
          routeLabel: "Convert to Looping GIF (Up to 50 fps, ≤ 10 MB)",
          routeDetail:
            "Share this clip into MemePouch on iPhone to trim up to 10s, apply Smart Loop, and auto-fit under iMessage's 10 MB ceiling.",
          tips,
        });
        return;
      }

      // Static image
      const [dims, buf] = await Promise.all([readImageDimensions(file), file.arrayBuffer()]);
      const alpha = pngHasAlpha(buf);
      const over500kb = file.size > STATIC_LIMIT_BYTES;
      const tips: string[] = [];

      if (over500kb) {
        tips.push(
          `At ${formatBytes(file.size)}, this static image exceeds Apple's 500 KB MSSticker limit. MemePouch automatically compresses static stickers to ≤ 500 KB so you can still peel and stick them onto iMessage bubbles.`,
        );
      } else {
        tips.push(
          "Under Apple's 500 KB MSSticker limit — ready to send or drag onto any iMessage chat bubble.",
        );
      }
      if (alpha === true) {
        tips.push(
          "True RGBA transparency detected. Apple's Photos cutout often adds jagged edges or strips captions; MemePouch preserves original alpha channels cleanly.",
        );
      } else if (dims.width > 618 || dims.height > 618) {
        tips.push(
          `Dimensions are ${dims.width}×${dims.height} px. Apple's recommended large iMessage sticker canvas is 618×618 px — MemePouch scales automatically while keeping the entire frame (no auto-cutout).`,
        );
      }

      setReport({
        fileName: file.name,
        mimeType: file.type || "image",
        sizeBytes: file.size,
        width: dims.width,
        height: dims.height,
        kind: "static",
        hasAlphaChannel: alpha,
        sizeVerdict: over500kb ? "warn" : "pass",
        sizeMessage: over500kb
          ? `Over Apple's 500 KB static MSSticker limit (${formatBytes(file.size)}) — needs auto-compression`
          : `Passes Apple's 500 KB static MSSticker limit (${formatBytes(file.size)})`,
        routeLabel: "Static MSSticker Path (≤ 500 KB · Can Stick to Bubbles)",
        routeDetail:
          "Static stickers under 500 KB can be tapped into messages or dragged onto chat bubbles like native Apple stickers.",
        tips,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not inspect this file.");
    }
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file) void inspectFile(file);
    },
    [inspectFile],
  );

  const badgeStyle: Record<CheckVerdict, string> = {
    pass: "bg-emerald-100 text-emerald-900 border-emerald-200",
    warn: "bg-amber-100 text-amber-900 border-amber-200",
    fail: "bg-rose-100 text-rose-900 border-rose-200",
  };

  const badgeLabel: Record<CheckVerdict, string> = {
    pass: "iMessage Ready",
    warn: "Needs Optimization",
    fail: "Exceeds iMessage Limit",
  };

  return (
    <div className="not-prose">
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`rounded-3xl border-2 border-dashed p-8 sm:p-12 text-center cursor-pointer transition-[border-color,background-color,transform] ${
          dragging
            ? "border-blue-500 bg-blue-50/70 scale-[1.01]"
            : "border-slate-300 bg-white hover:border-blue-400 hover:bg-slate-50/70"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/gif,image/png,image/jpeg,image/webp,video/mp4,video/quicktime,.gif,.png,.jpg,.jpeg,.webp,.mp4,.mov"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void inspectFile(file);
          }}
        />
        <div className="mx-auto mb-4 w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5-5m0 0l5 5m-5-5v12" />
          </svg>
        </div>
        <p className="text-lg font-bold text-slate-900 mb-1">
          Drop a sticker, GIF, or video clip here — or tap to choose
        </p>
        <p className="text-sm text-slate-500">
          Supports PNG, JPEG, WebP, GIF, MP4, MOV · <strong>100% local in your browser</strong>{" "}(files never leave your device)
        </p>
      </div>

      {error && (
        <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-800">
          {error}
        </div>
      )}

      {report && (
        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Inspection Result
              </p>
              <h2 className="text-xl font-bold text-slate-900 break-all">{report.fileName}</h2>
            </div>
            <span
              className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-bold ${badgeStyle[report.sizeVerdict]}`}
            >
              {badgeLabel[report.sizeVerdict]}
            </span>
          </div>

          <p className="text-sm sm:text-base font-semibold text-slate-900 mb-5">
            {report.sizeMessage}
          </p>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-100">
              <dt className="text-xs text-slate-500">File Size</dt>
              <dd className="text-base font-bold text-slate-900 mt-0.5">
                {formatBytes(report.sizeBytes)}
              </dd>
            </div>
            <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-100">
              <dt className="text-xs text-slate-500">Dimensions</dt>
              <dd className="text-base font-bold text-slate-900 mt-0.5">
                {report.width} × {report.height}
              </dd>
            </div>
            {report.kind === "gif" && (
              <>
                <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-100">
                  <dt className="text-xs text-slate-500">Frames / FPS</dt>
                  <dd className="text-base font-bold text-slate-900 mt-0.5">
                    {report.frameCount}f · {report.avgFps ? `${report.avgFps.toFixed(1)} fps` : "static"}
                  </dd>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-100">
                  <dt className="text-xs text-slate-500">Duration / Loop</dt>
                  <dd className="text-base font-bold text-slate-900 mt-0.5">
                    {report.durationSec?.toFixed(2)}s · {report.loopsForever ? "Infinite" : "Once"}
                  </dd>
                </div>
              </>
            )}
            {report.kind === "video" && (
              <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-100 col-span-2">
                <dt className="text-xs text-slate-500">Clip Duration</dt>
                <dd className="text-base font-bold text-slate-900 mt-0.5">
                  {report.durationSec?.toFixed(2)}s (MemePouch trims up to 10s)
                </dd>
              </div>
            )}
            {report.kind === "static" && (
              <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-100 col-span-2">
                <dt className="text-xs text-slate-500">Transparency / Limit</dt>
                <dd className="text-base font-bold text-slate-900 mt-0.5">
                  {report.hasAlphaChannel === true
                    ? "RGBA Alpha · 500 KB max"
                    : "Opaque · 500 KB max"}
                </dd>
              </div>
            )}
          </dl>

          <div className="rounded-2xl bg-blue-50/60 border border-blue-100 p-4 mb-5">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">
              Recommended iMessage Delivery Route
            </p>
            <p className="text-sm font-semibold text-slate-900">{report.routeLabel}</p>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">{report.routeDetail}</p>
          </div>

          <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5 mb-6">
            {report.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-4 border-t border-slate-100">
            <a
              href={APP_STORE_URL}
              data-track-location="tool_checker_cta"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-slate-800 transition"
            >
              Auto-Optimize &amp; Send in iMessage with MemePouch
            </a>
            <span className="text-xs sm:text-sm text-slate-500">
              iPhone · Auto 500 KB / 10 MB sizing · Up to 50 fps
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
