"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { APP_STORE_URL } from "@/app/site";
import {
  type CompressPreset,
  type CompressResult,
  IMESSAGE_LIMIT_BYTES,
  STICKER_LIMIT_BYTES,
  compressFramesForIMessage,
  decodeGifFrames,
  extractVideoFrames,
} from "./_lib/gifEncoder";

type ToolMode = "gif" | "video";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function readVideoDuration(file: File): Promise<{ width: number; height: number; duration: number }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    video.preload = "metadata";
    video.onloadedmetadata = () => {
      URL.revokeObjectURL(url);
      resolve({
        width: video.videoWidth || 0,
        height: video.videoHeight || 0,
        duration: Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 3,
      });
    };
    video.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read this video file in your browser."));
    };
    video.src = url;
  });
}

export default function GifCompressorClient() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<ToolMode>("gif");
  const [dragging, setDragging] = useState(false);
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [videoDuration, setVideoDuration] = useState<number>(0);

  // Shared & mode-specific controls
  const [preset, setPreset] = useState<CompressPreset>("sticker_500kb");
  const [maxWidth, setMaxWidth] = useState<number>(360);
  const [frameSkip, setFrameSkip] = useState<number>(1);
  const [maxColors, setMaxColors] = useState<number>(128);
  const [trimStart, setTrimStart] = useState<number>(0);
  const [trimEnd, setTrimEnd] = useState<number>(3);
  const [videoFps, setVideoFps] = useState<number>(16.7);

  // Processing & output
  const [busy, setBusy] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [progressLabel, setProgressLabel] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CompressResult | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
      if (outputUrl) URL.revokeObjectURL(outputUrl);
    };
  }, [sourceUrl, outputUrl]);

  const selectPreset = useCallback((next: CompressPreset) => {
    setPreset(next);
    if (next === "sticker_500kb") {
      setMaxWidth(360);
      setFrameSkip(1);
      setMaxColors(128);
    } else if (next === "imessage_10mb") {
      setMaxWidth(600);
      setFrameSkip(1);
      setMaxColors(256);
    }
  }, []);

  const handleFile = useCallback(
    async (file: File) => {
      setError(null);
      setResult(null);
      if (outputUrl) {
        URL.revokeObjectURL(outputUrl);
        setOutputUrl(null);
      }

      const lower = file.name.toLowerCase();
      const isGif = file.type === "image/gif" || lower.endsWith(".gif");
      const isVideo =
        file.type.startsWith("video/") || /\.(mp4|mov|m4v|webm)$/i.test(lower);

      if (!isGif && !isVideo) {
        setError("Please select a .gif file or a short .mp4, .mov, or .webm video clip.");
        return;
      }

      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
      const nextUrl = URL.createObjectURL(file);
      setSourceUrl(nextUrl);
      setSourceFile(file);

      if (isVideo) {
        setMode("video");
        try {
          const meta = await readVideoDuration(file);
          setVideoDuration(meta.duration);
          setTrimStart(0);
          setTrimEnd(Number(Math.min(meta.duration, 4).toFixed(1)));
        } catch (err) {
          setError(err instanceof Error ? err.message : "Could not read video metadata.");
        }
      } else {
        setMode("gif");
        setVideoDuration(0);
      }
    },
    [outputUrl, sourceUrl],
  );

  const runCompression = useCallback(async () => {
    if (!sourceFile || busy) return;
    setBusy(true);
    setError(null);
    setProgressPct(2);
    setProgressLabel("Starting local encoder…");

    try {
      const frames =
        mode === "video"
          ? await extractVideoFrames(
              sourceFile,
              trimStart,
              trimEnd,
              videoFps,
              maxWidth,
              (pct, label) => {
                setProgressPct(pct);
                setProgressLabel(label);
              },
            )
          : await decodeGifFrames(await sourceFile.arrayBuffer(), (pct, label) => {
              setProgressPct(pct);
              setProgressLabel(label);
            });

      if (frames.length === 0) {
        throw new Error("Could not extract any frames from this file.");
      }

      const out = await compressFramesForIMessage(frames, {
        preset,
        maxWidth,
        frameSkip: mode === "gif" ? frameSkip : 1,
        maxColors,
        preserveTransparency: mode === "gif",
        onProgress: (pct, label) => {
          setProgressPct(pct);
          setProgressLabel(label);
        },
      });

      const blob = new Blob([new Uint8Array(out.bytes)], { type: "image/gif" });
      const nextOutUrl = URL.createObjectURL(blob);
      if (outputUrl) URL.revokeObjectURL(outputUrl);
      setOutputUrl(nextOutUrl);
      setResult(out);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to compress this file.");
    } finally {
      setBusy(false);
    }
  }, [
    busy,
    frameSkip,
    maxColors,
    maxWidth,
    mode,
    outputUrl,
    preset,
    sourceFile,
    trimEnd,
    trimStart,
    videoFps,
  ]);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file) void handleFile(file);
    },
    [handleFile],
  );

  const downloadFileName = sourceFile
    ? `${sourceFile.name.replace(/\.[^.]+$/, "")}-imessage.gif`
    : "memepouch-compressed.gif";

  const savingsPct =
    sourceFile && result && sourceFile.size > 0
      ? Math.round(((sourceFile.size - result.bytes.byteLength) / sourceFile.size) * 100)
      : null;

  return (
    <div className="not-prose">
      {/* Mode selector */}
      <div className="mb-4 inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-xs">
        <button
          type="button"
          onClick={() => setMode("gif")}
          className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
            mode === "gif"
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Compress GIF
        </button>
        <button
          type="button"
          onClick={() => setMode("video")}
          className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
            mode === "video"
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          MP4 / Video to GIF
        </button>
      </div>

      {/* Dropzone */}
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
        className={`rounded-3xl border-2 border-dashed p-7 sm:p-10 text-center cursor-pointer transition-[border-color,background-color,transform] ${
          dragging
            ? "border-blue-500 bg-blue-50/70 scale-[1.01]"
            : "border-slate-300 bg-white hover:border-blue-400 hover:bg-slate-50/70"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/gif,video/mp4,video/quicktime,video/webm,.gif,.mp4,.mov,.m4v,.webm"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void handleFile(file);
          }}
        />
        <div className="mx-auto mb-3.5 w-11 h-11 rounded-2xl bg-slate-900 text-white flex items-center justify-center">
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5-5m0 0l5 5m-5-5v12"
            />
          </svg>
        </div>
        <p className="text-base sm:text-lg font-bold text-slate-900 mb-1">
          {sourceFile
            ? `${sourceFile.name} (${formatBytes(sourceFile.size)})`
            : mode === "gif"
              ? "Drop a .gif file here — or tap to choose"
              : "Drop an .mp4, .mov, or .webm clip here — or tap to choose"}
        </p>
        <p className="text-xs sm:text-sm text-slate-500">
          Works with GIFs and saved X, Reddit, or screen-recorded MP4s ·{" "}
          <strong>100% local in your browser</strong> (zero uploads)
        </p>
      </div>

      {/* Presets & Controls */}
      {sourceFile && (
        <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Target iMessage Preset
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
            {(
              [
                {
                  id: "sticker_500kb",
                  title: "Under 500 KB",
                  sub: "Apple MSSticker cap",
                },
                {
                  id: "imessage_10mb",
                  title: "Under 10 MB",
                  sub: "High-detail GIF attachment",
                },
                {
                  id: "custom",
                  title: "Custom Settings",
                  sub: "Pick width, FPS & colors",
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => selectPreset(opt.id)}
                className={`rounded-2xl border p-3.5 text-left transition-colors ${
                  preset === opt.id
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-900 hover:border-slate-400"
                }`}
              >
                <p className="text-sm font-bold">{opt.title}</p>
                <p
                  className={`text-xs mt-0.5 ${
                    preset === opt.id ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {opt.sub}
                </p>
              </button>
            ))}
          </div>

          {mode === "video" && sourceUrl && (
            <div className="mb-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <video
                src={sourceUrl}
                controls
                muted
                playsInline
                className="mx-auto max-h-56 rounded-xl bg-black mb-4"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block text-xs font-semibold text-slate-700">
                  Start (sec)
                  <input
                    type="number"
                    min={0}
                    max={Math.max(0, Number((videoDuration - 0.1).toFixed(1)))}
                    step={0.1}
                    value={trimStart}
                    onChange={(e) => {
                      const v = Math.max(0, Number(e.target.value) || 0);
                      setTrimStart(v);
                      if (trimEnd <= v) setTrimEnd(Number(Math.min(videoDuration, v + 1).toFixed(1)));
                    }}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                  />
                </label>
                <label className="block text-xs font-semibold text-slate-700">
                  End (sec, max 10s span)
                  <input
                    type="number"
                    min={Number((trimStart + 0.1).toFixed(1))}
                    max={Number(Math.min(videoDuration || 10, trimStart + 10).toFixed(1))}
                    step={0.1}
                    value={trimEnd}
                    onChange={(e) => {
                      const v = Number(e.target.value) || trimStart + 1;
                      setTrimEnd(Math.min(videoDuration || 10, trimStart + 10, Math.max(trimStart + 0.1, v)));
                    }}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                  />
                </label>
                <label className="block text-xs font-semibold text-slate-700">
                  Frame Rate
                  <select
                    value={videoFps}
                    onChange={(e) => setVideoFps(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                  >
                    <option value={10}>10 fps (smallest)</option>
                    <option value={12.5}>12.5 fps</option>
                    <option value={16.7}>16.7 fps (balanced)</option>
                    <option value={20}>20 fps</option>
                    <option value={25}>25 fps (smooth)</option>
                    <option value={33.3}>33.3 fps</option>
                    <option value={50}>50 fps (max GIF89a)</option>
                  </select>
                </label>
              </div>
            </div>
          )}

          {(preset === "custom" || mode === "video") && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
              <label className="block text-xs font-semibold text-slate-700">
                Max Width: <span className="text-slate-900">{maxWidth} px</span>
                <input
                  type="range"
                  min={180}
                  max={600}
                  step={20}
                  value={maxWidth}
                  onChange={(e) => setMaxWidth(Number(e.target.value))}
                  className="mt-2 w-full accent-slate-900"
                />
              </label>

              {mode === "gif" && (
                <label className="block text-xs font-semibold text-slate-700">
                  Frame Sampling
                  <select
                    value={frameSkip}
                    onChange={(e) => setFrameSkip(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                  >
                    <option value={1}>Keep every frame</option>
                    <option value={2}>Keep every 2nd frame</option>
                    <option value={3}>Keep every 3rd frame</option>
                  </select>
                </label>
              )}

              <label className="block text-xs font-semibold text-slate-700">
                Palette Colors
                <select
                  value={maxColors}
                  onChange={(e) => setMaxColors(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                >
                  <option value={256}>256 colors (highest detail)</option>
                  <option value={128}>128 colors (balanced)</option>
                  <option value={64}>64 colors (compact)</option>
                  <option value={32}>32 colors (ultra-small)</option>
                </select>
              </label>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={busy}
              onClick={() => void runCompression()}
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 disabled:opacity-50 transition-colors"
            >
              {busy
                ? progressLabel || "Encoding…"
                : mode === "video"
                  ? "Convert Clip to Looping GIF"
                  : "Compress GIF Locally"}
            </button>
            {busy && (
              <div className="flex-1 min-w-[160px]">
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-slate-900 transition-[width] duration-200"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-800">
          {error}
        </div>
      )}

      {/* Result Card */}
      {result && outputUrl && sourceFile && (
        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Encoded Locally in Browser
              </p>
              <h2 className="text-xl font-bold text-slate-900">
                {formatBytes(sourceFile.size)} → {formatBytes(result.bytes.byteLength)}
                {savingsPct !== null && savingsPct > 0 ? ` (-${savingsPct}%)` : ""}
              </h2>
            </div>
            <span
              className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-bold ${
                result.bytes.byteLength <= STICKER_LIMIT_BYTES
                  ? "bg-emerald-100 text-emerald-900 border-emerald-200"
                  : result.bytes.byteLength <= IMESSAGE_LIMIT_BYTES
                    ? "bg-blue-100 text-blue-900 border-blue-200"
                    : "bg-amber-100 text-amber-900 border-amber-200"
              }`}
            >
              {result.bytes.byteLength <= STICKER_LIMIT_BYTES
                ? "Under 500 KB Cap"
                : result.bytes.byteLength <= IMESSAGE_LIMIT_BYTES
                  ? "Under 10 MB Attachment Cap"
                  : "Over 10 MB — Shorten Clip"}
            </span>
          </div>

          <div className="mb-6 rounded-2xl bg-slate-50 border border-slate-100 p-4 flex justify-center">
            <img
              src={outputUrl}
              alt="Compressed looping GIF preview"
              className="max-h-64 w-auto rounded-xl shadow-xs"
            />
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-100">
              <dt className="text-xs text-slate-500">Output Size</dt>
              <dd className="text-base font-bold text-slate-900 mt-0.5">
                {formatBytes(result.bytes.byteLength)}
              </dd>
            </div>
            <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-100">
              <dt className="text-xs text-slate-500">Dimensions</dt>
              <dd className="text-base font-bold text-slate-900 mt-0.5">
                {result.width} × {result.height}
              </dd>
            </div>
            <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-100">
              <dt className="text-xs text-slate-500">Frames / FPS</dt>
              <dd className="text-base font-bold text-slate-900 mt-0.5">
                {result.frameCount}f · {result.avgFps ? `${result.avgFps.toFixed(1)} fps` : "static"}
              </dd>
            </div>
            <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-100">
              <dt className="text-xs text-slate-500">Duration / Colors</dt>
              <dd className="text-base font-bold text-slate-900 mt-0.5">
                {result.durationSec.toFixed(2)}s · {result.colorsUsed}c
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
            <a
              href={outputUrl}
              download={downloadFileName}
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-slate-800 transition-colors"
            >
              Download .gif
            </a>
            <Link
              href="/tools/imessage-sticker-checker"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
            >
              Inspect in Sticker Checker
            </Link>
            <a
              href={APP_STORE_URL}
              data-track-location="tool_compressor_cta"
              className="inline-flex items-center justify-center rounded-full border border-blue-200 bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-900 hover:bg-blue-100 transition-colors"
            >
              Do This in 1 Tap on iPhone →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
