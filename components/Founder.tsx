import Image from "next/image";
import Link from "next/link";

type Props = { heading: "h1" | "h2" };

export default function Founder({ heading: Heading }: Props) {
  return (
    <section className="wide section founder">
      <Heading>The person who builds your website also brings the customers.</Heading>
      <Image
        src="/zamil.jpg"
        width={960}
        height={958}
        alt="Muhammed-Muzamil Abdulrahman, founder of Scalar"
      />
      <div className="founder-text">
        <p>
          <strong>Muhammed-Muzamil Abdulrahman</strong>, known as Zamil,
          founded <strong>Scalar</strong> in 2026 and does the work. Most
          businesses hire one person for the website and another for the
          marketing, then stand between the two. Here, one person is
          responsible for both.
        </p>
        <p>
          Zamil has been blogging since 2018, starting with a Nigerian
          entertainment blog, and has worked in digital marketing since 2020.
          Zamil has trained in Meta ads, has an Advanced Diploma in digital
          marketing for consultants and owns{" "}
          <Link href="/work/kogi-colour-and-culture-fest/">
            Kogi Colour and Culture Fest
          </Link>
          , an event brand in Kogi State.
        </p>
        <p>
          That is why Scalar works like an owner would: agree on the price in
          writing, build it properly, then say plainly what is working and what
          is not.
        </p>
        <p>
          Zamil has also worked on projects for other people and keeps their
          names private. The work you see on this site is Zamil&apos;s own.
        </p>
        <p className="founder-name">
          Muhammed-Muzamil Abdulrahman
          <span>Founder, Scalar</span>
        </p>
        {Heading === "h2" && (
          <Link className="button button-line" href="/about/">
            More about Zamil
          </Link>
        )}
      </div>
    </section>
  );
}
