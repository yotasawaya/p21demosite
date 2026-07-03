import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";

export const metadata: Metadata = {
  metadataBase: new URL("https://pharma21.example.com"),
  title: {
    default: "PHARMA 21 | 薬剤師が研究・開発した頭皮ケア発想のヘアケア",
    template: "%s | PHARMA 21",
  },
  description:
    "PHARMA 21 は、頭皮のターンオーバー周期21日に着目し、薬剤師監修・製薬レベルの品質管理で開発したヘアケアブランド。悩みに合わせた4種のヘアマスク。",
  openGraph: {
    title: "PHARMA 21",
    description: "薬剤師が研究・開発した、製薬レベルの処方でつくるヘアケアブランド",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400&family=Jost:wght@300;400&family=Noto+Sans+JP:wght@300;400&family=Noto+Serif+JP:wght@300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
