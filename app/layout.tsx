import type { Metadata } from "next";
import { Manjari, Lisu_Bosa } from "next/font/google";
import "./globals.css";
import Navbar from "./_components/navbar";
import Footer from "./_components/footer";

const lisuBosa = Lisu_Bosa({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-lisu-bosa',
});

const manjari = Manjari({
  subsets: ['latin'],
  weight: ['100', '400', '700'],
  variable: '--font-manjari',
});

export const metadata: Metadata = {
  title: "GEOS TRAVEL",
  description: "Viaja alrededor del mundo con nosotros",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${lisuBosa.variable} ${manjari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
