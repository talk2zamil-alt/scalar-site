import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Scalar",
  description: "Who is behind Scalar and how we work.",
};

export default function AboutPage() {
  return (
    <section className="wide section page-top about">
      <h1>You work directly with Zamil</h1>
      <div className="about-text">
        <p className="lead">
          Zamil founded Scalar and does the work: Meta and Google ads,
          websites, automation and AI video.
        </p>
        <p>
          Zamil holds two Alison qualifications: an Advanced Diploma in
          Mastering Elite Digital Marketing for Consultants (2023) and a
          certificate in Build WordPress Sites That Attract Free Traffic
          (2023). Zamil also owns{" "}
          <Link href="/work/kogi-colour-and-culture-fest/">
            Kogi Colour and Culture Fest
          </Link>
          , an event brand in Kogi State.
        </p>
        <h2>What you can expect</h2>
        <ul className="points">
          <li>A written price before any work starts</li>
          <li>Plain answers about what is working and what is not</li>
          <li>A website and an ad account that belong to you</li>
        </ul>
      </div>
    </section>
  );
}
