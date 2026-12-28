// Every price on the website comes from this file.
// Amounts are in naira, written without commas.
// "service" is the id of the service in lib/site.ts.
export const prices = [
  {
    service: "websites",
    name: "Landing page",
    amount: 100000,
    startingPrice: true,
    text: "One page for an ad, a launch or an event. It leads people to a single action, such as sending you a message.",
  },
  {
    service: "websites",
    name: "Business website",
    amount: 150000,
    startingPrice: true,
    text: "Pages for your services, your work, your prices and how to reach you, with a WhatsApp button always in view.",
  },
  {
    service: "websites",
    name: "Booking website",
    amount: 200000,
    startingPrice: true,
    text: "Customers book from their phone. You get an email and a Google Sheet row for each booking, and a list of tomorrow's bookings every evening.",
  },
  {
    service: "websites",
    name: "Online store",
    amount: 200000,
    startingPrice: true,
    text: "Your products with photos, prices and a clear way to order. Online payment and delivery are planned and priced with you.",
  },
  {
    service: "google-profile",
    name: "Google Business Profile setup",
    amount: 20000,
    startingPrice: false,
    text: "Your business on Google Search and Maps, with your opening hours, photos, phone number and website.",
  },
  {
    service: "video",
    name: "15-second animation",
    amount: 20000,
    startingPrice: true,
    text: "One clear message, such as an offer, a new product or an event date.",
  },
  {
    service: "video",
    name: "30-second animation",
    amount: 40000,
    startingPrice: true,
    text: "Time to show a problem, your product and what to do next.",
  },
  {
    service: "video",
    name: "60-second animation",
    amount: 60000,
    startingPrice: true,
    text: "A short story that explains your business or how your service works.",
  },
];

export type Price = (typeof prices)[number];

export function naira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export function priceText({ amount, startingPrice }: Price) {
  return startingPrice ? `From ${naira(amount)}` : naira(amount);
}

// The lowest price of a service, or a short line when it has none.
export function servicePrice(service: string) {
  const [lowest] = prices
    .filter((price) => price.service === service)
    .sort((a, b) => a.amount - b.amount);
  return lowest ? priceText(lowest) : "Priced for your business";
}
