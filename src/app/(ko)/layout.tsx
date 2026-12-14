import type { Metadata, Viewport } from "next";
import { LocalizedChrome } from "@/app/_components/LocalizedChrome";
import {
  ROOT_VIEWPORT,
  RootHtmlShell,
  buildRootMetadata,
} from "@/app/_components/RootHtmlShell";

export const viewport: Viewport = ROOT_VIEWPORT;
export const metadata: Metadata = buildRootMetadata("ko_KR");

export default function KoreanRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RootHtmlShell lang="ko" inLanguage="ko">
      <LocalizedChrome locale="ko">{children}</LocalizedChrome>
    </RootHtmlShell>
  );
}
