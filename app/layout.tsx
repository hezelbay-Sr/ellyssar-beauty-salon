import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ellyssar Beauty Salon — Tecom, Dubai",
  description:
    "Step into a world where elegance meets perfection. Facials, hair, nails, lashes, massage, and more at Ellyssar Beauty Salon, Tecom, Dubai. Book your appointment online in under a minute.",
  keywords: "beauty salon Dubai, Tecom salon, facial, hair salon, nail salon, lashes, massage, Ellyssar",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
