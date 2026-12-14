import type { Metadata, Viewport } from "next";
import {
  ROOT_VIEWPORT,
  RootHtmlShell,
  buildRootMetadata,
} from "@/app/_components/RootHtmlShell";
import SiteFooter from "@/app/_components/SiteFooter";
import SiteNav from "@/app/_components/SiteNav";

export const viewport: Viewport = ROOT_VIEWPORT;
export const metadata: Metadata = buildRootMetadata("en_US");

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RootHtmlShell lang="en" inLanguage="en-US">
      <SiteNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </RootHtmlShell>
  );
}
