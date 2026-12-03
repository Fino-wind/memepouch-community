import type { Metadata } from "next";
import { buildArticleMetadata } from "../../../_lib/metadata";
import LocalizedGuideView from "../../_components/LocalizedGuideView";
import { cashCowLanguages } from "../../_lib/i18n/hreflang";
import { ZH_GUIDES } from "../../_lib/i18n/zh";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/zh/save-stickers-to-camera-roll",
  title: "TikTok 贴纸怎么存到 iPhone 相册？（静态与 GIF）",
  description: "TikTok 没有保存按钮？教你把评论区静态贴纸和动图存成高清图片或真正的循环 .GIF 文件到 iPhone 相册，无水印。",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "zh_CN",
  languages: cashCowLanguages("save-stickers-to-camera-roll"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={ZH_GUIDES["save-stickers-to-camera-roll"]} />;
}
