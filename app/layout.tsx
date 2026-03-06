import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PROJECT_NAME, SITE_URL } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${PROJECT_NAME} | Căn hộ cao cấp tại TP. Thủ Đức`,
  description:
    "Landing page dự án Emerald Sky Residence - căn hộ cao cấp vị trí chiến lược, pháp lý minh bạch, chính sách bán hàng hấp dẫn.",
  openGraph: {
    title: `${PROJECT_NAME} | Premium Real Estate in Thu Duc City`,
    description:
      "Khám phá bảng giá mới nhất, chính sách ưu đãi và đăng ký tư vấn dự án Emerald Sky Residence.",
    url: SITE_URL,
    siteName: PROJECT_NAME,
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${inter.variable} bg-white text-slate-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}