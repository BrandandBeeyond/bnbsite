import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import HexCanvas from "../../components/hexcanvas/HexCanvas";

const SITE = "https://brandandbeeyond.com";
const SLUG = "why-your-ads-need-a-landing-page";
const TITLE = "Why Your Ads Need a Landing Page (And How to Build One That Converts)";

const meta = {
  title: "Why Your Ads Need a Landing Page | Brand and Beeyond",
  description:
    "Sending ad clicks to your homepage wastes money. Learn what a landing page is, what makes it convert and how to test and improve it.",
  keywords:
    "landing page for ads, landing page design, landing page design in Nashik, Google Ads landing page, Meta ads landing page, performance marketing, conversion focused website, lead generation, get more enquiries website, increase website enquiries, website design company in Nashik, web development services in Nashik, digital marketing agency in Nashik, Brand and Beeyond",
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
  "Imagine paying for a billboard on the busiest road in Nashik and then pointing it to a shop with ten doors, no signboards and no one at the counter. That is what many businesses do with their online ads.",
  "They spend money on Google or Instagram to get a click, and then send that visitor to the home page, where menus, banners and long paragraphs make the visitor wonder what to do next. Most simply leave, and the ad money is gone.",
  "A landing page fixes this. This guide explains what a landing page is, what it should include, why one clear action beats many choices, and how to test and improve it."
];

const quick =
  "A landing page is a page made for one goal, such as getting an enquiry, and for one audience, the people who click a specific ad. It has a clear headline, proof, a short form and one main button, loads fast on mobile and removes distractions. Sending ad clicks to a focused landing page instead of the home page usually gives you more enquiries from the same ad budget.";

const sections = [
  {
    "n": "1",
    "short": "The big idea",
    "heading": "What Is a Landing Page, and Why Not Just Use the Homepage?",
    "image": "/images/blogs/landing-01-ad-to-landing-page.svg",
    "alt": "Animated ad click leading to a focused landing page with a quote button",
    "paragraphs": [
      "A home page has many jobs. It introduces your business, links to every service and tells your story. That is useful for people exploring your website, but it is too crowded for someone who just clicked an ad about one specific thing.",
      "A landing page does one job. If your ad says website design in Nashik, the page the visitor lands on talks only about website design, shows proof and gives one easy way to enquire. The message the visitor clicked on is the message they see."
    ],
    "closing": "Matching the ad and the page makes visitors feel they are in the right place straight away.",
    "paragraphs2": [
      "It also helps your costs. Google considers landing page experience when judging the quality of an ad, so a relevant, fast page can support better results from the same budget."
    ]
  },
  {
    "n": "2",
    "short": "What is inside",
    "heading": "The Parts of a Landing Page That Converts",
    "image": "/images/blogs/landing-02-anatomy.svg",
    "alt": "Animated landing page with callouts for headline, form, proof and button",
    "paragraphs": [
      "Good landing pages differ in design, but most contain the same few building blocks:"
    ],
    "cards": [
      {
        "tag": "Headline",
        "t": "A clear promise",
        "d": "Say what you offer and who it is for in one line, using the words your customer used when searching.",
        "best": "Clarity beats cleverness."
      },
      {
        "tag": "Proof",
        "t": "Reviews and real work",
        "d": "Add testimonials, ratings, photos of your work or client logos so visitors feel safe contacting you.",
        "best": "Proof lowers the risk."
      },
      {
        "tag": "Form",
        "t": "A short enquiry form",
        "d": "Ask only for what you really need, such as name, phone number and a short message.",
        "best": "Fewer fields, more enquiries."
      },
      {
        "tag": "Action",
        "t": "One main button",
        "d": "Use a clear call to action such as Get a Free Quote or Call Now, repeated at sensible points on the page.",
        "best": "Tell visitors exactly what to do."
      }
    ],
    "cta": true
  },
  {
    "n": "3",
    "short": "One goal",
    "heading": "One Page, One Goal, One Action",
    "image": "/images/blogs/landing-03-one-goal.svg",
    "alt": "Animated comparison of a busy homepage with many exits and a landing page with one path",
    "paragraphs": [
      "Every extra link on a page is another place for the visitor to wander off. On a landing page the visitor should have two choices at most: take the action or leave."
    ],
    "compare": {
      "left": {
        "title": "Homepage",
        "points": [
          "Many menus and links",
          "Several messages competing for attention",
          "Built for people exploring",
          "Visitors easily lose the thread"
        ]
      },
      "right": {
        "title": "Landing page",
        "points": [
          "Little or no main menu",
          "One message that matches the ad",
          "Built for one action",
          "Visitors know what to do next"
        ]
      }
    },
    "closing": "Cut anything that does not help the visitor take the next step."
  },
  {
    "n": "4",
    "short": "Build trust",
    "heading": "Show Proof Before You Ask for the Enquiry",
    "image": "/images/blogs/landing-04-build-trust.svg",
    "alt": "Animated star rating, testimonial and trust points on a landing page",
    "paragraphs": [
      "Visitors from an ad do not know you yet. They need quick reasons to trust you before they share their phone number."
    ],
    "bullets": [
      "Real customer reviews and a visible rating.",
      "Photos of your team, location or work instead of generic images.",
      "A short testimonial near the form or button.",
      "Your business name, address and phone number clearly visible.",
      "Simple guarantees or policies that you can honestly keep."
    ],
    "closing": "Trust and clarity matter more than fancy design."
  },
  {
    "n": "5",
    "short": "Short forms",
    "heading": "Keep the Form Short and the Options Open",
    "image": "/images/blogs/landing-05-short-form.svg",
    "alt": "Animated short enquiry form with three fields and a send button",
    "paragraphs": [
      "Long forms feel like work. Ask for the minimum you need to follow up, usually a name and a phone number, and let people add a message if they wish."
    ],
    "bullets": [
      "Use a few fields and clear labels.",
      "Add a click-to-call button and a WhatsApp button for people who prefer to talk.",
      "Show what happens next, for example We will call you within one working day.",
      "Make sure every enquiry reaches you instantly by email, WhatsApp or your CRM."
    ],
    "closing": "The easier it is to enquire, the more enquiries you will get from the same visitors."
  },
  {
    "n": "6",
    "short": "Speed and mobile",
    "heading": "Make It Fast and Mobile First",
    "image": "/images/blogs/landing-06-speed-and-mobile.svg",
    "alt": "Animated phone loading a landing page and a speed meter pointing to fast",
    "paragraphs": [
      "Most ad clicks come from phones, often on average mobile connections. A slow page loses visitors before they read a word."
    ],
    "bullets": [
      "Compress images and avoid heavy videos or pop-ups.",
      "Use large, readable text and buttons that are easy to tap.",
      "Keep the main button and the call option visible without long scrolling.",
      "Test the page on a real phone, not only on a computer."
    ],
    "closing": "A landing page that loads quickly and works well on mobile protects your ad budget.",
    "cta": true
  },
  {
    "n": "7",
    "short": "Test and improve",
    "heading": "Test, Track and Improve",
    "image": "/images/blogs/landing-07-test-and-improve.svg",
    "alt": "Animated A and B version comparison with the better version highlighted",
    "paragraphs": [
      "Your first landing page is a good start, not the final version. Improve it using real numbers:"
    ],
    "bullets": [
      "Track calls, WhatsApp clicks and form submissions as conversions.",
      "Compare the number of visitors with the number of enquiries to find your conversion rate.",
      "Change one thing at a time, such as the headline, the button text or the form length, and compare the results.",
      "Keep the version that brings more enquiries and test the next idea.",
      "Create separate landing pages for different services or audiences."
    ],
    "paragraphs2": [
      "Brand and Beeyond is a digital marketing agency in Nashik that designs conversion-focused websites and landing pages and runs performance marketing campaigns on Google and Meta. If you are running ads or planning to, share your goal and our team can suggest how to turn those clicks into enquiries."
    ],
    "closing": "Every ad click costs money, so a page that welcomes it properly is one of the best investments in your marketing."
  }
];

const faqs = [
  {
    "q": "What is a landing page?",
    "a": "A landing page is a focused web page made for one goal, such as getting an enquiry, and for visitors who arrive from a specific ad, email or link. It has one clear message and one main action."
  },
  {
    "q": "Can I use my homepage for ads instead of a landing page?",
    "a": "You can, but a home page is crowded and covers many topics. A dedicated landing page that matches the ad usually converts better because visitors see exactly what they clicked for."
  },
  {
    "q": "How long should a landing page be?",
    "a": "As long as it needs to be to answer the visitor's main questions and build trust, and no longer. Many good landing pages are short, with a clear headline, proof, a few benefits, a form and a button."
  },
  {
    "q": "How many fields should a lead form have?",
    "a": "Keep it as short as you can. A name and phone number are often enough to start a conversation. You can ask for more details once you speak to the customer."
  },
  {
    "q": "Do landing pages help SEO?",
    "a": "Landing pages are mainly built for ads and conversions. Some can also rank on Google if they are well written, but your main SEO pages and blogs usually do that job."
  },
  {
    "q": "Does Brand and Beeyond design landing pages in Nashik?",
    "a": "Yes. Brand and Beeyond offers website design and development, landing pages and performance marketing in Nashik, built to turn visitors into enquiries."
  }
];

const pageUrl = `${SITE}/${SLUG}`;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: TITLE,
  description: meta.description,
  image: `${SITE}/images/blogs/landing-og.png`,
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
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
    <h2>Turn Your Ad Clicks Into Enquiries</h2>
    <p>Tell us about your ads and goals and we will suggest a landing page plan that fits.</p>
    <Link to="/contact">Get a Free Consultation</Link>
  </div>
);

export default function WhyYourAdsNeedALandingPage() {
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
        <meta property="og:image" content={`${SITE}/images/blogs/landing-og.png`} />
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
            <span>16 December 2026</span>
            <span>By Brand and Beeyond</span>
            <span>8 min read</span>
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
            <Link to="/turning-website-visitors-into-real-customers">Beeyond the Click: Turning Website Visitors into Real Customers</Link>
            <Link to="/google-ads-vs-seo-which-is-better-for-leads-in-nashik">Google Ads vs SEO: Which Is Better for Getting Leads in Nashik?</Link>
            <Link to="/how-to-plan-a-digital-marketing-budget-for-a-small-business">How to Plan a Digital Marketing Budget for a Small Business</Link>
          </section>

          <div className="wc-cta">
            <h2>Ready to Get More From Your Ads?</h2>
            <p>
              Share your business, your ads and what you want visitors to do. The Brand and Beeyond team will suggest a clear landing page and campaign plan.
            </p>
            <Link to="/contact" className="wc-btn">Talk to Our Team</Link>
          </div>
        </article>
      </main>
    </>
  );
}
