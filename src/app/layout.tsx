import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skanit — L'Expérience Restaurant Connectée",
  description: "Menu digital QR code, commande en autonomie, service connecté et dashboard configurateur. Digitalisez votre restaurant avec Skanit.",
  keywords: "menu QR code, commande sur table, gestion cuisine, digitalisation restaurant, menu digital, restaurant connecté",
  openGraph: {
    title: "Skanit — L'Expérience Restaurant Connectée",
    description: "Menu digital QR code, commande en autonomie et dashboard restaurateur.",
    type: "website",
    locale: "fr_FR",
    siteName: "Skanit",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skanit — L'Expérience Restaurant Connectée",
    description: "Menu digital QR code, commande en autonomie et dashboard restaurateur.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
