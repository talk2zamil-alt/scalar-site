import type { Metadata } from "next";
import Link from "next/link";
import Price from "@/components/Price";
import Questions from "@/components/Questions";
import WhatsAppLink from "@/components/WhatsAppLink";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services and prices",
  description:
    "Meta ads, Google ads, websites, Google Business Profile, AI and AI animation, with prices, for businesses across Nigeria.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="wide section page-top">
        <h1>Services</h1>
        <p className="lead">
          Take one service, or let us handle everything from the first ad to
          the final booking.
        </p>
        <ul className="service-list">
          {services.map((service) => (
            <li key={service.id} id={service.id}>
              <h2>{service.title}</h2>
              <div>
                <p>{service.text}</p>
                <WhatsAppLink className="ask" message={service.message}>
                  Ask about this
                </WhatsAppLink>
                {service.proof && (
                  <Link className="proof" href={service.proof.href}>
                    {service.proof.text}
                  </Link>
                )}
              </div>
              <ul className="points">
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <Price />

      <Questions />
    </>
  );
}
