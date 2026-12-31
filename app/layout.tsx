import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSiteConfig } from "@/lib/config";
import "./globals.css";

export function generateMetadata(): Metadata {
  const config = getSiteConfig();
  return {
    title: config.siteTitle,
    description: config.siteDescription,
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const config = getSiteConfig();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@800&family=Martian+Mono:wdth,wght@87.5,200;87.5,400;87.5,800&family=Newsreader:ital,opsz,wght@0,6..72,200;0,6..72,400;0,6..72,800;1,6..72,200;1,6..72,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body id="top">
        <Header config={config} />
        <main>{children}</main>
        <Footer config={config} />
      </body>
    </html>
  );
}
