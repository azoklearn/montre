import type { Metadata } from "next";
import { CartDrawer } from "@/components/CartDrawer";
import { CartProvider } from "@/components/CartProvider";
import { business } from "@/data/business";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap"
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://davinciwatchesparis.com"),
  title: `${business.name} | Achat, vente et échange de montres de luxe à Paris`,
  description:
    `${business.name}, ${business.address}. Maison parisienne d'achat, vente et échange de montres de luxe et bijoux précieux, notée ${business.rating}/5 par ${business.reviewCount} avis.`,
  keywords: [
    "DA VINCI WATCHES",
    "montres de luxe Paris",
    "achat montre luxe",
    "vente montre luxe",
    "échange montre luxe",
    "Rolex Daytona",
    "Patek Philippe Nautilus",
    "Audemars Piguet Royal Oak",
    "Richard Mille",
    "bijoux Paris"
  ],
  authors: [{ name: business.displayName }],
  creator: business.displayName,
  publisher: business.displayName,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: business.displayName,
    description:
      `${business.name}, ${business.address}. Achat, vente et échange de montres de luxe et bijoux précieux.`,
    siteName: business.displayName,
    images: [
      {
        url: "/images/hero-watch.png",
        width: 1672,
        height: 941,
        alt: business.displayName
      }
    ]
  },
  icons: {
    icon: "/icon.svg"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="bg-black">
      <body className={`${display.variable} ${sans.variable} bg-black font-sans text-white antialiased`}>
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
