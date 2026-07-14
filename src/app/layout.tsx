import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import AosInit from "@/lib/AosInit";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.consertatech.com.br"),
  title:
    "ConsertaTech | Assistência Técnica Multimarcas — Celulares, Notebooks e Tablets",
  description:
    "Conserto de celulares, notebooks e tablets de todas as marcas com orçamento em 15 minutos e garantia. Chame agora no WhatsApp.",
  keywords: [
    "assistência técnica",
    "conserto de celular",
    "conserto de notebook",
    "reparo de tablet",
    "troca de tela",
    "assistência técnica multimarcas",
  ],
  authors: [{ name: "ConsertaTech" }],
  openGraph: {
    title: "ConsertaTech | Assistência Técnica Multimarcas",
    description:
      "Conserto de celulares, notebooks e tablets com orçamento em 15 minutos e garantia.",
    url: "https://www.consertatech.com.br",
    siteName: "ConsertaTech",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ConsertaTech - Assistência Técnica Multimarcas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ConsertaTech | Assistência Técnica Multimarcas",
    description:
      "Conserto de celulares, notebooks e tablets com orçamento em 15 minutos e garantia.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.consertatech.com.br",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "ConsertaTech",
    description:
      "Assistência técnica multimarcas especializada em celulares, notebooks e tablets.",
    image: "https://www.consertatech.com.br/og-image.jpg",
    url: "https://www.consertatech.com.br",
    telephone: "+5511999999999",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua das Oficinas, 245",
      addressLocality: "São Paulo",
      addressRegion: "SP",
      postalCode: "01000-000",
      addressCountry: "BR",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "09:00",
        closes: "14:00",
      },
    ],
  };

  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body bg-branco text-cinza-texto">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AosInit />
        {children}
      </body>
    </html>
  );
}