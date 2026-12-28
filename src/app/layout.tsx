import type { Metadata, Viewport } from "next";
import { Nunito_Sans } from "next/font/google";

const nunitoSans = Nunito_Sans({ subsets: ["latin", "cyrillic"], display: "swap", variable: "--font-nunito-sans" });
import { SiteHeader } from "@/components/site-header";
import { HolidayScheduleBanner } from "@/components/holiday-schedule-banner";
import { Snowfall } from "@/components/snowfall";
import { SiteFooter } from "@/components/site-footer";
import { CookieConsent } from "@/components/cookie-consent";
import { HomeCallModalTrigger } from "@/components/home/home-call-modal";
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL } from "@/config/site";
import { organizationJsonLd } from "@/lib/seo";
import "./globals.scss";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Вызов педиатра на дом в Томске | Айболит", template: "%s | Айболит" },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  category: "health",
  icons: { icon: [{ url: "/favicon.png", type: "image/png" }] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4faf7",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = organizationJsonLd();

  return (
    <html lang="ru">
      <body className={nunitoSans.variable}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />

        <Snowfall />
        <SiteHeader />
        <HolidayScheduleBanner />
        <main>{children}</main>
        <SiteFooter />
        <HomeCallModalTrigger variant="floating" mode="callback" />
        <CookieConsent />
      </body>
    </html>
  );
}
