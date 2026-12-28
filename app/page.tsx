import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Price from "@/components/Price";
import Questions from "@/components/Questions";
import TrackRecord from "@/components/TrackRecord";
import { formatDate, getPosts } from "@/lib/posts";
import { services, steps } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const latestPosts = getPosts().slice(0, 4);

  return (
    <>
      <Hero />

      <section className="wide section">
        <h2>Four ways we bring you customers</h2>
        <ul className="ruled two">
          {services.map((service) => (
            <li key={service.id}>
              <h3>
                <Link href={`/services/#${service.id}`}>{service.title}</Link>
              </h3>
              <p>{service.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wide section">
        <h2>The experience behind Scalar</h2>
        <figure className="event-picture">
          <Image
            src="/work/kogi-fest-crowd.jpg"
            width={1280}
            height={800}
            alt="A smiling crowd covered in coloured powder at night"
          />
          <figcaption>
            Kogi Colour and Culture Fest 2025, the event Zamil owns and
            advertised
          </figcaption>
        </figure>
        <TrackRecord />
        <Link className="button button-line" href="/about/">
          Meet Zamil
        </Link>
      </section>

      <Price />

      <section className="wide section">
        <h2>From first message to live</h2>
        <ol className="ruled four steps">
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wide section latest">
        <h2>Latest posts</h2>
        <div>
          <ul>
            {latestPosts.map((post) => (
              <li key={post.slug}>
                <Link href={`/work/${post.slug}/`}>{post.title}</Link>
                <span>
                  {post.label}, {formatDate(post.date)}
                </span>
              </li>
            ))}
          </ul>
          <Link className="button button-line" href="/work/">
            See all work
          </Link>
        </div>
      </section>

      <Questions />
    </>
  );
}
