import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Particles from "../components/Particles.js";
import Navbar from "../components/Navbar.js";
import Footer from "../components/Footer.js";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Guilherme Isnard | Software Developer",
  description: "Portfólio de Guilherme Isnard, Desenvolvedor Front-End especializado em JavaScript, React, Next.js e Tailwind CSS.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-br"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Particles />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
