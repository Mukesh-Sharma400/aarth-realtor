import { Anek_Latin } from "next/font/google";
import "./globals.css";
import { CallBar } from "@/components/CallBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/data/site";

// Anek is drawn by Ek Type in Mumbai. latin-ext carries the rupee sign.
const anek = Anek_Latin({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: flats and offices in ${site.area}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  authors: [
    { name: "Mukesh Sharma", url: "https://mukesh-sharma.vercel.app/" },
    { name: "Nitin Prajapati", url: "https://nitin-prajapati.vercel.app" },
  ],
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#ffffff", colorScheme: "light" };

const business = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: site.name,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  areaServed: site.area,
  sameAs: [site.instagram, site.facebook],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: "Maharashtra",
    postalCode: site.address.postcode,
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={anek.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <CallBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }}
        />
      </body>
    </html>
  );
}
