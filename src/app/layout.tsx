import type { Metadata, Viewport } from "next";
import { Cairo, Inter, Oswald } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["600", "800"],
});

export const metadata: Metadata = {
  title: "Purefield Food Factory · Every crunch has a story",
  description:
    "Purefield Food Factory, made in Qatar. The story of Super Puffs, Chef Puffs, Blaze Puffs and Roosties, from a small factory in 2015 to Qatar's own snack maker.",
};

export const viewport: Viewport = {
  themeColor: "#111111",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${inter.variable} ${cairo.variable} antialiased`}
    >
      <head>
        {/* Mark JS + motion before paint so reveal targets don't flash */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-motion')",
          }}
        />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
