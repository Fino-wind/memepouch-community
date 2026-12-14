import type { Metadata, Viewport } from "next";
import { LocalizedChrome } from "@/app/_components/LocalizedChrome";
import {
  ROOT_VIEWPORT,
  RootHtmlShell,
  buildRootMetadata,
} from "@/app/_components/RootHtmlShell";

export const viewport: Viewport = ROOT_VIEWPORT;
export const metadata: Metadata = buildRootMetadata("es_ES");

export default function SpanishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RootHtmlShell lang="es" inLanguage="es">
      <LocalizedChrome locale="es">{children}</LocalizedChrome>
    </RootHtmlShell>
  );
}
