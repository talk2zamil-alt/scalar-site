import { servicePrice } from "@/lib/prices";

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

// The prices are in lib/prices.ts. The dashboard uses each id, so keep them.
// A service with "extra: true" gets one line on the home page.
export const services = [
  {
    id: "websites",
    title: "Websites",
    text: "A fast website that works well on a phone and gives every visitor a clear next step: book, order or send you a message. Built with WordPress or custom code.",
    points: ["Landing pages", "Business websites", "Booking websites", "Online stores"],
    proof: {
      text: "See our demo booking website",
      href: "/work/spice-route-kitchen/",
    },
    message: "Hello Scalar, I want a website for my business.",
  },
  {
    id: "automation",
    title: "AI and automation",
    text: "Your website answers common questions, puts each booking in your email and a Google Sheet, and sends you a daily list. Nobody has to type anything twice.",
    points: [
      "An assistant that answers from your details",
      "Each booking in your email and Google Sheet",
      "A list of tomorrow's bookings every evening",
    ],
    proof: {
      text: "See the assistant in our demo",
      href: "/work/spice-route-kitchen/",
    },
    message: "Hello Scalar, I want to ask about AI and automation for my business.",
  },
  {
    id: "google-profile",
    title: "Google Business Profile",
    text: "We set up your business on Google Search and Maps, so people nearby can find you, call you and get directions.",
    points: [
      "Opening hours, photos and contacts",
      "Your services and a short description",
      "Help with Google's verification",
    ],
    message: "Hello Scalar, I want my business set up on Google.",
  },
  {
    id: "video",
    title: "AI animation",
    text: "Short animated videos for your product, offer or event, made with AI tools, so you don't need a film crew.",
    points: ["Script and captions", "Voice-over or music", "Sizes for Reels and WhatsApp Status"],
    message: "Hello Scalar, I want to ask about an AI animation for my business.",
  },
  {
    id: "meta-ads",
    title: "Meta ads",
    text: "We plan, make and manage your ads on Facebook and Instagram. People who see them can message you on WhatsApp, book or order.",
    points: [
      "Campaign and audience setup",
      "Ad words, pictures and videos",
      "Weekly checks and changes",
    ],
    extra: true,
    message: "Hello Scalar, I want to talk about Meta ads for my business.",
  },
  {
    id: "google-ads",
    title: "Google ads",
    text: "We put your business in front of people who are searching on Google for what you sell.",
    points: [
      "Search words and campaign setup",
      "Ads written for each service",
      "Weekly checks and changes",
    ],
    extra: true,
    message: "Hello Scalar, I want to talk about Google ads for my business.",
  },
];

// The founder's story on the About page, newest first.
// Only write what you can prove.
export const founderStory = [
  {
    year: "2026",
    title: "Founded Scalar",
    text: "One agency for the website and the automation behind it.",
  },
  {
    year: "2024",
    title: "Started an event brand",
    text: "Zamil owns Kogi Colour and Culture Fest in Kogi State, which held its second edition in 2025, and ran its Facebook and Instagram ads.",
    href: "https://www.instagram.com/kogicolor_fest",
    linkText: "See the event on Instagram",
  },
  {
    year: "2023",
    title: "Trained in marketing and WordPress",
    text: "Advanced Diploma in Mastering Elite Digital Marketing for Consultants, and a certificate in Build WordPress Sites That Attract Free Traffic. Both from Alison.",
  },
  {
    year: "2020",
    title: "Started in digital marketing",
    text: "Zamil has worked on personal projects and for other people, whose names stay private.",
  },
  {
    year: "2018",
    title: "Started as a blogger",
    text: "Zamil ran a Nigerian entertainment blog before moving into marketing.",
  },
];

// What Scalar stands for. Shown on the About page.
export const promises = [
  {
    title: "The price comes first",
    text: "You get the plan and the price in writing before you pay anything.",
  },
  {
    title: "What we set up is yours",
    text: "Your web address and your ad account are in your name, and they stay with you.",
  },
  {
    title: "You test it first",
    text: "You try everything on your own phone and ask for changes before it goes live.",
  },
  {
    title: "You hear the truth",
    text: "Once it is live, we tell you plainly what is working and what is not.",
  },
];

export const tools = [
  { job: "Websites", names: "WordPress and Next.js" },
  { job: "Automation", names: "Google Gemini, Make, Supabase and Google Sheets" },
  { job: "Video", names: "AI animation" },
  { job: "Ads", names: "Meta (Facebook and Instagram) and Google" },
];

// Shown under the first screen.
export const platforms = [
  "WordPress",
  "Next.js",
  "WhatsApp",
  "Google Sheets",
  "Google Gemini",
  "Make",
  "Supabase",
];

export const steps = [
  {
    title: "You send a message",
    text: "Tell us what you do, where you are and what takes too much of your time.",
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
      `Websites cost ${servicePrice("websites").toLowerCase()} and AI animations ${servicePrice("video").toLowerCase()}. The price list on the Services page shows each one. Automation and ads depend on the job. You get the exact price in writing before any work starts.`,
  },
  {
    question: "How long does a website take?",
    answer:
      "A booking website is ready 2 weeks after you send your words and photos. For anything bigger, the date is in your written plan.",
  },
  {
    question: "What kinds of business do you work with?",
    answer:
      "Any Nigerian business that wants a better website or less admin: shops, salons, schools, clinics, food businesses, events, property and more. If we are not right for the job, we will say so.",
  },
  {
    question: "What can you automate?",
    answer:
      "Work that follows the same steps every time: answering common questions, taking bookings, checking opening hours, emailing you, filling a Google Sheet and sending a daily list. Tell us what you do by hand today and we will say if it can be automated.",
  },
  {
    question: "Can the AI assistant get something wrong?",
    answer:
      "Yes, any AI can make mistakes. We give it your own details to answer from, such as prices and opening hours, and customers check and send the booking form themselves.",
  },
  {
    question: "Do you also run ads?",
    answer:
      "Yes, on Facebook, Instagram and Google, if you want more people to see your website. You pay the ad budget directly to Meta or Google, and our fee is separate.",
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
