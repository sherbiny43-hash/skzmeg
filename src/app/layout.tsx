import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export const metadata: Metadata = {
  metadataBase: new URL("https://skzm.com"),
  title: {
    default: "SKZM — Built Different.",
    template: "%s | SKZM",
  },
  description:
    "SKZM is an independent streetwear label built around individuality, movement and self-expression. Shop limited drops — tees, hoodies, caps, shorts and accessories.",
  openGraph: {
    title: "SKZM — Built Different.",
    description:
      "Independent streetwear built around individuality, movement and self-expression.",
    url: "https://skzm.com",
    siteName: "SKZM",
    type: "website",
    images: ["/brand/hero-bg.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "SKZM — Built Different.",
    description:
      "Independent streetwear built around individuality, movement and self-expression.",
    images: ["/brand/hero-bg.jpg"],
  },
  icons: {
    icon: "/brand/skzm-logo-white.png",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
