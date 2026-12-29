import type { Metadata } from "next";
import Link from "next/link";
import Founder from "@/components/Founder";
import Steps from "@/components/Steps";
import { promises, services, tools } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Scalar",
  description:
    "Scalar is a website and automation agency in Nigeria. We build websites for established businesses and automate the work behind them.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <section className="wide section page-top about-top">
        <h1>One agency for your website and the work behind it.</h1>
        <div className="about">
          <p className="lead">
            Scalar is a website and automation agency in Nigeria, started in
            2026. A website can look good and still leave you answering the
            same questions and copying bookings by hand. We build the website
            and the automation together.
          </p>
          <p>
            We work with owners of established businesses who want a website
            that earns its place and less admin every day: shops, clinics,
            restaurants, schools, property and event brands across Nigeria.
          </p>
        </div>
      </section>

      <section className="dark">
        <div className="wide section">
          <h2>What we stand for</h2>
          <ul className="ruled four">
            {promises.map((promise) => (
              <li key={promise.title}>
                <h3>{promise.title}</h3>
                <p>{promise.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wide section about">
        <div>
          <h2>What we do</h2>
          <ul className="links">
            {services.map((service) => (
              <li key={service.id}>
                <Link href={`/services/#${service.id}`}>{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>What we work with</h2>
          <dl className="tools">
            {tools.map((tool) => (
              <div key={tool.job}>
                <dt>{tool.job}</dt>
                <dd>{tool.names}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Steps />

      <Founder />
    </>
  );
}
