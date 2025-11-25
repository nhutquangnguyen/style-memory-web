import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n";

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: "StyleMem - Discover Beauty Services Near You",
  description: "Find the best salons, spas, and beauty professionals near you. Hair, nails, skincare, makeup, and more. Browse portfolios and book with confidence.",
  keywords: "beauty salon, spa, nail salon, hair stylist, skincare, makeup artist, beauty services Vietnam, salon tóc, tiệm nail, spa làm đẹp",
  authors: [{ name: "StyleMem Team" }],
  creator: "StyleMem",
  publisher: "StyleMem",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "StyleMem - Discover Beauty Services Near You",
    description: "Find the best salons, spas, and beauty professionals near you. Hair, nails, skincare, makeup, and more.",
    url: "https://stylemem.com",
    siteName: "StyleMem",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "StyleMem application screenshot"
      }
    ],
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StyleMem - Discover Beauty Services Near You",
    description: "Find the best salons, spas, and beauty professionals near you. Hair, nails, skincare, makeup, and more.",
    images: ["/twitter-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${playfair.variable} antialiased`}
      >
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
