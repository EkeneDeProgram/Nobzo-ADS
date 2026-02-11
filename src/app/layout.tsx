// src/app/layout.tsx

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

/**
 * Load Geist Sans font from Google Fonts
 * - `variable` allows us to use the font in CSS via a CSS variable (--font-geist-sans)
 * - `subsets` specifies which character sets to load (latin only)
 */
const geistSans = Geist({ 
  variable: "--font-geist-sans", 
  subsets: ["latin"] 
});

/**
 * Load Geist Mono font from Google Fonts
 * - Monospace variant for code-like areas or special UI text
 * - Accessible via CSS variable --font-geist-mono
 */
const geistMono = Geist_Mono({ 
  variable: "--font-geist-mono", 
  subsets: ["latin"] 
});

/**
 * Global Metadata for the entire site
 * - Used by Next.js App Router to automatically generate <head> tags
 */
export const metadata: Metadata = {
  title: "Nobzo Ads",
  description: "Manage your campaigns, analytics, and finances with Nobzo Ads.",
  metadataBase: new URL("http://localhost:3000"), // Replace with  production URL

  // Favicon icons for browsers
  icons: {
    icon: "/nobzo-logo.png",        // Modern browser favicon
    shortcut: "/nobzo-logo.png",    // Optional legacy favicon
  },

  // Open Graph settings for social sharing
  openGraph: {
    title: "Nobzo Ads",             
    description: "Manage your campaigns, analytics, and finances with Nobzo Ads.", 
    images: ["/nobzo-logo.png"],    
    type: "website",                 
  },
};

/**
 * RootLayout component
 * - Wraps the entire application in HTML and BODY tags
 * - Applies global fonts and antialiasing
 *
 * @param children - The page or nested component content to render
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* 
        Apply loaded Google Fonts via CSS variables
        - geistSans.variable -> --font-geist-sans
        - geistMono.variable -> --font-geist-mono
        - antialiased -> smoother font rendering
      */}
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children} {/* Render page content here */}
      </body>
    </html>
  );
}


