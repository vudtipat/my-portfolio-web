import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import BackgroundEffects from "@/app/components/effects/BackgroundEffects";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vudtipat Saishana — Software Engineer",
  description:
    "Software Engineer with 6+ years of experience building high-quality, scalable software across backend, frontend, and mobile.",
};

// Prevent a flash of the wrong theme: read the saved preference and stamp
// data-theme onto <html> before first paint, same as resume.html's inline script.
const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${spaceGrotesk.variable} ${inter.variable}`}
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className="overflow-x-hidden cursor-default font-body antialiased"
        style={{ background: "var(--bg-primary)", color: "var(--content-primary)" }}
      >
        <BackgroundEffects />
        {children}
      </body>
    </html>
  );
}
