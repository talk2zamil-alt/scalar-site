import Image from "next/image";
import Link from "next/link";
import Browser from "@/components/Browser";
import PhoneScreens from "@/components/PhoneScreens";
import WhatsAppLink from "@/components/WhatsAppLink";
import { servicePrice } from "@/lib/prices";

export default function Hero() {
  return (
    <>
      <section className="wide hero">
        <h1>We build your website, then bring customers to it.</h1>
        <div className="hero-row">
          <p className="lead">
            We run Meta and Google ads and build websites for shops, clinics,
            restaurants, schools, property and event brands across Nigeria.
            Websites cost {servicePrice("websites").toLowerCase()}.
          </p>
          <div className="buttons">
            <WhatsAppLink>Get a price on WhatsApp</WhatsAppLink>
            <Link className="button button-line" href="/work/">
              See the work
            </Link>
          </div>
        </div>
        <ul className="ticks">
          <li>Price in writing first</li>
          <li>Your ad account stays yours</li>
          <li>Ads checked every week</li>
        </ul>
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
              Our demo website for a restaurant that does not exist. It takes bookings, answers questions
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
                Ask for one like this
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
