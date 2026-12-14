import posthog from "posthog-js";
import { APP_STORE_PT, SITE_URL } from "../app/site";

export const POSTHOG_KEY = "phc_yjc6B7uRtk747KVsWLnTPieif4dqg8oTfUuDQdJkVdDC";
export const POSTHOG_HOST = "https://eu.i.posthog.com";
export const POSTHOG_UI_HOST = "https://eu.posthog.com";
export const CT_SESSION_KEY = "mp_ct";
export const AI_SESSION_KEY = "mp_ai_source";

/**
 * 常见 AI 推荐来源特征表
 */
const AI_ENGINES: Record<string, string> = {
  "chatgpt.com": "chatgpt",
  "chat.openai.com": "chatgpt",
  "openai.com": "chatgpt",
  "perplexity.ai": "perplexity",
  "ai.perplexity.app": "perplexity",
  "perplexity.app": "perplexity",
  "claude.ai": "claude",
  "anthropic.com": "claude",
  "gemini.google.com": "gemini",
  "copilot.microsoft.com": "copilot",
  "copilot.cloud.microsoft": "copilot",
  "grok.com": "grok",
  "poe.com": "poe",
  "you.com": "you",
  "phind.com": "phind",
  "genspark.ai": "genspark",
  "deepseek.com": "deepseek",
  "kimi.com": "kimi",
  "mistral.ai": "mistral",
  "qwen.ai": "qwen",
  "doubao.com": "doubao",
  "duck.ai": "duckai",
  "meta.ai": "meta_ai",
  "felo.ai": "felo",
};

/** Exact bare UTM token aliases (deliberately excludes ambiguous words like "you"). */
const AI_UTM_ALIASES: Record<string, string> = {
  chatgpt: "chatgpt",
  openai: "chatgpt",
  perplexity: "perplexity",
  claude: "claude",
  anthropic: "claude",
  gemini: "gemini",
  copilot: "copilot",
  grok: "grok",
  poe: "poe",
  phind: "phind",
  genspark: "genspark",
  deepseek: "deepseek",
  kimi: "kimi",
  mistral: "mistral",
  qwen: "qwen",
  doubao: "doubao",
  duckai: "duckai",
  felo: "felo",
};

export interface AiSourceDetection {
  isAi: boolean;
  engine: string | null;
  rawSource: string;
}

/**
 * 检测当前访问是否来自 AI 引擎推荐或大模型语料投喂 (llms.txt)
 * 严格使用整词/域名后缀匹配，杜绝 utm_source=youtube 误中 you.com 或 poetry 误中 poe。
 */
export function detectAiSource(): AiSourceDetection {
  if (typeof window === "undefined") {
    return { isAi: false, engine: null, rawSource: "" };
  }

  const q = new URLSearchParams(window.location.search);
  const utm = (q.get("utm_source") || q.get("ref") || q.get("source") || "").trim().toLowerCase();

  if (utm) {
    // 1. 命中我们自己埋在 llms.txt、MCP 或 Prompt 中的专属来源
    if (utm.includes("llmstxt") || utm.includes("ai_agent")) {
      return { isAi: true, engine: "llmstxt_agent", rawSource: utm };
    }

    // 2. 精确域名/子域匹配（如 chatgpt.com、perplexity.ai、you.com）
    const utmHost = utm.replace(/^www\./, "");
    for (const [domain, name] of Object.entries(AI_ENGINES)) {
      if (utmHost === domain || utmHost.endsWith("." + domain)) {
        return { isAi: true, engine: name, rawSource: utm };
      }
    }

    // 3. 按分隔符拆词精确匹配裸引擎名（排除 you 防误伤 youtube）
    const tokens = utm.split(/[^a-z0-9]+/).filter(Boolean);
    for (const tok of tokens) {
      if (AI_UTM_ALIASES[tok]) {
        return { isAi: true, engine: AI_UTM_ALIASES[tok], rawSource: utm };
      }
    }
  }

  // 4. 检查 referrer 域名（严格后缀锚定）
  let refHost = "";
  try {
    refHost = new URL(document.referrer).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    // safe
  }

  if (refHost) {
    for (const [domain, name] of Object.entries(AI_ENGINES)) {
      if (refHost === domain || refHost.endsWith("." + domain)) {
        return { isAi: true, engine: name, rawSource: refHost };
      }
    }
  }

  return { isAi: false, engine: null, rawSource: "" };
}

/** 读取当前 session 已记忆的 AI 来源（防止 SPA 导航丢掉 URL 参数后覆写 AI 属性）。 */
export function getSessionAiSource(): AiSourceDetection {
  const live = detectAiSource();
  if (live.isAi) return live;
  if (typeof window !== "undefined") {
    try {
      const saved = sessionStorage.getItem(AI_SESSION_KEY);
      if (saved) {
        return { isAi: true, engine: saved, rawSource: saved };
      }
    } catch {
      // safe
    }
  }
  return live;
}

/**
 * 判断是否是正式生产域名。
 * 🔴 严禁在 localhost / 127.0.0.1 / Vercel preview 等非正式域名上打生产事件，
 * 防止本地开发或预览污染生产 Web analytics 指标（2026-10-10 实踩教训）。
 */
export function isProductionHost(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const targetHost = new URL(SITE_URL).hostname;
    return window.location.hostname === targetHost;
  } catch {
    return false;
  }
}

/**
 * 初始化 PostHog（高级功能全量打满）
 */
export function initPostHog(): void {
  if (typeof window === "undefined") return;

  // 如果已经在运行中，不重复 init
  if ((window as unknown as { __posthog_initialized?: boolean }).__posthog_initialized) {
    return;
  }

  const isProd = isProductionHost();

  // 即使在本地非正式域名，也打标避免重复
  (window as unknown as { __posthog_initialized?: boolean }).__posthog_initialized = true;

  if (!isProd) {
    console.debug("[PostHog] Non-production environment detected, production events suppressed.");
    return;
  }

  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    ui_host: POSTHOG_UI_HOST,
    defaults: "2025-05-24",
    person_profiles: "identified_only",

    // ──────────────── 1. 会话录屏 100% 满格开启 (Session Recording) ────────────────
    disable_session_recording: false,
    session_recording: {
      maskAllInputs: true,
      maskTextSelector: undefined, // 营销官网公开文本不打码，完整还原阅读轨迹
      recordCrossOriginIframes: false,
    },

    // ──────────────── 2. 核心 Web 性能与 Web Vitals ────────────────
    capture_performance: true,

    // ──────────────── 3. 前端未捕获异常与 Promise 错误捕获 ────────────────
    capture_exceptions: true,

    // ──────────────── 4. 热力图、死点与 Rage Clicks 分析 ────────────────
    autocapture: true,
    capture_pageview: "history_change",
    capture_pageleave: true,
    persistence: "localStorage",

    loaded: (ph) => {
      // 注册 super-property 确保所有事件带 app 标签
      ph.register({ app: "memepouch-web" });

      // 内部流量永久打标：访问 ?ph_internal=1 标记自己，排除在面板之外
      try {
        const params = new URLSearchParams(window.location.search);
        if (params.has("ph_internal")) {
          window.localStorage.setItem("ph_internal", "1");
        }
        if (window.localStorage.getItem("ph_internal") === "1") {
          ph.register({ internal: true });
        }
      } catch {
        // Safari private mode safe
      }

      // 清除旧版本误写入 localStorage 的持久化归因桶，改为 session 级注入
      ph.unregister("appstore_ct");
      try {
        const ct = sessionStorage.getItem(CT_SESSION_KEY);
        if (ct) {
          ph.register_for_session({ appstore_ct: ct });
        }
      } catch {
        // safe
      }

      // ──────────────── 5. AI 推荐来源 Session Super Properties 注入 ────────────────
      // 清除旧版本误写入 localStorage 的持久化 AI 属性，改为仅当前 session 生效，防止后续自然搜索/直接访问被污染
      ph.unregister("is_ai_referral");
      ph.unregister("ai_source_engine");
      const ai = detectAiSource();
      if (ai.isAi && ai.engine) {
        try {
          sessionStorage.setItem(AI_SESSION_KEY, ai.engine);
        } catch {
          // safe
        }
        ph.register_for_session({
          is_ai_referral: true,
          ai_source_engine: ai.engine,
        });
      } else {
        const savedAi = getSessionAiSource();
        if (savedAi.isAi && savedAi.engine) {
          ph.register_for_session({
            is_ai_referral: true,
            ai_source_engine: savedAi.engine,
          });
        }
      }
    },
  });
}

/**
 * 结构化上报：App Store 点击转化（全站第一核心转化漏斗）
 */
export interface AppStoreClickProps {
  location:
    | "nav_button"
    | "mobile_menu"
    | "hero_primary"
    | "promo_video_cta"
    | "bottom_banner"
    | "blog_above_fold"
    | "blog_direct_answer"
    | "blog_direct_answer_card"
    | "blog_bottom_cta"
    | "blog_banner"
    | "blog_inline"
    | "blog_index_cta"
    | "faq_cta"
    | "faq_bottom_cta"
    | "compare_cta"
    | "compare_bottom_cta"
    | "alternatives_cta"
    | "alternatives_bottom_cta"
    | "press_cta"
    | "press_bottom_cta"
    | "tool_cta"
    | "tool_checker_cta"
    | "tool_compressor_cta"
    | "footer_cta"
    | "footer_link"
    | "not_found_cta"
    | "unknown";
  page_path?: string;
  page_title?: string;
  blog_slug?: string;
  ct?: string;
  target_url?: string;
}

export function trackAppStoreClick(props: AppStoreClickProps): void {
  if (typeof window === "undefined") return;

  const currentPath = props.page_path || window.location.pathname;
  let detectedSlug = props.blog_slug;
  if (!detectedSlug && currentPath.startsWith("/blog/")) {
    detectedSlug = currentPath.replace(/^\/blog\//, "").split("/")[0] || undefined;
  }

  let ct = props.ct;
  if (!ct) {
    try {
      ct = sessionStorage.getItem(CT_SESSION_KEY) || undefined;
    } catch {
      // safe
    }
  }

  const ai = getSessionAiSource();

  const payload = {
    location: props.location,
    page_path: currentPath,
    page_title: props.page_title || document.title,
    blog_slug: detectedSlug,
    ct: ct || (ai.isAi ? "ai" : "site_web"),
    pt: APP_STORE_PT,
    target_url: props.target_url,
    referrer: document.referrer || undefined,
    is_ai_referral: ai.isAi,
    ai_source_engine: ai.engine,
  };

  if (!isProductionHost()) {
    console.debug("[PostHog Event: app_store_clicked]", payload);
    return;
  }

  posthog.capture("app_store_clicked", payload);
}

/**
 * 结构化上报：AI 访客着陆专属事件（大模型 GEO 转化第一步）
 */
export function trackAiReferralLanded(engine: string, rawSource: string): void {
  if (typeof window === "undefined") return;

  const payload = {
    ai_engine: engine,
    raw_source: rawSource,
    landing_page: window.location.pathname,
    referrer: document.referrer || undefined,
  };

  if (!isProductionHost()) {
    console.debug("[PostHog Event: ai_referral_landed]", payload);
    return;
  }

  posthog.capture("ai_referral_landed", payload);
}

/**
 * 结构化上报：博客长文阅读深度（GEO 与 SEO 内容消费里程碑）
 */
export interface BlogReadMilestoneProps {
  slug: string;
  depth: 25 | 50 | 75 | 100;
  reading_time_sec: number;
  page_title?: string;
}

export function trackBlogReadMilestone(props: BlogReadMilestoneProps): void {
  if (typeof window === "undefined") return;

  const payload = {
    slug: props.slug,
    depth: props.depth,
    reading_time_sec: Math.round(props.reading_time_sec),
    page_title: props.page_title || document.title,
  };

  if (!isProductionHost()) {
    console.debug("[PostHog Event: blog_read_milestone]", payload);
    return;
  }

  posthog.capture("blog_read_milestone", payload);

  // 如果达到 100%，额外发一条完成事件，方便漏斗直连
  if (props.depth === 100) {
    posthog.capture("blog_read_completed", {
      slug: props.slug,
      reading_time_sec: Math.round(props.reading_time_sec),
      page_title: props.page_title || document.title,
    });
  }
}

/**
 * 结构化上报：用户开始阅读博客（滚动超过 5%）
 */
export function trackBlogReadStarted(slug: string): void {
  if (typeof window === "undefined") return;

  const payload = {
    slug,
    page_title: document.title,
  };

  if (!isProductionHost()) {
    console.debug("[PostHog Event: blog_read_started]", payload);
    return;
  }

  posthog.capture("blog_read_started", payload);
}

/**
 * 结构化上报：用户复制网页内容（看访客拷走了哪段核心技巧/GEO答案）
 */
export function trackContentCopied(copiedSnippet: string, charCount: number): void {
  if (typeof window === "undefined") return;

  const ai = getSessionAiSource();

  const payload = {
    copied_length: charCount,
    copied_preview: copiedSnippet.slice(0, 80),
    page_path: window.location.pathname,
    is_ai_referral: ai.isAi,
    ai_source_engine: ai.engine,
  };

  if (!isProductionHost()) {
    console.debug("[PostHog Event: content_copied]", payload);
    return;
  }

  posthog.capture("content_copied", payload);
}

/**
 * 结构化上报：深度停留访客（Engaged Visitor，停留超过特定秒数）
 */
export function trackEngagedVisit(seconds: number): void {
  if (typeof window === "undefined") return;

  const payload = {
    duration_seconds: seconds,
    page_path: window.location.pathname,
  };

  if (!isProductionHost()) {
    console.debug("[PostHog Event: engaged_visit]", payload);
    return;
  }

  posthog.capture("engaged_visit", payload);
}

/**
 * 结构化上报：FAQ 问答项展开/折叠
 */
export function trackFaqToggle(question: string, isExpanded: boolean, pagePath?: string): void {
  if (typeof window === "undefined") return;

  const payload = {
    question: question.slice(0, 150),
    is_expanded: isExpanded,
    page_path: pagePath || window.location.pathname,
  };

  if (!isProductionHost()) {
    console.debug("[PostHog Event: faq_toggled]", payload);
    return;
  }

  posthog.capture("faq_toggled", payload);
}

/**
 * 结构化上报：导航点击
 */
export function trackNavClick(label: string, destination: string): void {
  if (typeof window === "undefined") return;

  const payload = {
    label,
    destination,
    source_path: window.location.pathname,
  };

  if (!isProductionHost()) {
    console.debug("[PostHog Event: nav_clicked]", payload);
    return;
  }

  posthog.capture("nav_clicked", payload);
}

/**
 * 结构化上报：外链点击
 */
export function trackExternalLink(destination: string, label?: string): void {
  if (typeof window === "undefined") return;

  const payload = {
    destination,
    label: label || destination,
    source_path: window.location.pathname,
  };

  if (!isProductionHost()) {
    console.debug("[PostHog Event: external_link_clicked]", payload);
    return;
  }

  posthog.capture("external_link_clicked", payload);
}

/**
 * 结构化上报：官网 32s 演示宣传片主动交互（仅在用户主动开声/切章/控制时触发，避免噪音）
 */
export function trackPromoVideoAction(
  action: "unmute" | "mute" | "chapter_click" | "play" | "pause" | "replay",
  chapter?: string,
  positionSec?: number
): void {
  if (typeof window === "undefined") return;

  const payload = {
    action,
    chapter,
    position_sec: positionSec !== undefined ? Math.round(positionSec * 10) / 10 : undefined,
    page_path: window.location.pathname,
  };

  if (!isProductionHost()) {
    console.debug("[PostHog Event: promo_video_interaction]", payload);
    return;
  }

  posthog.capture("promo_video_interaction", payload);
}

/**
 * 前端手动异常捕获工具
 */
export function captureException(error: unknown, extra?: Record<string, unknown>): void {
  if (typeof window === "undefined") return;

  if (!isProductionHost()) {
    console.error("[PostHog Exception Captured]", error, extra);
    return;
  }

  if (error instanceof Error) {
    posthog.captureException(error, extra);
  } else {
    posthog.capture("client_error", {
      error_message: String(error),
      ...extra,
    });
  }
}

export { posthog };
