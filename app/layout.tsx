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

export const metadata: Metadata = {
  title: "Vesuvio Pizza & Pasta Gorlice | Pizza neapolitańska i świeże makarony",
  description:
    "Vesuvio Pizza & Pasta w Gorlicach – pizza neapolitańska, świeże makarony, włoskie składniki i przytulny klimat przy Rynku 12.",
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
