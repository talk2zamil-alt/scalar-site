import WhatsAppLink from "@/components/WhatsAppLink";
import { prices, priceText } from "@/lib/prices";

const groups = [
  {
    title: "Websites",
    service: "websites",
    note: "You pay half at the start and half when it is ready. Hosting, your web address and later changes are not in these prices. Their costs are written in your plan before you pay anything.",
  },
  {
    title: "Google Business Profile",
    service: "google-profile",
    note: "This is a one-time setup.",
  },
  {
    title: "AI animation",
    service: "video",
    note: "Each animation includes one idea, the script, a voice-over or music, captions, sizes for Reels and WhatsApp Status, and one round of changes. Money for ads is separate.",
  },
];

// The price list on the Services page. Change the prices in lib/prices.ts.
export default function Price() {
  return (
    <section className="dark" id="prices">
      <div className="wide section">
        <h2>Prices</h2>
        <p className="lead">
          You get the exact price in writing before any work starts. Automation
          and ads are priced for your business.
        </p>
        {groups.map((group) => (
          <div className="price-group" key={group.title}>
            <div>
              <h3>{group.title}</h3>
              <p>{group.note}</p>
            </div>
            <ul>
              {prices
                .filter((price) => price.service === group.service)
                .map((price) => (
                  <li key={price.name}>
                    <h4>{price.name}</h4>
                    <strong>{priceText(price)}</strong>
                    <p>{price.text}</p>
                    <WhatsAppLink
                      className="ask"
                      message={`Hello Scalar, I want to ask about this: ${price.name}.`}
                    >
                      Ask about this
                    </WhatsAppLink>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
