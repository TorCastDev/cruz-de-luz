import "./globals.css";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "600", "700"],
});

const corm = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-corm",
  display: "swap",
  weight: ["400", "600", "700"],
});

export const metadata = {
  title: "Cruz de Luz",
  description: "Iluminamos tu camino con productos de calidad excepcional",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${corm.variable}`}>
      <body> {children} </body>
    </html>
  );
}