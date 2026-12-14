import type { Metadata, Viewport } from "next";
import { LocalizedChrome } from "@/app/_components/LocalizedChrome";
import {
  ROOT_VIEWPORT,
  RootHtmlShell,
  buildRootMetadata,
} from "@/app/_components/RootHtmlShell";

export const viewport: Viewport = ROOT_VIEWPORT;
export const metadata: Metadata = buildRootMetadata("zh_CN");

export default function SimplifiedChineseRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RootHtmlShell lang="zh-Hans" inLanguage="zh-Hans">
      <LocalizedChrome locale="zh-Hans">{children}</LocalizedChrome>
    </RootHtmlShell>
  );
}
