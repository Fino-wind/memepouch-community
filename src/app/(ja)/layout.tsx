import type { Metadata, Viewport } from "next";
import { LocalizedChrome } from "@/app/_components/LocalizedChrome";
import {
  ROOT_VIEWPORT,
  RootHtmlShell,
  buildRootMetadata,
} from "@/app/_components/RootHtmlShell";

export const viewport: Viewport = ROOT_VIEWPORT;
export const metadata: Metadata = buildRootMetadata("ja_JP");

export default function JapaneseRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RootHtmlShell lang="ja" inLanguage="ja">
      <LocalizedChrome locale="ja">{children}</LocalizedChrome>
    </RootHtmlShell>
  );
}
