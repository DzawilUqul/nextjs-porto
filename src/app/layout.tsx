import type { Metadata } from "next";
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import KnitDefs from "@/components/knit/KnitDefs";
import { getHero, getSite } from "@/lib/content";
import "./globals.css";

const text = Sofia_Sans({ subsets: ["latin"], variable: "--font-text" });
const display = Sofia_Sans_Extra_Condensed({ subsets: ["latin"], variable: "--font-display" });

export async function generateMetadata(): Promise<Metadata> {
  const [site, hero] = await Promise.all([getSite(), getHero()]);
  return {
    title: { default: `${site.name}, AI engineer and data scientist`, template: `%s | ${site.name}` },
    description: hero.subtitle,
    openGraph: { type: "website", siteName: site.name, title: site.name, description: hero.subtitle },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${text.variable} ${display.variable}`}>
      <body>
        <KnitDefs />
        {children}
      </body>
    </html>
  );
}
