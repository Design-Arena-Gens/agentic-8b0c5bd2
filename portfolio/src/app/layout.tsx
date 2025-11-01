import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nova Carter — Creative Technologist",
  description:
    "Portfolio of Nova Carter, a creative technologist crafting immersive 3D web experiences, digital products, and design systems.",
  openGraph: {
    title: "Nova Carter — Creative Technologist",
    description:
      "Immersive 3D product designer and frontend engineer pushing the edges of web experiences.",
    url: "https://agentic-8b0c5bd2.vercel.app",
    siteName: "Nova Carter Portfolio",
    type: "website",
  },
  metadataBase: new URL("https://agentic-8b0c5bd2.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <div className="relative min-h-screen overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(79,70,229,0.16),_transparent_55%)] blur-3xl" />
            <div className="absolute left-[-15%] top-1/3 h-[420px] w-[420px] rounded-full bg-[#1f2937]/40 blur-[140px]" />
            <div className="absolute right-[-10%] top-12 h-[320px] w-[320px] rounded-full bg-[#8b5cf6]/40 blur-[120px]" />
          </div>
          <div className="relative">{children}</div>
        </div>
      </body>
    </html>
  );
}
