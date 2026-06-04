import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  variable: "--font-lato",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Vesuvio Pizza & Pasta Gorlice | Pizza neapolitańska i świeże makarony",
  description:
    "Vesuvio Pizza & Pasta w Gorlicach – pizza neapolitańska, świeże makarony, włoskie składniki i przytulny klimat przy Rynku 12.",
  openGraph: {
    title: "Vesuvio Pizza & Pasta Gorlice",
    description:
      "Pizza neapolitańska, świeże makarony i włoski klimat przy Rynku 12 w Gorlicach.",
    type: "website",
    locale: "pl_PL",
    siteName: "Vesuvio Pizza & Pasta",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vesuvio Pizza & Pasta Gorlice",
    description:
      "Pizza neapolitańska, świeże makarony i włoski klimat przy Rynku 12 w Gorlicach.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={`${cormorant.variable} ${lato.variable}`}>
      <body className="overflow-x-hidden font-[family-name:var(--font-lato)] antialiased bg-[var(--color-bg-dark)] text-[var(--color-text-light)]">
        {children}
      </body>
    </html>
  );
}
