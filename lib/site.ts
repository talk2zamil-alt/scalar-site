// Everything you are likely to change lives in this file.

// Your real WhatsApp number does NOT go here, because GitHub is public.
// It goes in .env.local on your computer and in your hosting settings,
// as NEXT_PUBLIC_WHATSAPP_NUMBER. Until then the site uses this fake number.
const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2340000000000";

export const email = "scalarng@gmail.com";
export const instagram = "https://www.instagram.com/scalar_ng/";

export function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { href: "/services/", label: "Services" },
  { href: "/work/", label: "Work" },
  { href: "/services/#prices", label: "Prices" },
  { href: "/about/", label: "About" },
];

export const services = [
  {
    id: "ads",
    title: "Meta and Google ads",
    text: "We put your business in front of people on Facebook, Instagram and Google who are likely to buy from you.",
    points: ["Campaign setup", "Ad words and pictures", "Weekly checks and changes"],
    message: "Hello Scalar, I want to talk about Meta or Google ads for my business.",
  },
  {
    id: "websites",
    title: "Websites",
    text: "A fast website that works well on a phone and gives every visitor a clear next step: book, order or send you a message.",
    points: ["Business websites", "Booking websites", "WordPress or custom code"],
    message: "Hello Scalar, I want a website for my business.",
  },
  {
    id: "automation",
    title: "AI and automation",
    text: "An assistant answers common questions on your website, and routine admin gets done without you typing it twice.",
    points: ["Website assistants", "Bookings sent to Google Sheets", "Daily summary emails"],
    message: "Hello Scalar, I want to ask about AI and automation for my business.",
  },
  {
    id: "video",
    title: "AI video ads",
    text: "Short animated videos that show your product or offer, made with AI tools, so you don't need a film crew.",
    points: ["Product videos", "Event promos", "Sizes for Reels and Status"],
    message: "Hello Scalar, I want to ask about an AI video ad.",
  },
];

export const steps = [
  {
    title: "You send a message",
    text: "Tell us what you sell, where you are and what you want more of.",
  },
  {
    title: "We send a plan and a price",
    text: "You see what we will do and what it costs before you pay anything.",
  },
  {
    title: "We build and test",
    text: "You try it on your own phone and ask for changes before it goes live.",
  },
  {
    title: "You go live",
    text: "We launch, watch how it does and tell you plainly what is working.",
  },
];

export const questions = [
  {
    question: "What kinds of business do you work with?",
    answer:
      "Any Nigerian business that wants more customers: shops, salons, schools, clinics, food businesses, events, property and more. If we are not right for the job, we will say so.",
  },
  {
    question: "Do I need a website before I run ads?",
    answer:
      "Not always. Some ads can send people straight to your WhatsApp. A website helps when customers want to see prices, photos or a booking form before they message you.",
  },
  {
    question: "Does your fee include the money for ads?",
    answer:
      "No. You pay your ad budget directly to Meta or Google. Our fee is for planning, making and managing the ads.",
  },
  {
    question: "Can you promise me a number of sales?",
    answer:
      "No. Results depend on your offer, your price and how fast you reply to people. We promise the work we agreed, and a clear report on how it did.",
  },
  {
    question: "Who owns the website and the ad account?",
    answer:
      "You do. Your web address and your ad account are set up in your name, so they stay with you if we stop working together.",
  },
];

export const bookingWebsite = [
  "Your services or menu, photos and opening hours",
  "A booking form that works on every phone",
  "An email and a Google Sheet row for each booking",
  "A list of tomorrow's bookings every evening",
  "Ready 2 weeks after you send your words and photos",
  "One round of changes before you go live",
];
