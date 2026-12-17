import type { Metadata, Viewport } from "next";
import { Caveat, Teko, Ubuntu } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getContent } from "@/sanity/content";
import "./globals.css";

// Pages are static and refresh from Sanity at most once a minute (see src/sanity/content.ts).
export const revalidate = 60;

const teko = Teko({
  subsets: ["latin"],
  variable: "--font-teko",
  weight: ["400", "500", "600"],
  display: "swap",
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  variable: "--font-ubuntu",
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["600"],
  display: "swap",
});

// Vercel provides the production hostname at build time. Replace with the
// final custom domain once it exists.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getContent();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${settings.name} | ${settings.titleSuffix}`,
      template: `%s | ${settings.name}`,
    },
    description: settings.description,
    openGraph: {
      title: settings.name,
      description: settings.description,
      type: "website",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { settings, home, about } = await getContent();
  const nav = [
    { href: "/", label: settings.nav.home },
    // About stays out of the menu (and search results) until Claire switches it on in Sanity.
    ...(about.visible ? [{ href: "/about", label: settings.nav.about }] : []),
    { href: "/career", label: settings.nav.career },
    { href: "/coaching", label: settings.nav.coaching },
    { href: "/sponsorship", label: settings.nav.sponsorship },
    { href: "/contact", label: settings.nav.contact },
  ];
  const brand = { name: settings.name, firstName: home.hero.firstName, lastName: home.hero.lastName };

  return (
    <html
      lang="en"
      className={`${teko.variable} ${ubuntu.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Enables JS-only reveal states so content is never hidden without JS */}
        <script dangerouslySetInnerHTML={{ __html: "(function(d){d.classList.add('js');setTimeout(function(){if(!d.classList.contains('reveal-ready'))d.classList.remove('js')},2000)})(document.documentElement)" }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <Header nav={nav} brand={brand} instagram={settings.instagram} cta={settings.headerCta} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer nav={nav} brand={brand} />
      </body>
    </html>
  );
}
