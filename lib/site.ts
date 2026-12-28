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

// The prices are in lib/prices.ts.
export const services = [
  {
    id: "meta-ads",
    title: "Meta ads",
    text: "We plan, make and manage your ads on Facebook and Instagram. People who see them can message you on WhatsApp, book or order.",
    points: [
      "Campaign and audience setup",
      "Ad words, pictures and videos",
      "Weekly checks and changes",
    ],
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
    message: "Hello Scalar, I want to talk about Google ads for my business.",
  },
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
    id: "automation",
    title: "AI and automation",
    text: "An assistant answers common questions on your website, and routine admin gets done without you typing it twice.",
    points: ["Website assistants", "Bookings sent to Google Sheets", "Daily summary emails"],
    proof: {
      text: "See the assistant in our demo",
      href: "/work/spice-route-kitchen/",
    },
    message: "Hello Scalar, I want to ask about AI and automation for my business.",
  },
  {
    id: "video",
    title: "AI animation",
    text: "Short animated videos for your product, offer or event, made with AI tools, so you don't need a film crew.",
    points: ["Script and captions", "Voice-over or music", "Sizes for Reels and WhatsApp Status"],
    message: "Hello Scalar, I want to ask about an AI animation for my business.",
  },
];

// The founder's story on the About page, newest first.
// Only write what you can prove.
export const founderStory = [
  {
    year: "2026",
    title: "Founded Scalar",
    text: "One agency for the website, the ads and the tools that connect them.",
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
    title: "You pay for ads directly",
    text: "Your ad budget goes straight to Meta or Google. Our fee is separate.",
  },
  {
    title: "You hear the truth",
    text: "We check ads every week and tell you what is working and what is not.",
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
      `Websites cost ${servicePrice("websites").toLowerCase()} and AI animations ${servicePrice("video").toLowerCase()}. The price list on the Services page shows each one. Ads and automation depend on the job. You get the exact price in writing before any work starts.`,
  },
  {
    question: "How long does a website take?",
    answer:
      "A booking website is ready 2 weeks after you send your words and photos. For anything bigger, the date is in your written plan.",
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
