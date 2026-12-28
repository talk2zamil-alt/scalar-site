import type { Metadata } from "next";
import TrackRecord from "@/components/TrackRecord";
import { tools } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Zamil",
  description:
    "Zamil founded Scalar and does the work: Meta and Google ads, websites, automation and AI video for Nigerian businesses.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <section className="wide section page-top">
        <h1>You work directly with Zamil</h1>
        <p className="lead">
          Zamil founded Scalar and does the work: Meta and Google ads,
          websites, automation and AI video. The person who answers your
          message is the person who builds what you pay for.
        </p>
        <TrackRecord />
      </section>

      <section className="wide section about">
        <div>
          <h2>What you can expect</h2>
          <ul className="points">
            <li>A written price before any work starts</li>
            <li>Plain answers about what is working and what is not</li>
            <li>A website and an ad account that belong to you</li>
          </ul>
        </div>
        <div>
          <h2>What Zamil works with</h2>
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
    </>
  );
}
