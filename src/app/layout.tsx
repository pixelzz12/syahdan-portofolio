import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./redesign.css";
import "./expansion.css";
import "./boot.css";
import "./ev-guide.css";
import "./profile-terminal.css";
import "./facility-expansion.css";
import "./free-explore.css";
import "./reading-motion.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SYAHDAN — Creative Website Developer",
  icons: { icon: "/icon.svg" },
  // NOVA NODE already provides a dark palette; prevent extension rewrites before hydration.
  other: { "darkreader-lock": "true" },
  description: "Portfolio Muhammad Syahdan Herdhiyanta. Jelajahi web development, fotografi, dan eksperimen teknologi dalam fasilitas 3D interaktif.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#171b20", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}><body>{children}</body></html>;
}
