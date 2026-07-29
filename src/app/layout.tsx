import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'North Pole Pen Pals - Magical Letters from Santa\'s Workshop',
  description: 'A magical Christmas pen pal app for kids where children exchange letters with friendly elves at the North Pole. Personalized interactions, games, certificates, and unforgettable memories.',
  keywords: ['elf pen pal', 'letters from north pole', 'santa letters', 'christmas app for kids', 'elf friend', 'santa pen pal', 'christmas magic', 'north pole letters'],
  openGraph: {
    title: 'North Pole Pen Pals - Magical Letters from Santa\'s Workshop',
    description: 'A magical Christmas pen pal app for kids where children exchange letters with friendly elves at the North Pole.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'North Pole Pen Pals',
    description: 'A magical Christmas pen pal app for kids',
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#DC2626" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="bg-gradient-to-b from-blue-100 via-white to-red-50">
        <div id="snowflakes"></div>
        {children}
      </body>
    </html>
  );
}
