import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "TimCare",
  description: "Professionele begeleiding en ondersteuning voor jongeren en gezinnen",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="bg-cream-50">
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}

