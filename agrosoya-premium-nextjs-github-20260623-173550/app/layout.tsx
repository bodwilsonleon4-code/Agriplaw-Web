import type { Metadata } from "next";
import "./globals.css";
import { clientConfig } from "@/config/client";

export const metadata: Metadata = {
  title: clientConfig.seo.defaultTitle,
  description: clientConfig.seo.defaultDescription,
  openGraph: {
    title: clientConfig.seo.defaultTitle,
    description: clientConfig.seo.defaultDescription,
    images: ["/images/hero-soya-santa-cruz.png"]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
