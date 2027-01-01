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
        <link rel="preload" href="/fonts/Pagio.woff" as="font" type="font/woff" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@200;400;800&family=Newsreader:ital,opsz,wght@0,6..72,200;0,6..72,400;0,6..72,800;1,6..72,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body id="top">
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <Header config={config} />
        <main id="content" tabIndex={-1}>{children}</main>
        <Footer config={config} year={new Date().getFullYear()} />
      </body>
    </html>
  );
}
