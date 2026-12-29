import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsAppLink from "@/components/WhatsAppLink";
import { shareDetails, sharePicture } from "@/lib/share";
import { email, instagram, siteUrl } from "@/lib/site";
import "./globals.css";

const font = Schibsted_Grotesk({
  variable: "--font-main",
  subsets: ["latin", "latin-ext"],
});

const description =
  "Scalar builds websites and automation for businesses across Nigeria, so bookings, questions and records take less of your time.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Scalar | Websites and automation for businesses in Nigeria",
    template: "%s | Scalar",
  },
  description,
  openGraph: { ...shareDetails, images: [sharePicture] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

// Tells Google who Scalar is.
const aboutScalar = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Scalar",
  url: siteUrl,
  logo: `${siteUrl}/apple-icon.png`,
  description,
  email,
  foundingDate: "2026",
  founder: { "@type": "Person", name: "Muhammed-Muzamil Abdulrahman" },
  areaServed: { "@type": "Country", name: "Nigeria" },
  sameAs: [instagram],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-NG" className={font.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutScalar) }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppLink className="floating">Chat on WhatsApp</WhatsAppLink>
      </body>
    </html>
  );
}
