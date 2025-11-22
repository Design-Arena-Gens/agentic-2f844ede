import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-primary",
  display: "swap"
});

export const metadata: Metadata = {
  title: "متجر سما | تجربة تسوق متكاملة",
  description:
    "تسوق أحدث المنتجات الإلكترونية، الأزياء، والمنتجات المنزلية مع تجربة عربية مميزة ودعم سريع.",
  metadataBase: new URL("https://agentic-2f844ede.vercel.app"),
  openGraph: {
    title: "متجر سما | تجربة تسوق متكاملة",
    description:
      "تسوق أحدث المنتجات الإلكترونية، الأزياء، والمنتجات المنزلية مع تجربة عربية مميزة ودعم سريع.",
    url: "https://agentic-2f844ede.vercel.app",
    siteName: "متجر سما",
    locale: "ar_AR"
  },
  twitter: {
    card: "summary_large_image",
    title: "متجر سما | تجربة تسوق متكاملة",
    description:
      "تسوق أحدث المنتجات الإلكترونية، الأزياء، والمنتجات المنزلية مع تجربة عربية مميزة ودعم سريع."
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${urbanist.variable}`}>{children}</body>
    </html>
  );
}
