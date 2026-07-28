import type { Metadata } from "next";
import "./portfolio.css";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aldu",
  url: "https://aldunnie.com",
  jobTitle: "Multidisciplinary Graphic Designer",
  description: "Multidisciplinary graphic designer specializing in brand identity, creative direction, B2B presentations, design systems, motion graphics, and UI design.",
  email: "mailto:aldunnie@gmail.com",
  sameAs: [
    "https://www.linkedin.com/in/aldunnie",
    "https://www.behance.net/aldunnie",
  ],
  knowsAbout: [
    "Brand identity",
    "Creative direction",
    "B2B presentations",
    "Design systems",
    "Motion graphics",
    "UI design",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://aldunnie.com"),
  title: "Aldu | Multidisciplinary Graphic Designer",
  description: "Portfolio of Aldu, a multidisciplinary graphic designer creating brand identities, campaigns, motion, digital systems, and real-world brand experiences.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "Aldu | Multidisciplinary Graphic Designer",
    description: "Portfolio of Aldu, a multidisciplinary graphic designer creating brand identities, campaigns, motion, digital systems, and real-world brand experiences.",
    siteName: "Aldu",
    images: [
      {
        url: "/images/1-Ribero-Cafe/1.png",
        alt: "Ribero Cafe brand identity project by Aldu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aldu | Multidisciplinary Graphic Designer",
    description: "Portfolio of Aldu, a multidisciplinary graphic designer creating brand identities, campaigns, motion, digital systems, and real-world brand experiences.",
    images: ["/images/1-Ribero-Cafe/1.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  authors: [{ name: "Aldu", url: "https://aldunnie.com" }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} /></body></html>;
}
