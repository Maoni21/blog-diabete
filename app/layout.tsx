import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    template: "%s | Diabète+Info",
    default: "Diabète+Info — Science & Santé",
  },
  description:
    "Informations médicales fiables sur le diabète, basées sur les dernières études scientifiques. Articles rédigés par des professionnels de santé.",
  keywords: ["diabète", "diabète type 1", "diabète type 2", "glycémie", "insuline", "nutrition diabète"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen flex flex-col antialiased bg-[#f8fffe]">
        <Header />
        <main className="flex-1 pt-16 lg:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
