import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsAppLink from "@/components/WhatsAppLink";
import "./globals.css";

const font = Schibsted_Grotesk({
  variable: "--font-main",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Scalar | Ads, websites and automation in Nigeria",
  description:
    "Scalar runs Meta and Google ads, builds websites and sets up AI tools for businesses across Nigeria.",
  // Hidden from Google while this is a test. Remove this line at launch.
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-NG" className={font.variable}>
      <body>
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
