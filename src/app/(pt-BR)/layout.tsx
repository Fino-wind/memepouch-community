import type { Metadata, Viewport } from "next";
import { LocalizedChrome } from "@/app/_components/LocalizedChrome";
import {
  ROOT_VIEWPORT,
  RootHtmlShell,
  buildRootMetadata,
} from "@/app/_components/RootHtmlShell";

export const viewport: Viewport = ROOT_VIEWPORT;
export const metadata: Metadata = buildRootMetadata("pt_BR");

export default function PortugueseRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RootHtmlShell lang="pt-BR" inLanguage="pt-BR">
      <LocalizedChrome locale="pt-BR">{children}</LocalizedChrome>
    </RootHtmlShell>
  );
}
