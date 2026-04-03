/**
 * Root Layout — Dark theme, always-on
 */

import type { Metadata } from "next";
import "../styles/globals.css";
import { Navbar } from "@/src/components/layouts/navbar";
import { Footer } from "@/src/components/sections/footer";
import { ToastProvider } from "@/src/components/ui/toast";
import { SessionProvider } from "@/src/components/session-provider";
import { SITE_CONFIG } from "@/src/constants";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | ${SITE_CONFIG.title}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: ["Android Developer", "AI Engineer", "Full Stack Developer", "Mobile Development", "Kotlin", "React", "Node.js"],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.title}`,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.title}`,
    description: SITE_CONFIG.description,
    creator: "@abhishek",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-slate-950 text-slate-50 antialiased min-h-screen flex flex-col" suppressHydrationWarning>
        {/* Ambient blue glow overlay */}
        <div className="page-glow" aria-hidden="true" />
        <SessionProvider>
          <ToastProvider>
            <div className="flex flex-col h-screen">
              <Navbar />
              <main className="flex-1 relative z-10 overflow-hidden">{children}</main>
            </div>
            <Footer />
          </ToastProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
