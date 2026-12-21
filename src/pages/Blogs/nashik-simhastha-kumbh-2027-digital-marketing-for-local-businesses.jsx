import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import HexCanvas from "../../components/hexcanvas/HexCanvas";

const SITE = "https://brandandbeeyond.com";
const SLUG = "nashik-simhastha-kumbh-2027-digital-marketing-for-local-businesses";
const TITLE = "Nashik Simhastha Kumbh 2027: How Local Businesses Can Get Their Digital Marketing Ready";

const meta = {
  title: "Nashik Kumbh Mela 2027: Marketing for Local Businesses | BnB",
  description:
    "The Simhastha Kumbh is a once-in-12-years moment for Nashik. Learn how hotels, restaurants, shops and services can get found, booked and trusted online.",
  keywords:
    "Nashik Kumbh Mela 2027, Simhastha Kumbh Nashik, marketing for Kumbh Mela, digital marketing for hotels in Nashik, restaurant marketing in Nashik, local SEO Nashik, Google business profile optimization, Nashik business marketing, digital marketing agency in Nashik, website design company in Nashik, performance marketing, Brand and Beeyond",
};

const css = `
.wc{background:#141414;color:#d4d4d8;padding:28px 16px 72px;overflow-x:hidden;font-family:inherit}
.wc *{box-sizing:border-box}
.wc .wc-wrap{max-width:860px;margin:0 auto}
.wc .wc-meta{display:flex;flex-wrap:wrap;gap:8px 16px;font-size:14px;color:#a1a1aa;margin-bottom:22px}
.wc .wc-meta a{color:#f5a623;text-decoration:underline}
.wc .wc-lead p{font-size:17px;line-height:1.8;margin:0 0 16px;color:#d4d4d8;overflow-wrap:anywhere}
.wc .wc-lead p:first-child{font-size:19px;color:#fff;font-weight:500}
.wc .wc-quick{margin:28px 0 0;padding:20px 18px;border-radius:18px;background:linear-gradient(135deg,#2b2210,#1c1c1c);border:1px solid #f5a623}
.wc .wc-quick b{display:inline-block;background:#f5a623;color:#111;font-size:12px;letter-spacing:.12em;text-transform:uppercase;padding:5px 10px;border-radius:999px;margin-bottom:12px}
.wc .wc-quick p{margin:0;font-size:16.5px;line-height:1.75;color:#f4f4f5;overflow-wrap:anywhere}
.wc .wc-toc{background:#1c1c1c;border:1px solid #333;border-radius:16px;padding:18px;margin:24px 0 0}
.wc .wc-toc h2{font-size:18px;color:#fff;margin:0 0 12px;font-weight:700}
.wc .wc-toc ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr;gap:8px}
.wc .wc-toc a{display:flex;gap:12px;align-items:center;padding:10px 12px;border-radius:10px;background:#252525;color:#e4e4e7;text-decoration:none;font-size:15px;line-height:1.35}
.wc .wc-toc a span{flex:none;width:28px;height:28px;border-radius:8px;background:#f5a623;color:#111;font-weight:800;display:grid;place-items:center;font-size:13px}
.wc .wc-sec{margin-top:52px;scroll-margin-top:90px}
.wc .wc-img{width:100%;height:auto;aspect-ratio:1200/630;object-fit:cover;border-radius:14px;border:1px solid #333;display:block}
.wc .wc-h{display:flex;gap:12px;align-items:flex-start;margin:20px 0 14px}
.wc .wc-num{flex:none;width:40px;height:40px;border-radius:12px;background:#f5a623;color:#111;font-weight:800;display:grid;place-items:center;font-size:16px}
.wc .wc-h h2{margin:0;color:#fff;font-size:22px;line-height:1.3;font-weight:700;overflow-wrap:anywhere}
.wc .wc-p{font-size:16px;line-height:1.85;margin:0 0 14px;color:#d4d4d8;overflow-wrap:anywhere}
.wc .wc-list{list-style:none;margin:16px 0;padding:0;display:grid;gap:10px}
.wc .wc-list li{position:relative;background:#1c1c1c;border:1px solid #2e2e2e;border-radius:12px;padding:12px 14px 12px 46px;font-size:15.5px;line-height:1.6;color:#e4e4e7;overflow-wrap:anywhere}
.wc .wc-list li::before{content:"\\2713";position:absolute;left:14px;top:12px;width:22px;height:22px;border-radius:50%;background:rgba(245,166,35,.18);color:#f5a623;font-size:13px;font-weight:800;display:grid;place-items:center}
.wc .wc-cards{display:grid;grid-template-columns:1fr;gap:12px;margin:18px 0}
.wc .wc-card{background:#1c1c1c;border:1px solid #333;border-radius:16px;padding:18px}
.wc .wc-card small{display:inline-block;color:#2dd4bf;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;margin-bottom:8px}
.wc .wc-card h3{margin:0 0 8px;color:#fff;font-size:18px;line-height:1.3;font-weight:700}
.wc .wc-card p{margin:0;font-size:15px;line-height:1.7;color:#d4d4d8;overflow-wrap:anywhere}
.wc .wc-card em{display:block;margin-top:10px;font-style:normal;font-size:14px;color:#f5a623}
.wc .wc-cmp{display:grid;grid-template-columns:1fr;gap:12px;margin:18px 0}
.wc .wc-cmp>div{background:#1c1c1c;border:1px solid #333;border-radius:16px;padding:18px}
.wc .wc-cmp>div:last-child{border-color:#f5a623}
.wc .wc-cmp h3{margin:0 0 10px;color:#fff;font-size:18px;font-weight:700}
.wc .wc-cmp ul{margin:0;padding:0;list-style:none;display:grid;gap:8px}
.wc .wc-cmp li{font-size:15px;line-height:1.6;color:#e4e4e7;padding-left:20px;position:relative}
.wc .wc-cmp li::before{content:"";position:absolute;left:0;top:9px;width:8px;height:8px;border-radius:50%;background:#2dd4bf}
.wc .wc-callout{border-left:4px solid #f5a623;background:#1c1c1c;border-radius:0 12px 12px 0;padding:14px 16px;margin:16px 0 0;font-size:16px;line-height:1.75;color:#f4f4f5;overflow-wrap:anywhere}
.wc .wc-band{margin:52px 0 0;padding:24px 18px;border-radius:18px;background:#f5a623;color:#111;text-align:center}
.wc .wc-band h2{margin:0;font-size:21px;line-height:1.3;font-weight:800;color:#111}
.wc .wc-band p{margin:10px auto 0;max-width:520px;font-size:15.5px;line-height:1.65;color:#222}
.wc .wc-band a{display:block;width:100%;max-width:320px;margin:18px auto 0;padding:14px 22px;border-radius:999px;background:#111;color:#fff;font-weight:700;font-size:15px;text-decoration:none;text-align:center}
.wc .wc-faq{margin-top:56px;scroll-margin-top:90px}
.wc .wc-faq h2{color:#fff;font-size:24px;margin:0 0 16px;font-weight:700}
.wc .wc-faq details{background:#1c1c1c;border:1px solid #333;border-radius:12px;margin-bottom:10px;overflow:hidden}
.wc .wc-faq summary{cursor:pointer;padding:16px 18px;color:#fff;font-weight:600;font-size:16px;line-height:1.4;list-style:none;display:flex;justify-content:space-between;gap:12px;align-items:center}
.wc .wc-faq summary::-webkit-details-marker{display:none}
.wc .wc-faq summary::after{content:"+";color:#f5a623;font-size:24px;line-height:1;flex:none}
.wc .wc-faq details[open] summary::after{content:"\\2212"}
.wc .wc-faq details p{margin:0;padding:0 18px 18px;font-size:15.5px;line-height:1.75;color:#d4d4d8}
.wc .wc-related{margin-top:48px}
.wc .wc-related h2{color:#fff;font-size:20px;margin:0 0 12px;font-weight:700}
.wc .wc-related a{display:block;padding:14px 16px;margin-bottom:8px;border-radius:12px;background:#1c1c1c;border:1px solid #333;color:#f5a623;text-decoration:none;font-size:15px;line-height:1.4}
.wc .wc-cta{margin-top:48px;text-align:center;padding:28px 20px;border-radius:18px;background:linear-gradient(135deg,#1f1f1f,#2b2210);border:1px solid #f5a623}
.wc .wc-cta h2{color:#fff;font-size:22px;line-height:1.3;margin:0;font-weight:700}
.wc .wc-cta p{max-width:540px;margin:12px auto 0;line-height:1.7;font-size:15.5px;color:#d4d4d8}
.wc .wc-btn{display:block;width:100%;max-width:320px;margin:22px auto 0;padding:14px 24px;border-radius:999px;background:#f5a623;color:#111;font-weight:700;font-size:15px;text-decoration:none;text-align:center}
@media(min-width:640px){
  .wc .wc-toc ol{grid-template-columns:1fr 1fr}
  .wc .wc-cards{grid-template-columns:1fr 1fr}
  .wc .wc-cmp{grid-template-columns:1fr 1fr}
  .wc .wc-cta{padding:40px 32px}
}
@media(min-width:768px){
  .wc{padding:56px 24px 104px}
  .wc .wc-lead p{font-size:18px}
  .wc .wc-lead p:first-child{font-size:21px}
  .wc .wc-quick{padding:26px 28px}
  .wc .wc-quick p{font-size:18px}
  .wc .wc-toc{padding:24px}
  .wc .wc-sec{margin-top:68px}
  .wc .wc-h{gap:16px;margin:26px 0 16px}
  .wc .wc-num{width:48px;height:48px;font-size:18px}
  .wc .wc-h h2{font-size:30px}
  .wc .wc-p{font-size:17px}
  .wc .wc-list li{font-size:16.5px;padding:14px 16px 14px 52px}
  .wc .wc-list li::before{left:16px;top:14px}
  .wc .wc-callout{font-size:17px;padding:18px 22px}
  .wc .wc-band{padding:36px 32px}
  .wc .wc-band h2{font-size:28px}
  .wc .wc-band a,.wc .wc-btn{display:inline-block;width:auto;max-width:none}
  .wc .wc-faq h2,.wc .wc-cta h2{font-size:30px}
}
`;

const intro = [
  "Once every twelve years, the world looks at Nashik. The Nashik-Trimbakeshwar Simhastha Kumbh Mela began on 31 October 2026 and continues until 24 July 2028, and the crowds are expected to peak around the main Amrit Snan days in August and September 2027.",
  "For people of faith, it is a deeply sacred occasion. For the many local businesses that serve visitors, from hotels and restaurants to taxi operators, shops, medical services and event teams, it is also a rare chance to be found by people who are planning their journey months ahead.",
  "This guide explains how Nashik businesses can use digital marketing to prepare, in a respectful and practical way: being found on Google, keeping information accurate, making booking easy on mobile and planning offers before the rush begins."
];

const quick =
  "Visitors plan Kumbh trips early and search on their phones. Get your Google Business Profile complete and accurate, make sure your website works fast on mobile with easy booking, enquiry and WhatsApp options, offer information in English, Hindi, Marathi and other languages your visitors use, and plan offers and content well before the main Amrit Snan days. Always check official announcements for dates and local rules.";

const sections = [
  {
    "n": "1",
    "short": "The opportunity",
    "heading": "Why the Kumbh Mela Matters for Nashik Businesses",
    "image": "/images/blogs/kumbh-01-timeline.svg",
    "alt": "Animated timeline of the Simhastha Kumbh from October 2026 to July 2028",
    "paragraphs": [
      "The Simhastha Kumbh is held once in twelve years at Nashik and Trimbakeshwar on the Godavari. It began on 31 October 2026 and runs until 24 July 2028. Three Amrit Snan days are scheduled in 2027: 2 August, 31 August and 11 September, with the third at Trimbakeshwar on 12 September. News reports expect around 12 crore pilgrims over the full festival.",
      "Dates and arrangements can change, so always rely on official announcements. But one thing is already clear: visitors will search, compare and book long before they arrive, and many of those searches are happening now."
    ],
    "closing": "Businesses that are found early, look trustworthy and are easy to contact are the ones that receive bookings and enquiries."
  },
  {
    "n": "2",
    "short": "Be found",
    "heading": "Be the Answer When Visitors Search",
    "image": "/images/blogs/kumbh-02-be-found.svg",
    "alt": "Animated Google search results where a local business rises to the top",
    "paragraphs": [
      "Visitors who do not know Nashik well rely on Google and Google Maps. They search for things such as hotels near the ghats, vegetarian restaurants, taxis to Trimbakeshwar or medical help nearby. Local SEO decides who appears."
    ],
    "bullets": [
      "Create or claim your Google Business Profile and complete every section.",
      "Use clear service and location words on your website, such as stay in Nashik or taxi service in Nashik and Trimbakeshwar.",
      "Create separate pages for each main service instead of one crowded page.",
      "Add your exact location and landmarks so visitors can find you easily.",
      "Collect genuine reviews from guests and customers, since new visitors trust them."
    ],
    "closing": "Local SEO takes time to build, which is another reason to start well before the peak days."
  },
  {
    "n": "3",
    "short": "Profile ready",
    "heading": "Get Your Google Business Profile Ready",
    "image": "/images/blogs/kumbh-03-profile-ready.svg",
    "alt": "Animated checklist of a complete Google Business Profile",
    "paragraphs": [
      "For many visitors, your Google Business Profile is the first and only page they see. It should be complete, accurate and current:"
    ],
    "bullets": [
      "Business name, address, phone number and WhatsApp number that match your website.",
      "Opening hours, including any special timings for busy days or festivals.",
      "Real, recent photos of your rooms, food, vehicles, products or team.",
      "A clear list of services, prices or price ranges where possible.",
      "Quick replies to reviews and questions, in a polite and helpful tone."
    ],
    "closing": "Wrong hours or an old phone number cost you customers on exactly the days you can least afford it.",
    "cta": true
  },
  {
    "n": "4",
    "short": "Mobile booking",
    "heading": "Make Booking and Enquiries Easy on Mobile",
    "image": "/images/blogs/kumbh-04-mobile-booking.svg",
    "alt": "Animated mobile website with booking and WhatsApp buttons",
    "paragraphs": [
      "Most Kumbh visitors will use a phone, often on a busy mobile network, while planning travel or standing in a crowd. A slow or confusing website will lose them in seconds."
    ],
    "bullets": [
      "Make sure your website loads fast and looks good on small screens.",
      "Add clear Book Now, Call and WhatsApp buttons on every page.",
      "Show prices, dates and policies in simple language.",
      "Use a short enquiry form with only the details you really need.",
      "Reply quickly to messages, because visitors often ask several businesses at once."
    ],
    "closing": "If a visitor can ask a question and get an answer within minutes, you are already ahead of most competitors."
  },
  {
    "n": "5",
    "short": "Languages",
    "heading": "Welcome Visitors in Their Own Language",
    "image": "/images/blogs/kumbh-05-languages.svg",
    "alt": "Animated language cards showing English, Hindi, Marathi and Gujarati",
    "paragraphs": [
      "Visitors will come from many states. A little effort in language and clarity makes them feel welcome and builds trust."
    ],
    "bullets": [
      "Offer key information in English, Hindi and Marathi, and in other languages if your visitors commonly use them.",
      "Use simple words and short sentences, and avoid confusing slang.",
      "Show clear maps, directions and landmarks for finding you.",
      "Mention practical details such as parking, timings and distance from key places.",
      "Keep your tone respectful, since many visitors are travelling for a deeply spiritual purpose."
    ],
    "closing": "Clear, kind and simple communication matters more than clever marketing."
  },
  {
    "n": "6",
    "short": "Plan offers",
    "heading": "Plan Offers and Content Early",
    "image": "/images/blogs/kumbh-06-offers-plan.svg",
    "alt": "Animated plan of early booking, family package and group offers",
    "paragraphs": [
      "Visitors who plan early often look for good value. A few well-planned offers, announced in advance, can fill your calendar before the main days arrive."
    ],
    "bullets": [
      "Early booking offers for stays, tours or services.",
      "Family or group packages that combine rooms, meals or transport.",
      "Clear communication about what is included, so there are no surprises.",
      "Helpful content such as travel tips, timings and local guidance for visitors.",
      "Partnerships with nearby businesses, such as restaurants, taxis or tour guides."
    ],
    "paragraphs2": [
      "Keep your messaging respectful. Avoid using sacred symbols or rituals casually in advertising, and never make claims you cannot keep."
    ],
    "cta": true
  },
  {
    "n": "7",
    "short": "Action plan",
    "heading": "Your Action Plan: Now, Before the Peak and During the Mela",
    "image": "/images/blogs/kumbh-07-action-plan.svg",
    "alt": "Animated three phase action plan for local businesses",
    "paragraphs": [
      "You do not have to do everything at once. A simple plan in three phases keeps you organised:"
    ],
    "cards": [
      {
        "tag": "Now",
        "t": "Fix your foundations",
        "d": "Complete your Google Business Profile, improve your website for mobile and booking, and start collecting reviews.",
        "best": "Foundations take time to work."
      },
      {
        "tag": "Before the main days",
        "t": "Launch offers and ads",
        "d": "Announce early booking offers, run focused local ads and share useful content on social media.",
        "best": "Reach visitors while they plan."
      },
      {
        "tag": "During the Mela",
        "t": "Reply fast and stay updated",
        "d": "Keep hours, prices and availability current, answer messages quickly and keep collecting feedback.",
        "best": "Reliability builds your reputation."
      }
    ],
    "paragraphs2": [
      "Brand and Beeyond is a digital marketing agency in Nashik that helps local businesses with Google Business Profile optimisation, local SEO, website design and development, social media marketing and performance marketing. If you serve visitors during the Kumbh, share your business and goals, and our team can help you plan what to do first."
    ],
    "closing": "Prepare early, stay accurate and serve visitors with care, and this once-in-twelve-years moment can bring lasting benefits to your business.",
    "cta": true
  }
];

const faqs = [
  {
    "q": "When is the Nashik Simhastha Kumbh Mela?",
    "a": "The Nashik-Trimbakeshwar Simhastha Kumbh Mela began on 31 October 2026 and runs until 24 July 2028. The three main Amrit Snan days in 2027 are scheduled for 2 August, 31 August and 11 September, with the third at Trimbakeshwar on 12 September. Always check official announcements for the latest information."
  },
  {
    "q": "Which businesses can benefit from the Kumbh Mela?",
    "a": "Hotels, lodges, restaurants, taxi and travel services, tour guides, shops, medical services, event teams and many other local businesses can benefit when visitors find them easily and trust them."
  },
  {
    "q": "How early should I start my digital marketing for the Kumbh Mela?",
    "a": "As early as possible. Google Business Profile and local SEO improvements build over time, and visitors often plan and book months ahead of the main Amrit Snan days."
  },
  {
    "q": "Should I run ads for the Kumbh Mela?",
    "a": "Ads can help you reach visitors who are planning, but they work best when your profile, website and booking process are already ready. Start with the foundations, then add focused ads before the main days."
  },
  {
    "q": "Which languages should my business use online?",
    "a": "At least English, Hindi and Marathi, and other languages if your visitors commonly use them. Simple, clear wording matters more than perfect translation."
  },
  {
    "q": "Does Brand and Beeyond help Nashik businesses prepare for the Kumbh Mela?",
    "a": "Yes. Brand and Beeyond helps local businesses in Nashik with Google Business Profile optimisation, local SEO, websites, social media and performance marketing so they can be found and trusted by visitors."
  }
];

const pageUrl = `${SITE}/${SLUG}`;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: TITLE,
  description: meta.description,
  image: `${SITE}/images/blogs/kumbh-og.png`,
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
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

const Band = () => (
  <div className="wc-band">
    <h2>Get Your Business Ready for the Kumbh</h2>
    <p>Tell us about your business and we will suggest what to do first and what can wait.</p>
    <Link to="/contact">Get a Free Consultation</Link>
  </div>
);

export default function NashikSimhasthaKumbh2027DigitalMarketingForLocalBusinesses() {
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
        <meta property="og:image" content={`${SITE}/images/blogs/kumbh-og.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <style>{css}</style>

      <HexCanvas title={TITLE} />

      <main className="wc">
        <article className="wc-wrap">
          <div className="wc-meta">
            <Link to="/blogs">Back to Blogs</Link>
            <span>18 December 2026</span>
            <span>By Brand and Beeyond</span>
            <span>9 min read</span>
          </div>

          <div className="wc-lead">
            {intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="wc-quick">
            <b>Quick answer</b>
            <p>{quick}</p>
          </div>

          <nav className="wc-toc" aria-label="In this guide">
            <h2>In this guide</h2>
            <ol>
              {sections.map((s) => (
                <li key={s.n}>
                  <a href={`#w${s.n}`}>
                    <span>{s.n}</span>
                    {s.short}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {sections.map((s) => (
            <React.Fragment key={s.n}>
              <section id={`w${s.n}`} className="wc-sec">
                <img className="wc-img" src={s.image} alt={s.alt} loading="lazy" />
                <div className="wc-h">
                  <div className="wc-num">{s.n}</div>
                  <h2>{s.heading}</h2>
                </div>

                {s.paragraphs.map((p) => (
                  <p key={p} className="wc-p">{p}</p>
                ))}

                {s.cards && (
                  <div className="wc-cards">
                    {s.cards.map((c) => (
                      <div key={c.t} className="wc-card">
                        <small>{c.tag}</small>
                        <h3>{c.t}</h3>
                        <p>{c.d}</p>
                        {c.best && <em>{c.best}</em>}
                      </div>
                    ))}
                  </div>
                )}

                {s.compare && (
                  <div className="wc-cmp">
                    {[s.compare.left, s.compare.right].map((col) => (
                      <div key={col.title}>
                        <h3>{col.title}</h3>
                        <ul>
                          {col.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {s.bullets && (
                  <ul className="wc-list">
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}

                {s.paragraphs2 && s.paragraphs2.map((p) => (
                  <p key={p} className="wc-p">{p}</p>
                ))}

                {s.bullets2 && (
                  <ul className="wc-list">
                    {s.bullets2.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}

                {s.closing && <div className="wc-callout">{s.closing}</div>}
              </section>
              {s.cta && <Band />}
            </React.Fragment>
          ))}

          <section className="wc-faq" id="faq">
            <h2>Frequently Asked Questions</h2>
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>

          <section className="wc-related">
            <h2>Related reading</h2>
            <Link to="/googlemybusiness">Google Business Profile Optimisation in Nashik</Link>
            <Link to="/how-google-reviews-bring-more-customers-for-local-businesses">How Google Reviews Bring You More Customers</Link>
            <Link to="/how-to-get-my-business-on-first-page-of-google-in-nashik">How to Get Your Business on the First Page of Google in Nashik</Link>
            <Link to="/whatsapp-for-business-turn-chats-into-customers">WhatsApp for Business: Turn Everyday Chats into Paying Customers</Link>
          </section>

          <div className="wc-cta">
            <h2>Ready to Welcome the Kumbh Visitors?</h2>
            <p>
              Share your business and the visitors you want to serve. The Brand and Beeyond team will suggest a clear plan for being found, trusted and booked online.
            </p>
            <Link to="/contact" className="wc-btn">Talk to Our Team</Link>
          </div>
        </article>
      </main>
    </>
  );
}
