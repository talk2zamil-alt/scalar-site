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

// What the demo really does for the owner. Checked in the demo's code.
const ownerParts = [
  {
    title: "Questions get answered",
    text: "The assistant replies about the menu, prices and opening hours, so the owner does not have to.",
  },
  {
    title: "Bad bookings are stopped",
    text: "Nobody can book a time when the restaurant is closed.",
  },
  {
    title: "Records fill themselves",
    text: "Each booking is saved, emailed to the owner and added to a Google Sheet.",
  },
  {
    title: "Tomorrow is planned",
    text: "Every evening, the owner gets a list of the next day's bookings by email.",
  },
];

export default function Home() {
  const mainServices = services.filter((service) => !service.extra);
  const extraServices = services.filter((service) => service.extra);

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

      <section className="dark">
        <div className="wide section">
          <h2>Then see what the owner gets</h2>
          <p className="lead">
            This is the automation behind the same demo. We can do the same for
            appointments, orders and enquiries in your business.
          </p>
          <ul className="ruled four">
            {ownerParts.map((part) => (
              <li key={part.title}>
                <h3>{part.title}</h3>
                <p>{part.text}</p>
              </li>
            ))}
          </ul>
          <WhatsAppLink
            className="button button-white"
            message="Hello Scalar, I want to automate some work in my business."
          >
            Ask what we can automate
          </WhatsAppLink>
        </div>
      </section>

      <div className="soft">
        <section className="wide section">
          <h2>What we do, and what it costs</h2>
          <p className="lead">
            Take one service or all of them. You get an exact price in writing
            before any work starts.
          </p>
          <ul className="service-list">
            {mainServices.map((service) => (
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
          <p className="also">
            We also run{" "}
            {extraServices.map((service, index) => (
              <span key={service.id}>
                {index > 0 && " and "}
                <Link href={`/services/#${service.id}`}>{service.title}</Link>
              </span>
            ))}{" "}
            when you want more people to see your website.
          </p>
        </section>
      </div>

      <section className="wide section agency">
        <div>
          <h2>One agency for the website and the work behind it</h2>
        </div>
        <div>
          <p className="lead">
            A website can look good and still leave you answering the same
            questions and copying bookings by hand. Scalar builds the website
            and the automation together.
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
