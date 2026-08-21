import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/constants";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomBar from "@/components/BottomBar";
import CookieConsent from "@/components/CookieConsent";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const HOME_TITLE = "Taxi Sud Lyonnais | NKAR PRESTIGE";
const HOME_DESCRIPTION =
  "Taxi pour particuliers et professionnels dans le Sud Lyonnais : gares, aéroport LYS, rendez-vous d'affaires. Berline et Van 8 places, 24h/24.";
const OG_IMAGE_URL = `${SITE.url}${SITE.ogImage}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE.name}`,
  },
  description: HOME_DESCRIPTION,
  keywords: [
    "taxi sud lyonnais",
    "taxi corbas",
    "taxi mions",
    "taxi communay",
    "taxi chaponnay",
    "taxi aéroport lyon saint exupéry",
    "taxi gare part-dieu",
    "nkar prestige",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE.url,
    siteName: SITE.name,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "NKAR PRESTIGE — Taxi Sud Lyonnais, Berline & Van 8 places",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: HOME_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: SITE.url,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${jakarta.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <Header />
        <main className="flex-1 pb-24 lg:pb-0">{children}</main>
        <Footer />
        <BottomBar />
        <CookieConsent />
      </body>
    </html>
  );
}
