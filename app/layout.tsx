import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import localFont from "next/font/local";

import { preferenceScript } from "@/config/preferences";
import { site } from "@/config/site";
import { FontProvider } from "@/context/font-context";
import { SearchProvider } from "@/context/search-context";
import { ThemeProvider } from "@/context/theme-context";
import "./globals.css";

// Archivo's width axis gives us both the body face and the expanded display face
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-plex-mono",
});

const inter = localFont({
  src: "../public/fonts/Inter/Inter-VariableFont.ttf",
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  icons: "/pwa/manifest-icon-192.maskable.png",
  applicationName: site.name,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  // ThemeSwitch updates this meta tag when the theme changes
  themeColor: "#f1f4f9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the preference script adds theme/font classes before hydration
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${archivo.variable} ${plexMono.variable} ${inter.variable} antialiased`}
        suppressHydrationWarning
      >
        <script dangerouslySetInnerHTML={{ __html: preferenceScript }} />
        <ThemeProvider>
          <FontProvider>
            <SearchProvider>{children}</SearchProvider>
          </FontProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
