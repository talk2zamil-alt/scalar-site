// Everything you are likely to change lives in this file.

// Your real WhatsApp number does NOT go here, because GitHub is public.
// It goes in .env.local on your computer and in your hosting settings,
// as NEXT_PUBLIC_WHATSAPP_NUMBER. Until then the site uses this fake number.
const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2340000000000";

// The address of the live website. Used for Google and for shared links.
export const siteUrl = "https://scalar.ng";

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

// "price" shows under the service on the home page. Write a starting price
// there when you have one, like "From ₦100,000 a month".
export const services = [
  {
    id: "meta-ads",
    title: "Meta ads",
    price: "Priced for your business",
    text: "We plan, make and manage your ads on Facebook and Instagram. People who see them can message you on WhatsApp, book or order.",
    points: [
      "Campaign and audience setup",
      "Ad words, pictures and videos",
      "Weekly checks and changes",
    ],
    proof: {
      text: "See the festival we advertised",
      href: "/work/kogi-colour-and-culture-fest/",
    },
    message: "Hello Scalar, I want to talk about Meta ads for my business.",
  },
  {
    id: "google-ads",
    title: "Google ads",
    price: "Priced for your business",
    text: "We put your business in front of people who are searching on Google for what you sell.",
    points: [
      "Search words and campaign setup",
      "Ads written for each service",
      "Weekly checks and changes",
    ],
    message: "Hello Scalar, I want to talk about Google ads for my business.",
  },
  {
    id: "websites",
    title: "Websites",
    price: "Booking websites: ₦150,000 for our first two clients, then ₦300,000",
    text: "A fast website that works well on a phone and gives every visitor a clear next step: book, order or send you a message.",
    points: ["Business websites", "Booking websites", "WordPress or custom code"],
    proof: {
      text: "See a booking website we built",
      href: "/work/spice-route-kitchen/",
    },
    message: "Hello Scalar, I want a website for my business.",
  },
  {
    id: "automation",
    title: "AI and automation",
    price: "Priced for the job",
    text: "An assistant answers common questions on your website, and routine admin gets done without you typing it twice.",
    points: ["Website assistants", "Bookings sent to Google Sheets", "Daily summary emails"],
    proof: {
      text: "See our booking assistant",
      href: "/work/spice-route-kitchen/",
    },
    message: "Hello Scalar, I want to ask about AI and automation for my business.",
  },
  {
    id: "video",
    title: "AI video ads",
    price: "Priced for the job",
    text: "Short animated videos that show your product or offer, made with AI tools, so you don't need a film crew.",
    points: ["Product videos", "Event promos", "Sizes for Reels and Status"],
    message: "Hello Scalar, I want to ask about an AI video ad.",
  },
];

// Shown on the home page and the About page, newest first.
// Add a client or a result here when you have one. Only write what you can prove.
export const trackRecord = [
  {
    year: "2026",
    title: "Spice Route Kitchen",
    text: "Our demo booking website with an AI assistant. It scored 95 out of 100 for speed and 100 for accessibility in Google's Lighthouse test for phones.",
    href: "/work/spice-route-kitchen/",
    linkText: "See how it works",
  },
  {
    year: "2024",
    title: "Kogi Colour and Culture Fest",
    text: "Zamil's own event brand in Kogi State, with a second edition in 2025. Zamil planned and ran its ads on Facebook and Instagram.",
    href: "/work/kogi-colour-and-culture-fest/",
    linkText: "Read about the festival",
  },
  {
    year: "2023",
    title: "Trained in marketing and WordPress",
    text: "Advanced Diploma in Mastering Elite Digital Marketing for Consultants, and a certificate in Build WordPress Sites That Attract Free Traffic. Both from Alison.",
  },
  {
    year: "2020",
    title: "Started in digital marketing",
    text: "Zamil has worked in digital marketing ever since, on personal projects and for other people.",
  },
  {
    year: "2018",
    title: "Started as a blogger",
    text: "Zamil ran a Nigerian entertainment blog before moving into marketing.",
  },
];

export const tools = [
  { job: "Ads", names: "Meta (Facebook and Instagram) and Google" },
  { job: "Websites", names: "WordPress and Next.js" },
  { job: "Automation", names: "Google Gemini, Make, Supabase and Google Sheets" },
  { job: "Video", names: "AI animation" },
];

// Shown under the first screen.
export const platforms = [
  "Facebook",
  "Instagram",
  "Google",
  "WhatsApp",
  "WordPress",
  "Next.js",
  "Google Gemini",
  "Make",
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
    question: "How much does it cost?",
    answer:
      "The Booking Website is ₦150,000 for our first two clients, then ₦300,000. Ads, automation, video and other websites depend on the job. You get the price in writing before any work starts.",
  },
  {
    question: "How long does a website take?",
    answer:
      "A Booking Website is ready 2 weeks after you send your words and photos. For anything bigger, the date is in your written plan.",
  },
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
