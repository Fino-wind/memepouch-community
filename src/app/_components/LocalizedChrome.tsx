import Link from "next/link";
import ReadingProgress from "@/app/_components/ReadingProgress";
import { APP_STORE_URL } from "@/app/site";

export type NonEnLocale = "es" | "pt-BR" | "ja" | "ko" | "zh-Hans" | "zh-Hant";

type ChromeCopy = {
  homeAria: string;
  navGuides: string;
  navFaq: string;
  navCompare: string;
  navDownload: string;
  footerTagline: string;
  footerChecker: string;
  footerPrivacy: string;
  footerSupport: string;
};

const CHROME_COPY: Record<NonEnLocale, ChromeCopy> = {
  es: {
    homeAria: "Inicio de MemePouch",
    navGuides: "Guías",
    navFaq: "FAQ",
    navCompare: "Comparar",
    navDownload: "Descargar",
    footerTagline:
      "Stickers de pantalla completa y GIFs hasta 50 fps para iPhone y iPad. Sin marca de agua ni cuenta.",
    footerChecker: "Verificador GIF",
    footerPrivacy: "Privacidad",
    footerSupport: "Soporte",
  },
  "pt-BR": {
    homeAria: "Início do MemePouch",
    navGuides: "Guias",
    navFaq: "FAQ",
    navCompare: "Comparar",
    navDownload: "Baixar",
    footerTagline:
      "Figurinhas em quadro inteiro e GIFs até 50 fps para iPhone e iPad. Sem marca d'água e sem conta.",
    footerChecker: "Verificador GIF",
    footerPrivacy: "Privacidade",
    footerSupport: "Suporte",
  },
  ja: {
    homeAria: "MemePouch ホーム",
    navGuides: "ガイド",
    navFaq: "FAQ",
    navCompare: "比較",
    navDownload: "入手",
    footerTagline:
      "iPhone・iPad対応のiMessageステッカー＆最大50fps GIF作成アプリ。自動切り抜き・透かしなし。",
    footerChecker: "GIFチェッカー",
    footerPrivacy: "プライバシー",
    footerSupport: "サポート",
  },
  ko: {
    homeAria: "MemePouch 홈",
    navGuides: "가이드",
    navFaq: "FAQ",
    navCompare: "비교",
    navDownload: "다운로드",
    footerTagline:
      "iPhone·iPad용 원본 아이메시지 스티커 및 최대 50fps GIF 제작 앱. 자동 누끼·워터마크 없음.",
    footerChecker: "GIF 검사기",
    footerPrivacy: "개인정보",
    footerSupport: "지원",
  },
  "zh-Hans": {
    homeAria: "MemePouch 首页",
    navGuides: "教程",
    navFaq: "常见问题",
    navCompare: "对比",
    navDownload: "下载",
    footerTagline:
      "iPhone & iPad 原生表情包与最高 50 fps 动图贴纸库。不自动抠图、无水印、无需账号。",
    footerChecker: "GIF 检测工具",
    footerPrivacy: "隐私政策",
    footerSupport: "技术支持",
  },
  "zh-Hant": {
    homeAria: "MemePouch 首頁",
    navGuides: "教學",
    navFaq: "常見問題",
    navCompare: "比較",
    navDownload: "下載",
    footerTagline:
      "iPhone & iPad 原生迷因與最高 50 fps 動態貼圖庫。不自動去背、無浮水印、免註冊帳號。",
    footerChecker: "GIF 檢測工具",
    footerPrivacy: "隱私權政策",
    footerSupport: "技術支援",
  },
};

export function LocalizedChrome({
  locale,
  children,
}: Readonly<{
  locale: NonEnLocale;
  children: React.ReactNode;
}>) {
  const c = CHROME_COPY[locale];

  return (
    <>
      <ReadingProgress />
      <nav className="fixed top-0 inset-x-0 z-50 bg-paper/85 backdrop-blur-xl border-b border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            href="/"
            aria-label={c.homeAria}
            className="flex items-center gap-2 group shrink-0 whitespace-nowrap"
          >
            <img
              src="/icon.png"
              alt=""
              width={32}
              height={32}
              className="w-8 h-8 rounded-[10px] shadow-sm -rotate-3 transition-transform group-hover:rotate-3 shrink-0"
            />
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-ink">
              MemePouch
            </span>
          </Link>

          <div className="hidden sm:flex items-center gap-5 text-sm font-medium text-ink-soft">
            <Link href="/blog" className="hover:text-ink transition-colors">
              {c.navGuides}
            </Link>
            <Link href="/faq" className="hover:text-ink transition-colors">
              {c.navFaq}
            </Link>
            <Link href="/compare" className="hover:text-ink transition-colors">
              {c.navCompare}
            </Link>
          </div>

          <a
            href={APP_STORE_URL}
            data-track-location="nav_button"
            className="inline-flex items-center gap-1.5 rounded-full bg-ink text-paper px-3.5 py-2 text-xs sm:text-sm font-semibold hover:bg-pouch transition-colors shrink-0 whitespace-nowrap"
          >
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 384 512"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
            </svg>
            {c.navDownload}
          </a>
        </div>
      </nav>

      <main className="flex-1">{children}</main>

      <footer className="mt-16 border-t border-line bg-cream">
        <div className="max-w-3xl mx-auto px-6 py-10 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <Link
              href="/"
              aria-label={c.homeAria}
              className="inline-flex items-center gap-2 shrink-0"
            >
              <img
                src="/icon.png"
                alt=""
                width={24}
                height={24}
                className="w-6 h-6 rounded-md -rotate-3"
              />
              <span className="font-display font-bold text-ink tracking-tight">
                MemePouch
              </span>
            </Link>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-ink-soft">
              <Link href="/blog" className="hover:text-ink transition-colors">
                {c.navGuides}
              </Link>
              <Link
                href="/tools/imessage-sticker-checker"
                className="hover:text-ink transition-colors"
              >
                {c.footerChecker}
              </Link>
              <Link href="/compare" className="hover:text-ink transition-colors">
                {c.navCompare}
              </Link>
              <Link href="/faq" className="hover:text-ink transition-colors">
                {c.navFaq}
              </Link>
              <Link href="/privacy" className="hover:text-ink transition-colors">
                {c.footerPrivacy}
              </Link>
              <Link href="/support" className="hover:text-ink transition-colors">
                {c.footerSupport}
              </Link>
            </div>
          </div>
          <p className="text-sm text-ink-soft leading-relaxed">
            {c.footerTagline}
          </p>
          <p className="text-xs text-ink-faint">
            {`© ${new Date().getFullYear()} MemePouch · iPhone & iPad (iOS 16+)`}
          </p>
        </div>
      </footer>
    </>
  );
}
