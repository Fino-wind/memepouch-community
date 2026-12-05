"use client";

import { useEffect, useRef, useState } from "react";
import { trackPromoVideoAction } from "../../lib/analytics";
import { APP_STORE_URL } from "../site";

type Chapter = {
  id: string;
  timeLabel: string;
  startSec: number;
  title: string;
  detail: string;
};

/**
 * Chapter start timestamps match video-factory/promo-remotion/src/timeline.ts (30 fps, 8f overlap)
 * so jumping lands cleanly after each transition settles.
 */
const CHAPTERS: readonly Chapter[] = [
  {
    id: "hook",
    timeLabel: "0:00",
    startSec: 0,
    title: "Keep the whole meme",
    detail: "Full frame, captions, and background intact without Apple's auto-cutout.",
  },
  {
    id: "search",
    timeLabel: "0:04",
    startSec: 3.8,
    title: "Search by mood offline",
    detail: "Type how a reaction feels right inside the iMessage drawer via Apple's Neural Engine.",
  },
  {
    id: "drag",
    timeLabel: "0:06",
    startSec: 6.55,
    title: "Drag friends' stickers into your vault",
    detail: "Long-press any third-party or animated sticker in chat and drop it straight in.",
  },
  {
    id: "screenshot",
    timeLabel: "0:09",
    startSec: 9.35,
    title: "Screenshot anything on screen",
    detail: "Crop in iOS preview, Share to MemePouch, and keep your Camera Roll clean.",
  },
  {
    id: "gif-loop",
    timeLabel: "0:15",
    startSec: 15.15,
    title: "Any clip to 50fps Smart Loop GIF",
    detail: "One-tap trim, automatic seam matching under 10 MB, synced through your own iCloud.",
  },
] as const;

const TOTAL_SECONDS = 32.6;

function formatClock(sec: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_SECONDS, Math.floor(sec)));
  const mins = Math.floor(clamped / 60);
  const rem = clamped % 60;
  return `${mins}:${rem.toString().padStart(2, "0")}`;
}

function getActiveChapterIndex(sec: number): number {
  for (let i = CHAPTERS.length - 1; i >= 0; i--) {
    if (sec >= CHAPTERS[i].startSec - 0.15) return i;
  }
  return 0;
}

export default function PromoFilmPlayer() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);
  const userMutedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(TOTAL_SECONDS);

  useEffect(() => {
    const video = videoRef.current;
    const container = sectionRef.current;
    if (!video || !container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && !userPausedRef.current) {
          video.play().catch(() => {
            // Autoplay blocked by browser policy; controls remain interactive.
          });
        } else if (!entry.isIntersecting && !video.paused) {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Clicking Hero's "Watch the 32s film" link is a valid user gesture — start from 0:00 with sound.
  useEffect(() => {
    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href="#demo-film"]');
      if (!anchor) return;
      const video = videoRef.current;
      if (!video) return;
      video.currentTime = 0;
      video.muted = false;
      userMutedRef.current = false;
      userPausedRef.current = false;
      setIsMuted(false);
      setCurrentTime(0);
      video.play().catch(() => {});
      trackPromoVideoAction("unmute", "hero_link", 0);
    };
    document.addEventListener("click", onAnchorClick);
    return () => document.removeEventListener("click", onAnchorClick);
  }, []);

  const activeIndex = getActiveChapterIndex(currentTime);
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const handleVideoClick = () => {
    const video = videoRef.current;
    if (!video) return;
    // First tap on a muted playing video turns sound on instead of unexpectedly pausing it.
    if (!video.paused && video.muted) {
      video.muted = false;
      userMutedRef.current = false;
      setIsMuted(false);
      trackPromoVideoAction("unmute", CHAPTERS[activeIndex]?.id, video.currentTime);
      return;
    }
    togglePlay();
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      if (video.muted && !userMutedRef.current) {
        video.muted = false;
        setIsMuted(false);
      }
      video.play().catch(() => {});
      trackPromoVideoAction("play", CHAPTERS[activeIndex]?.id, video.currentTime);
    } else {
      userPausedRef.current = true;
      video.pause();
      trackPromoVideoAction("pause", CHAPTERS[activeIndex]?.id, video.currentTime);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    userMutedRef.current = nextMuted;

    if (!nextMuted) {
      // If unmuting mid-loop, keep playing seamlessly; if paused, start playback.
      if (video.paused) {
        userPausedRef.current = false;
        video.play().catch(() => {});
      }
      trackPromoVideoAction("unmute", CHAPTERS[activeIndex]?.id, video.currentTime);
    } else {
      trackPromoVideoAction("mute", CHAPTERS[activeIndex]?.id, video.currentTime);
    }
  };

  const jumpToChapter = (chapter: Chapter) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = chapter.startSec;
    setCurrentTime(chapter.startSec);
    if (video.muted && !userMutedRef.current) {
      video.muted = false;
      setIsMuted(false);
    }
    userPausedRef.current = false;
    video.play().catch(() => {});
    trackPromoVideoAction("chapter_click", chapter.id, chapter.startSec);
  };

  const replayWithSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.muted = false;
    userMutedRef.current = false;
    setIsMuted(false);
    setCurrentTime(0);
    userPausedRef.current = false;
    video.play().catch(() => {});
    trackPromoVideoAction("replay", "hook", 0);
  };

  const seekByClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const video = videoRef.current;
    if (!video || duration <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const nextSec = ratio * duration;
    video.currentTime = nextSec;
    setCurrentTime(nextSec);
    if (video.muted && !userMutedRef.current) {
      video.muted = false;
      setIsMuted(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="demo-film"
      aria-labelledby="demo-film-heading"
      className="max-w-6xl mx-auto px-6 pb-24 scroll-mt-24"
    >
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ink text-paper p-7 sm:p-10 lg:p-14 shadow-lifted">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sun/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 right-10 w-80 h-80 rounded-full bg-pouch/14 blur-3xl"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,350px)_1fr] gap-10 lg:gap-14 items-center">
          {/* Left: 9:16 crisp film canvas (the video already renders its own iPhone bezel — no nested phone frame) */}
          <div className="mx-auto w-full max-w-[320px] sm:max-w-[344px]">
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[2rem] bg-[#0f0e0d] ring-1 ring-paper/15 shadow-lifted">
              <video
                ref={videoRef}
                className="block h-full w-full object-cover cursor-pointer"
                src="/video/memepouch-demo.mp4"
                poster="/img/promo-poster.webp"
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="MemePouch 32-second iPhone product walkthrough"
                onClick={handleVideoClick}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onLoadedMetadata={(e) => {
                  const d = e.currentTarget.duration;
                  if (Number.isFinite(d) && d > 0) setDuration(d);
                }}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              />
            </div>

            {/* External control dock below the video so bottom captions in the film are never obscured */}
            <div className="mt-3 rounded-2xl bg-paper/[0.06] border border-paper/12 px-4 py-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleVideoClick}
                    aria-label={isPlaying ? "Pause walkthrough video" : "Play walkthrough video"}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-paper/14 text-paper hover:bg-paper/24 transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <rect x="6" y="4" width="4" height="16" rx="1" />
                        <rect x="14" y="4" width="4" height="16" rx="1" />
                      </svg>
                    ) : (
                      <svg className="w-3.5 h-3.5 translate-x-[1px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M6 4.75a1 1 0 0 1 1.5-.86l12.25 7.25a1 1 0 0 1 0 1.72L7.5 20.11A1 1 0 0 1 6 19.25V4.75Z" />
                      </svg>
                    )}
                  </button>

                  <span className="text-sm font-semibold text-paper/85 tabular-nums">
                    {formatClock(currentTime)} / {formatClock(duration)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-pressed={!isMuted}
                  className={
                    isMuted
                      ? "inline-flex items-center gap-1.5 rounded-full bg-sun px-3.5 py-1.5 text-sm font-bold text-ink hover:bg-paper transition-colors cursor-pointer"
                      : "inline-flex items-center gap-1.5 rounded-full bg-paper/15 px-3.5 py-1.5 text-sm font-semibold text-paper hover:bg-paper/25 transition-colors cursor-pointer"
                  }
                >
                  {isMuted ? (
                    <>
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5 6 9H2v6h4l5 4V5Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9.5 9.5 0 0 1 0 14" />
                      </svg>
                      Sound on
                    </>
                  ) : (
                    <>
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5 6 9H2v6h4l5 4V5ZM22 9l-6 6m0-6 6 6" />
                      </svg>
                      Mute
                    </>
                  )}
                </button>
              </div>

              {/* Clickable scrub bar */}
              <button
                type="button"
                onClick={seekByClick}
                aria-label="Seek walkthrough video timeline"
                className="mt-2.5 block w-full py-1.5 cursor-pointer"
              >
                <span className="block h-1.5 w-full overflow-hidden rounded-full bg-paper/20">
                  <span
                    className="block h-full rounded-full bg-sun transition-transform origin-left"
                    style={{ width: `${progressPct}%` }}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Right: Editorial walkthrough narrative + interactive chapter rail */}
          <div className="flex flex-col">
            <h2
              id="demo-film-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-paper leading-[1.08] text-balance"
            >
              See all four workflows in 32 seconds.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-paper/80 leading-relaxed max-w-xl">
              Real iPhone footage, zero mockups. Tap any step below to jump straight to that moment, or turn on sound for the full walkthrough.
            </p>

            {/* Interactive chapter list */}
            <ol className="mt-8 space-y-2.5" aria-label="Video chapters">
              {CHAPTERS.map((chapter, idx) => {
                const active = idx === activeIndex;
                return (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      onClick={() => jumpToChapter(chapter)}
                      aria-current={active ? "step" : undefined}
                      className={`w-full text-left rounded-2xl px-4 py-3.5 border transition-colors cursor-pointer flex items-start gap-4 ${
                        active
                          ? "bg-paper/12 border-sun/65 text-paper"
                          : "bg-paper/[0.03] border-paper/10 text-paper/80 hover:bg-paper/[0.08] hover:border-paper/25"
                      }`}
                    >
                      <span
                        className={`mt-0.5 shrink-0 font-semibold text-sm tabular-nums ${
                          active ? "text-sun" : "text-paper/70"
                        }`}
                      >
                        {chapter.timeLabel}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-bold text-base text-paper leading-snug">
                          {chapter.title}
                        </span>
                        <span className="mt-0.5 block text-sm text-paper/80 leading-relaxed">
                          {chapter.detail}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Bottom actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={APP_STORE_URL}
                data-track-location="promo_video_cta"
                className="inline-flex items-center gap-2 rounded-full bg-paper px-7 py-3.5 text-base font-bold text-ink hover:bg-sun transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                </svg>
                Download on the App Store
              </a>

              <button
                type="button"
                onClick={replayWithSound}
                className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-5 py-3.5 text-sm font-semibold text-paper/90 hover:border-paper/60 hover:text-paper transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5" />
                </svg>
                Replay from 0:00 with sound
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
