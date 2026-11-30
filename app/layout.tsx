import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollTop from "@/components/layout/ScrollTop";
import Preloader from "@/components/layout/Preloader";
import "./globals.css";

const raleway = Raleway({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-raleway",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://haleymhidalgom.vercel.app"),
  title: "Haleym Hidalgo Moyetones — AI Engineer | Software Engineer Senior | Technical Leader",
  description:
    "Portafolio de Haleym Hidalgo Moyetones — AI Engineer y Technical Leader con 20 años de experiencia en desarrollo full stack, migraciones de sistemas legacy y arquitectura de software.",
  keywords: [
    "portfolio",
    "developer",
    "full stack",
    "AI engineer",
    "technical leader",
    "haleym hidalgo moyetones",
    "php",
    "react",
    "next.js",
    "python",
  ],
  openGraph: {
    title: "Haleym Hidalgo Moyetones — Portfolio",
    description:
      "AI Engineer | Software Engineer Senior | Technical Leader · 20 años de experiencia",
    type: "website",
    images: [{ url: "/img/my-profile-img.jpg" }],
  },
  icons: {
    icon: "/img/favicon.png",
    apple: "/img/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={raleway.variable}>
      <body className="bg-background text-foreground antialiased">
        <Preloader />
        <Header />
        <main className="main xl:ml-[300px]">{children}</main>
        <Footer />
        <ScrollTop />
      </body>
    </html>
  );
}
