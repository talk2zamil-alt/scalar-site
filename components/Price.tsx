import WhatsAppLink from "@/components/WhatsAppLink";
import { bookingWebsite } from "@/lib/site";

// The Booking Website offer. Shown on the home page and the Services page.
export default function Price() {
  return (
    <section className="dark" id="prices">
      <div className="wide section price-grid">
        <div>
          <h2>The Booking Website</h2>
          <p className="price">₦150,000</p>
          <p>
            For our first two clients. After that it is ₦300,000. You pay half
            at the start and half when it is ready.
          </p>
          <p>
            Hosting, small text changes and help cost ₦20,000 a month. Your web
            address is paid separately, once a year.
          </p>
          <WhatsAppLink
            className="button button-white"
            message="Hello Scalar, I want to ask about the Booking Website."
          >
            Ask for this website
          </WhatsAppLink>
        </div>
        <div>
          <ul className="included">
            {bookingWebsite.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            For ads, automation, video or a different website, the price
            depends on the job. You get it in writing before any work starts.
          </p>
        </div>
      </div>
    </section>
  );
}
