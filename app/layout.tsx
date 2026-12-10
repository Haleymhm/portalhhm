import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollTop from "@/components/layout/ScrollTop";
import Preloader from "@/components/layout/Preloader";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const raleway = Raleway({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-raleway",
});

const description =
  "Portafolio de Haleym Hidalgo Moyetones — AI Engineer y Technical Leader con 20 años de experiencia en desarrollo full stack, migraciones de sistemas legacy y arquitectura de software.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Haleym Hidalgo Moyetones — AI Engineer | Software Engineer Senior | Technical Leader",
  description,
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
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  openGraph: {
    title: "Haleym Hidalgo Moyetones — Portfolio",
    description:
      "AI Engineer | Software Engineer Senior | Technical Leader · 20 años de experiencia",
    type: "website",
    url: siteUrl,
    siteName: `${profile.name} — Portfolio`,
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
    title: "Haleym Hidalgo Moyetones — Portfolio",
    description:
      "AI Engineer | Software Engineer Senior | Technical Leader · 20 años de experiencia",
    images: [profile.profileImage],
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
  jobTitle: "AI Engineer | Software Engineer Senior | Technical Leader",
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
        <main className="main xl:ml-[300px]">{children}</main>
        <Footer />
        <ScrollTop />
      </body>
    </html>
  );
}
