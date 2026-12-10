import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollTop from "@/components/layout/ScrollTop";
import Preloader from "@/components/layout/Preloader";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Raleway variable (normal + itálica) servida en local: el build no depende de
// fonts.googleapis.com y funciona sin red.
const raleway = localFont({
  src: [
    {
      path: "./fonts/raleway-latin-var.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/raleway-latin-italic-var.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-raleway",
});

const description =
  "Portafolio de Haleym Hidalgo Moyetones — Ingeniero de IA y Líder Técnico con 20 años de experiencia en desarrollo full stack, migraciones de sistemas legacy y arquitectura de software.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Haleym Hidalgo Moyetones — Ingeniero de IA | Ingeniero de Software Senior | Líder Técnico",
  description,
  keywords: [
    "portafolio",
    "desarrollador full stack",
    "ingeniero de ia",
    "líder técnico",
    "haleym hidalgo moyetones",
    "php",
    "react",
    "next.js",
    "python",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  openGraph: {
    title: "Haleym Hidalgo Moyetones — Portafolio",
    description:
      "Ingeniero de IA | Ingeniero de Software Senior | Líder Técnico · 20 años de experiencia",
    type: "website",
    url: siteUrl,
    siteName: `${profile.name} — Portafolio`,
    locale: "es_CL",
    images: [
      {
        url: profile.profileImage,
        width: 800,
        height: 800,
        alt: `Retrato de ${profile.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Haleym Hidalgo Moyetones — Portafolio",
    description:
      "Ingeniero de IA | Ingeniero de Software Senior | Líder Técnico · 20 años de experiencia",
    images: [profile.profileImage],
  },
  alternates: {
    types: {
      "application/rss+xml": "/blog/rss.xml",
    },
  },
  icons: {
    icon: "/img/favicon.png",
    apple: "/img/apple-touch-icon.png",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Ingeniero de IA | Ingeniero de Software Senior | Líder Técnico",
  description,
  url: siteUrl,
  image: `${siteUrl}${profile.profileImage}`,
  email: `mailto:${profile.contact.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Santiago",
    addressCountry: "CL",
  },
  sameAs: profile.social
    .map((s) => s.url)
    .filter((url) => url.startsWith("http")),
  knowsAbout: [
    "PHP",
    "Laravel",
    "Symfony",
    "Python",
    "Django",
    "React",
    "Next.js",
    "React Native",
    "Oracle",
    "PostgreSQL",
    "MySQL",
    "Inteligencia artificial",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={raleway.variable}>
      <body className="bg-background text-foreground antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Preloader />
        <Header />
        <main className="xl:ml-[300px]">{children}</main>
        <Footer />
        <ScrollTop />
      </body>
    </html>
  );
}
