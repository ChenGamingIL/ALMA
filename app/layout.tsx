import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/config";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import { MarkDefs } from "@/components/Mark";
import Intro from "@/components/Intro";
import Effects from "@/components/Effects";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "ALMA · Two lines. One heart.", template: "%s" },
  description: "ALMA · בגדי בייסיק 100% כותנה עם רקמת //♥. שני קווים. לב אחד.",
  openGraph: { title: "ALMA · Two lines. One heart.", images: ["/img/hero.jpg"], locale: "he_IL", type: "website" },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0a0a0a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Heebo:wght@300;400;500;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>
        <MarkDefs />
        <Intro />
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <Effects />
        </CartProvider>
      </body>
    </html>
  );
}
