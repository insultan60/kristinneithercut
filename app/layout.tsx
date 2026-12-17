import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Fraunces, Onest } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

const body = Onest({ variable: "--font-body", subsets: ["latin"] });
const condensed = Barlow_Condensed({ variable: "--font-condensed", subsets: ["latin"], weight: ["500", "600"] });
const display = Fraunces({ variable: "--font-display", subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"] });

export const metadata: Metadata = {
  title: { default: "Kristin Neithercut | Burbank Real Estate", template: "%s | Kristin Neithercut" },
  description:
    "Kristin Neithercut, Compass. Trusted Local Expert in Burbank, Toluca Lake, Studio City and Surrounding Areas. CA DRE# 02003278.",
};

export const viewport: Viewport = { themeColor: "#1c1815" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${condensed.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')",
          }}
        />
      </head>
      <body className="min-h-dvh font-sans">
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
