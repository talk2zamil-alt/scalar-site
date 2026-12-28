import type { Metadata } from "next";
import Link from "next/link";
import Founder from "@/components/Founder";
import Hero from "@/components/Hero";
import PostRow from "@/components/PostRow";
import Questions from "@/components/Questions";
import WhatsAppLink from "@/components/WhatsAppLink";
import { getPosts, type Post } from "@/lib/posts";
import { platforms, services, steps } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  // The demo is already the big picture at the top, so it comes last here.
  const isDemo = (post: Post) => post.slug === "spice-route-kitchen";
  const posts = getPosts();
  const demo = posts.filter(isDemo);
  const others = posts.filter((post) => !isDemo(post));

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

      <section className="wide section home-work">
        <h2>Work you can open and check</h2>
        <p className="lead">
          A festival our founder owns and advertised, and a demo website you
          can test yourself.
        </p>
        <div className="post-list">
          {[...others, ...demo].slice(0, 3).map((post) => (
            <PostRow key={post.slug} post={post} heading="h3" />
          ))}
        </div>
        <Link className="button button-line" href="/work/">
          See all work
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
                  <strong>{service.price}</strong>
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

      <Founder heading="h2" />

      <div className="soft">
        <section className="wide section">
          <h2>How we work with you</h2>
          <ol className="ruled four steps">
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <Questions />
    </>
  );
}
