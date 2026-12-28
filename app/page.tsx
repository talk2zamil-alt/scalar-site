import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Questions from "@/components/Questions";
import Steps from "@/components/Steps";
import WhatsAppLink from "@/components/WhatsAppLink";
import { servicePrice } from "@/lib/prices";
import { platforms, services } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const demoParts = [
  {
    title: "Pick from the menu",
    text: "Dishes and prices in naira, sorted by dinner, brunch and drinks.",
    picture: "/work/screen-menu.jpg",
  },
  {
    title: "Ask the assistant",
    text: "It suggests dishes for your budget and gets a booking ready.",
    picture: "/work/screen-chat.jpg",
  },
  {
    title: "Book a table",
    text: "Each booking goes to an email and a Google Sheet.",
    picture: "/work/screen-book.jpg",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="wide platforms">
        <h2>Platforms we work with</h2>
        <ul>
          {platforms.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>

      <section className="wide section">
        <h2>Test the demo like a customer</h2>
        <p className="lead">
          Spice Route Kitchen is not a real restaurant. We built it so you can
          try everything before you order a website.
        </p>
        <ul className="demo">
          {demoParts.map((part) => (
            <li key={part.title}>
              <Image src={part.picture} width={900} height={720} alt="" />
              <h3>{part.title}</h3>
              <p>{part.text}</p>
            </li>
          ))}
        </ul>
        <Link className="button button-line" href="/work/spice-route-kitchen/">
          See how we built it
        </Link>
      </section>

      <div className="soft">
        <section className="wide section">
          <h2>What we do, and what it costs</h2>
          <p className="lead">
            Take one service or all of them. You get an exact price in writing
            before any work starts.
          </p>
          <ul className="service-list">
            {services.map((service) => (
              <li key={service.id}>
                <h3>
                  <Link href={`/services/#${service.id}`}>{service.title}</Link>
                </h3>
                <div>
                  <strong>{servicePrice(service.id)}</strong>
                  <p>{service.text}</p>
                </div>
                <WhatsAppLink
                  className="button button-line button-small"
                  message={service.message}
                >
                  Ask about this
                </WhatsAppLink>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="wide section agency">
        <div>
          <h2>One agency for the website and the ads</h2>
        </div>
        <div>
          <p className="lead">
            Most businesses hire one company for the website and another for
            the marketing, then stand between the two. Scalar takes
            responsibility for both.
          </p>
          <p>
            We agree on the price in writing, build it properly, then say
            plainly what is working and what is not.
          </p>
          <Link className="button button-line" href="/about/">
            About Scalar
          </Link>
        </div>
      </section>

      <Steps />

      <Questions />
    </>
  );
}
