import Link from "next/link";
import Hero from "@/components/Hero";
import Price from "@/components/Price";
import Questions from "@/components/Questions";
import { formatDate, getPosts } from "@/lib/posts";
import { services, steps } from "@/lib/site";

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
