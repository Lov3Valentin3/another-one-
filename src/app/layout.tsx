import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata: Metadata = {
  title: "Elf Pen Pal — Magical Christmas Letters from the North Pole",
  description:
    "Your child can have an ongoing pen-pal friendship with a real elf from the North Pole! Write letters, receive videos, earn certificates, and play Christmas games. The most magical Christmas experience for kids ages 3–12.",
  keywords: [
    "Elf Pen Pal",
    "Letters from the North Pole",
    "Santa Letters",
    "Christmas App for Kids",
    "Elf Friend",
    "Santa Pen Pal",
    "Christmas Magic",
    "North Pole Letters",
    "Elf Mail",
    "Santa's Workshop",
    "Christmas Games for Kids",
    "Pen Pal for Children",
  ],
  openGraph: {
    title: "Elf Pen Pal — Magical Christmas Letters from the North Pole",
    description:
      "Give your child the most magical Christmas experience — a pen-pal friendship with a real elf from the North Pole! Letters, videos, games, and certificates.",
    type: "website",
    locale: "en_US",
    siteName: "Elf Pen Pal",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elf Pen Pal — Magical Christmas Letters from the North Pole",
    description:
      "Give your child the most magical Christmas experience — a pen-pal friendship with a real elf from the North Pole!",
  },
  robots: {
    index: true,
    follow: true,
  },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Elf Pen Pal",
              applicationCategory: "Entertainment",
              operatingSystem: "Web, iOS, Android",
              description:
                "Magical Christmas pen pal app for kids. Write letters to elves from the North Pole, receive videos, earn certificates, and play Christmas games.",
              offers: {
                "@type": "AggregateOffer",
                lowPrice: "0",
                highPrice: "99.99",
                priceCurrency: "USD",
              },
              audience: {
                "@type": "PeopleAudience",
                suggestedMinAge: "3",
                suggestedMaxAge: "12",
              },
            }),
          }}
        />
      </head>
      <body className="bg-north-pole min-h-screen text-white antialiased">
        {children}
      </body>
    </html>
  );
}