import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "StyleMemory - Ứng Dụng Quản Lý Salon Tóc Chuyên Nghiệp Cho Thợ Cắt Tóc Việt Nam",
  description: "Nhớ kiểu tóc của mọi khách hàng với hệ thống chụp ảnh 4 góc. Tham gia cùng hơn 15,000 thợ cắt tóc Việt Nam sử dụng StyleMemory để xây dựng mối quan hệ khách hàng bền chặt và tăng doanh thu.",
  keywords: "ứng dụng salon tóc, app thợ cắt tóc Việt Nam, quản lý khách hàng, chụp ảnh kiểu tóc, công cụ thợ cắt tóc, phần mềm salon",
  authors: [{ name: "StyleMemory Team" }],
  creator: "StyleMemory",
  publisher: "StyleMemory",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "StyleMemory - Không Bao Giờ Quên Kiểu Tóc Hoàn Hảo Của Khách Hàng",
    description: "Ứng dụng chuyên nghiệp cho thợ cắt tóc Việt Nam. Hệ thống chụp 4 góc, lịch sử khách hàng, sao lưu cloud. Có gói miễn phí mãi mãi.",
    url: "https://stylememory.vn",
    siteName: "StyleMemory",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ảnh màn hình ứng dụng StyleMemory"
      }
    ],
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StyleMemory - Quản Lý Salon Tóc Chuyên Nghiệp",
    description: "Tham gia cùng hơn 15,000 thợ cắt tóc Việt Nam sử dụng StyleMemory để nhớ kiểu tóc mọi khách hàng và phát triển business.",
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
        className={`${inter.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
