import Image from "next/image";
import Link from "next/link";
import Browser from "@/components/Browser";
import PhoneScreens from "@/components/PhoneScreens";
import WhatsAppLink from "@/components/WhatsAppLink";

export default function Hero() {
  return (
    <>
      <section className="wide hero">
        <h1>We build your website, then bring customers to it.</h1>
        <div className="hero-row">
          <p className="lead">
            Meta and Google ads, websites and automation for businesses across
            Nigeria. Booking websites start from ₦150,000.
          </p>
          <div className="buttons">
            <WhatsAppLink>Get a price on WhatsApp</WhatsAppLink>
            <Link className="button button-line" href="/work/">
              See the work
            </Link>
          </div>
        </div>
      </section>

      <section className="green">
        <div className="wide showcase">
          <div className="showcase-pictures">
            <Browser
              src="/work/spice-route-home.jpg"
              address="spice-route-next.vercel.app"
              alt="Home page of the Spice Route Kitchen demo website"
            />
            <Image
              className="phone"
              src="/work/spice-route-chat.jpg"
              width={640}
              height={1385}
              alt="The AI assistant on a phone, preparing a table booking for four"
            />
          </div>
          <PhoneScreens />
          <div className="showcase-text">
            <h2>Spice Route Kitchen</h2>
            <p>
              Our demo restaurant website. It takes bookings, answers questions
              with an AI assistant and sends every booking to the owner&apos;s
              email and Google Sheet.
            </p>
            <div className="card-links">
              <a
                href="https://spice-route-next.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
              >
                Try it yourself
              </a>
              <WhatsAppLink
                className="want"
                message="Hello Scalar, I want a website like Spice Route Kitchen."
              >
                I want a site like this
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
