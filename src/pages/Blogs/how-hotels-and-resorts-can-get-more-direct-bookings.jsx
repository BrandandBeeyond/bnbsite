import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import HexCanvas from "../../components/hexcanvas/HexCanvas";

const SITE = "https://brandandbeeyond.com";
const SLUG = "how-hotels-and-resorts-can-get-more-direct-bookings";
const IMG = "/blog-images/direct-bookings";
const TITLE =
  "How Hotels and Resorts Can Get More Direct Bookings Without Depending Only on Travel Platforms";

const meta = {
  title: "How Hotels and Resorts Can Get More Direct Bookings | BnB",
  description:
    "Discover how hotels and resorts can increase direct bookings through SEO, website optimization, Google Ads and social media marketing.",
  keywords:
    "hotel digital marketing agency, resort digital marketing services, hotel marketing agency in India, direct hotel bookings, hotel online booking strategies, digital marketing for hotels and resorts, how to increase hotel bookings, how to get direct bookings for hotels, resort marketing strategies, hotel website development, hotel SEO services, hotel social media marketing, hotel lead generation strategies, hotel Google Ads management, online marketing for resorts, hotel website optimization, increase resort bookings online, hospitality digital marketing agency, hotel branding and promotion, digital marketing agency for resorts, direct booking strategies for resorts, digital marketing agency in Nashik, Brand and Beeyond",
};

const C = {
  bg: "#141414",
  card: "#1f1f1f",
  line: "#333333",
  head: "#ffffff",
  body: "#d4d4d8",
  accent: "#f5a623",
};

const intro = [
  "Travel platforms are useful. They bring visibility, and for a new property they can fill rooms quickly. The problem starts when they become the only way guests find you.",
  "Every booking that comes through a third-party platform carries a commission, and the platform owns the guest relationship, not you. The goal is not to leave these platforms. It is to build your own channels so that more of your guests book with you directly.",
  "This guide explains how hotels and resorts can do that using their website, search, social media, ads, offers and WhatsApp.",
];

const sections = [
  {
    n: "1",
    heading: "Why Hotels and Resorts Depend Too Much on Third-Party Booking Platforms",
    image: "01-dependence-on-ota.jpg",
    alt: "Hotel owner reviewing booking commissions from travel platforms",
    paragraphs: [
      "Most properties start on travel platforms because that is where travellers already search. It is quick to set up and brings bookings from day one. Over time, that convenience turns into dependence.",
      "Commission is the obvious cost, and it can take a large share of every booking. The less obvious costs matter just as much:",
    ],
    bullets: [
      "You compete on price against every other listing on the same page.",
      "You rarely get the guest's email or phone number, so repeat bookings are harder.",
      "Platform rules, rankings and fees can change without notice.",
      "Your brand is shown in the platform's format, not your own.",
    ],
    closing:
      "Direct bookings fix these problems. You keep more of the revenue, you own the guest data and you can build a brand people remember. The rest of this guide covers how to get there.",
  },
  {
    n: "2",
    heading: "Build a Website That Converts Visitors into Guests",
    image: "02-hotel-website.jpg",
    alt: "Mobile-friendly hotel website with booking enquiry button",
    paragraphs: [
      "Your website is the one place where you control the story, the price and the booking process. If it is slow, confusing or hard to use on a phone, guests go back to the platform they trust.",
      "A hotel website that converts usually has these basics:",
    ],
    bullets: [
      "Fast loading on mobile, since most travellers browse on their phones.",
      "Clear photos and short video of rooms, food, pool and surroundings.",
      "A visible Book Now or Enquire button on every page.",
      "Room types, amenities and policies explained in plain language.",
      "A simple booking or enquiry form with as few fields as possible.",
      "Contact details, location map and WhatsApp link that are easy to find.",
    ],
    closing:
      "Good hotel website development is not just about looks. Every page should answer a guest's question and move them one step closer to booking.",
  },
  {
    n: "3",
    heading: "Improve Google Search Visibility Through Hotel SEO",
    image: "03-hotel-seo.jpg",
    alt: "Hotel SEO search results showing a resort ranking on Google",
    paragraphs: [
      "Many guests search Google before they open a travel platform. Phrases like 'resort near Mumbai', 'best hotel in Nashik' or 'pool villa near me' are high-intent searches. If your website does not appear, someone else gets that guest.",
      "Hotel SEO services focus on a few areas:",
    ],
    bullets: [
      "Pages for each room type, experience and location, each targeting a real search phrase.",
      "Blog content that answers travel questions, such as itineraries, best seasons and things to do nearby.",
      "Clean website structure, fast speed and mobile friendliness.",
      "Proper titles, descriptions, image alt text and schema markup.",
      "Links from travel blogs, local directories and relevant websites.",
    ],
    closing:
      "SEO takes time, but unlike ads it keeps working after you stop spending. It is one of the strongest long-term ways to increase resort bookings online.",
  },
  {
    n: "4",
    heading: "Use Google Business Profile to Attract Nearby Travellers",
    image: "04-google-business-profile.jpg",
    alt: "Google Business Profile of a resort with photos, reviews and call button",
    paragraphs: [
      "When someone searches for a stay in your area, Google often shows a map with a few properties first. Your Google Business Profile decides whether you are one of them.",
    ],
    bullets: [
      "Fill in every detail: category, address, phone, website, hours and amenities.",
      "Upload fresh, high-quality photos and videos regularly.",
      "Post offers, events and updates.",
      "Reply to reviews, good and bad, in a calm and helpful tone.",
      "Keep the booking or enquiry link pointing to your own website.",
    ],
    closing:
      "A complete profile helps nearby travellers find you, call you and get directions in a few taps.",
  },
  {
    n: "5",
    heading: "Turn Social Media Engagement into Room Bookings",
    image: "05-hotel-social-media.jpg",
    alt: "Resort Instagram reels and posts driving direct bookings",
    paragraphs: [
      "Likes do not fill rooms. Social media works for hotels when it moves people from 'this looks lovely' to 'let me check dates'.",
    ],
    bullets: [
      "Show real experiences: the morning view, the food, a guest's first look at the villa.",
      "Use Reels and short videos, which travellers increasingly use for inspiration.",
      "Add a clear call to action: link in bio, WhatsApp button or booking page.",
      "Share guest stories and festive or seasonal offers.",
      "Reply to comments and messages quickly, since fast replies build trust.",
    ],
    closing:
      "Strong hotel social media marketing builds desire first, then makes the next step easy.",
  },
  {
    n: "6",
    heading: "Run Targeted Google and Meta Ads",
    image: "06-hotel-ads.jpg",
    alt: "Google Ads and Meta Ads campaign dashboard for a resort",
    paragraphs: [
      "SEO and social build over time. Ads bring guests in now, which is useful before peak seasons, festivals and long weekends.",
    ],
    bullets: [
      "Google Search Ads reach people already searching for stays in your area.",
      "Google Ads on your own brand name stop other platforms from taking those guests.",
      "Meta Ads (Facebook and Instagram) reach people by location, age and interests.",
      "Retargeting ads remind website visitors who did not book.",
      "Separate campaigns for couples, families, weddings and corporate groups perform better than one general ad.",
    ],
    closing:
      "Hotel Google Ads management works best when you track what matters: enquiries and bookings, not just clicks.",
  },
  {
    n: "7",
    heading: "Use Attractive Offers to Encourage Direct Bookings",
    image: "07-direct-booking-offers.jpg",
    alt: "Direct booking offer banner for a resort website",
    paragraphs: [
      "Guests often compare your website with a travel platform before paying. Give them a reason to choose you.",
    ],
    bullets: [
      "A direct-booking benefit such as a complimentary meal, late check-out or room upgrade where possible.",
      "Seasonal packages for monsoon, winter, Diwali and long weekends.",
      "Early-booking and extended-stay offers.",
      "Experience-led packages, such as a couples getaway or family celebration.",
    ],
    closing:
      "Value that guests can see beats discounting. Extra benefits protect your rates and still give guests a reason to book direct.",
  },
  {
    n: "8",
    heading: "Build Trust Through Guest Reviews and Testimonials",
    image: "08-guest-reviews.jpg",
    alt: "Guest reviews and testimonials displayed on a hotel website",
    paragraphs: [
      "Travellers trust other travellers more than they trust your brochure. Reviews often decide the booking.",
    ],
    bullets: [
      "Ask happy guests for a Google review, ideally at check-out or in a follow-up message.",
      "Show real testimonials and guest photos on your website and social pages.",
      "Reply to every review, and handle negative ones calmly and with a clear fix.",
      "Use review highlights in ads and booking pages.",
    ],
    closing:
      "Consistent, genuine reviews build credibility that makes guests comfortable booking directly.",
  },
  {
    n: "9",
    heading: "Make WhatsApp Enquiries Easier for Potential Guests",
    image: "09-whatsapp-enquiry.jpg",
    alt: "WhatsApp enquiry button on a hotel website",
    paragraphs: [
      "Many Indian travellers prefer to message before they book. They want to check dates, ask about food or confirm whether pets are allowed. WhatsApp makes that easy.",
    ],
    bullets: [
      "Add a WhatsApp button on your website, Google Business Profile and social pages.",
      "Use a business account with quick replies for common questions.",
      "Reply fast, since slow replies send guests to the next option.",
      "Share room details, photos and a clear payment or booking link inside the chat.",
    ],
    closing:
      "The easier it is to ask a question, the more likely a guest becomes a booking.",
  },
  {
    n: "10",
    heading: "Why a Complete Digital Marketing Strategy Matters",
    image: "10-complete-strategy.jpg",
    alt: "Digital marketing strategy for hotels combining SEO, ads and social media",
    paragraphs: [
      "Each channel above works on its own. Together they work much better. Social media creates interest, SEO helps people find you, ads reach them at the right time, reviews build trust, and a good website and WhatsApp convert them into guests.",
      "A hospitality digital marketing agency brings these parts together under one plan, with one message and one way of measuring results. For hotels and resorts, that means less guesswork, better use of budget and steady growth in direct bookings.",
      "At Brand and Beeyond, a Nashik-based digital marketing agency, we help hotels and resorts with website development, SEO, social media, Google and Meta Ads, branding and lead generation.",
    ],
  },
];

const faqs = [
  {
    q: "How can a hotel get more direct bookings?",
    a: "Build a fast, mobile-friendly website with a clear booking or enquiry option, rank on Google through SEO and a complete Google Business Profile, run targeted ads, and give guests a reason to book direct through offers and easy WhatsApp contact.",
  },
  {
    q: "Should hotels stop using travel platforms?",
    a: "Not necessarily. Platforms bring visibility, especially for new properties. The goal is to reduce dependence by growing your own channels so more bookings come directly to you.",
  },
  {
    q: "How long does hotel SEO take to work?",
    a: "SEO is a long-term channel and results usually build over months, not days. Ads can bring faster enquiries while SEO grows.",
  },
  {
    q: "Is social media useful for resort bookings?",
    a: "Yes, when it includes clear calls to action and fast replies. Reels, guest stories and seasonal offers help people move from inspiration to enquiry.",
  },
  {
    q: "Do you offer digital marketing services for hotels and resorts?",
    a: "Yes. Brand and Beeyond provides website development, SEO, social media marketing, Google and Meta Ads and branding for hotels and resorts.",
  },
];

const pageUrl = `${SITE}/${SLUG}`;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: TITLE,
  description: meta.description,
  image: `${SITE}${IMG}/01-dependence-on-ota.jpg`,
  datePublished: "2026-12-05",
  dateModified: "2026-12-05",
  mainEntityOfPage: pageUrl,
  inLanguage: "en-IN",
  author: { "@type": "Organization", name: "Brand and Beeyond" },
  publisher: { "@type": "Organization", name: "Brand and Beeyond" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HowHotelsAndResortsCanGetMoreDirectBookings() {
  return (
    <>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <meta name="keywords" content={meta.keywords} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${SITE}${IMG}/01-dependence-on-ota.jpg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <HexCanvas title={TITLE} />

      <main style={{ background: C.bg, color: C.body }} className="px-4 py-12 md:py-16">
        <article className="mx-auto max-w-4xl">
          <div className="mb-8 flex flex-wrap items-center gap-4 text-sm">
            <Link to="/blogs" style={{ color: C.accent }} className="underline">
              Back to Blogs
            </Link>
            <span style={{ color: "#a1a1aa" }}>5 December 2026 · By Brand and Beeyond</span>
          </div>

          <div className="space-y-4">
            {intro.map((p) => (
              <p key={p} style={{ color: C.body }} className="text-base leading-8 md:text-lg">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-12 space-y-14">
            {sections.map((s) => (
              <section key={s.n} className="space-y-5">
                <img
                  src={`${IMG}/${s.image}`}
                  alt={s.alt}
                  loading="lazy"
                  className="w-full rounded-xl object-cover"
                  style={{ border: `1px solid ${C.line}` }}
                />
                <h2 style={{ color: C.head }} className="text-2xl font-bold leading-snug md:text-3xl">
                  <span style={{ color: C.accent }}>{s.n}.</span> {s.heading}
                </h2>
                {s.paragraphs.map((p) => (
                  <p key={p} style={{ color: C.body }} className="text-base leading-8">
                    {p}
                  </p>
                ))}
                {s.bullets && (
                  <ul className="space-y-2 pl-5" style={{ listStyle: "disc", color: C.accent }}>
                    {s.bullets.map((b) => (
                      <li key={b} style={{ color: C.body }} className="text-base leading-7">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {s.closing && (
                  <p style={{ color: C.body }} className="text-base leading-8">
                    {s.closing}
                  </p>
                )}
              </section>
            ))}
          </div>

          <section className="mt-16">
            <h2 style={{ color: C.head }} className="text-2xl font-bold md:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-6 space-y-4">
              {faqs.map((f) => (
                <div
                  key={f.q}
                  className="rounded-xl p-5"
                  style={{ background: C.card, border: `1px solid ${C.line}` }}
                >
                  <h3 style={{ color: C.head }} className="text-lg font-semibold">
                    {f.q}
                  </h3>
                  <p style={{ color: C.body }} className="mt-2 leading-7">
                    {f.a}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div
            className="mt-14 rounded-2xl p-8 text-center"
            style={{ background: C.card, border: `1px solid ${C.accent}` }}
          >
            <h2 style={{ color: C.head }} className="text-2xl font-bold">
              Want More Direct Bookings for Your Hotel or Resort?
            </h2>
            <p style={{ color: C.body }} className="mx-auto mt-3 max-w-xl leading-7">
              Brand and Beeyond helps hotels and resorts grow with websites, SEO, social media, Google and Meta Ads
              and branding. Let's build a plan to bring more guests straight to you.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-block rounded-full px-7 py-3 text-sm font-semibold"
              style={{ background: C.accent, color: "#111111" }}
            >
              Talk to Our Team
            </Link>
          </div>
        </article>
      </main>
    </>
  );
}