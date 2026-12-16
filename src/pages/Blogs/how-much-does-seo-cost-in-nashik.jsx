import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import HexCanvas from "../../components/hexcanvas/HexCanvas";

const SITE = "https://brandandbeeyond.com";
const SLUG = "how-much-does-seo-cost-in-nashik";
const TITLE = "How Much Does SEO Cost in Nashik? What Affects the Price and What You Should Get";

const meta = {
  title: "How Much Does SEO Cost in Nashik? Pricing Guide | BnB",
  description:
    "SEO pricing in Nashik depends on competition, scope and goals. Learn pricing models, what is included, red flags and how to compare SEO quotes.",
  keywords:
    "how much does SEO cost in Nashik, SEO cost in Nashik, SEO pricing in Nashik, SEO services in Nashik, SEO company in Nashik, best SEO company in Nashik, SEO agency in Nashik, local SEO Nashik, Google business profile optimization, SEO friendly website, digital marketing agency in Nashik, digital marketing services in Nashik, lead generation, Brand and Beeyond",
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
  "One of the first questions business owners ask when they decide to grow on Google is simple: how much does SEO cost in Nashik? The honest answer is that it depends, and that answer can feel frustrating when you only want a number.",
  "To make it harder, the quotes you collect can look completely different. One agency sends a short line with a monthly amount, another sends a long proposal, and a third promises results that sound too good to be true. Without knowing what sits inside each quote, it is almost impossible to compare them fairly.",
  "This guide explains what decides SEO pricing, the common pricing models, what a good SEO package should include, the red flags to watch for and how to compare quotes like a pro."
];

const quick =
  "SEO pricing in Nashik depends on your competition, the number of pages and services, the current state of your website, the content needed and your goals. It is usually charged as a monthly plan or a one-time project. Compare the written scope, reporting and support, not only the price, and be careful of guaranteed rankings and unclear quotes.";

const sections = [
  {
    "n": "1",
    "short": "What decides the price",
    "heading": "What Decides the Price of SEO?",
    "image": "/images/blogs/seo-cost-01-what-decides-price.svg",
    "alt": "Animated sliders showing competition, pages and content deciding SEO price",
    "paragraphs": [
      "There is no standard price list for SEO because every business starts from a different place. These are the main factors that change the amount of work, and therefore the price:"
    ],
    "bullets": [
      "Competition: ranking for a crowded service in Nashik takes more effort than a niche one.",
      "Size of your website: more pages and services mean more to optimise.",
      "Current website health: slow pages, poor mobile design or technical errors need fixing first.",
      "Content needed: new service pages and blogs take writing and planning time.",
      "Number of locations and services you want to rank for.",
      "Your goal: a few more enquiries a month is different from leading your category."
    ],
    "closing": "A trustworthy quote starts with an audit of your website and market, not with a number picked out of the air."
  },
  {
    "n": "2",
    "short": "Pricing models",
    "heading": "Monthly Plan or One-Time Project?",
    "image": "/images/blogs/seo-cost-02-pricing-models.svg",
    "alt": "Animated comparison of a monthly SEO plan and a one-time SEO project",
    "paragraphs": [
      "Most SEO work in Nashik is sold in one of two ways. Each suits a different need."
    ],
    "compare": {
      "left": {
        "title": "Monthly plan",
        "points": [
          "Ongoing work every month",
          "Regular content, fixes and reporting",
          "Best for steady growth and competitive markets",
          "Flexible scope that adjusts as you learn"
        ]
      },
      "right": {
        "title": "One-time project",
        "points": [
          "A defined set of tasks with a clear end",
          "Useful for audits, website SEO setup or a fresh start",
          "Needs your team to maintain results afterwards",
          "Fixed scope and deliverables"
        ]
      }
    },
    "closing": "Because rankings and competitors keep changing, many businesses start with a project to set the foundation and then continue with a monthly plan."
  },
  {
    "n": "3",
    "short": "What is included",
    "heading": "What a Good SEO Package Should Include",
    "image": "/images/blogs/seo-cost-03-whats-included.svg",
    "alt": "Animated checklist of what a good SEO package includes",
    "paragraphs": [
      "Two quotes with the same price can include very different work. Ask to see the scope in writing and look for these basics:"
    ],
    "cards": [
      {
        "tag": "Start",
        "t": "Audit and strategy",
        "d": "A review of your website, competitors and keywords, followed by a clear plan of what will be done and why.",
        "best": "The plan should match your goal."
      },
      {
        "tag": "Website",
        "t": "On-page and technical SEO",
        "d": "Page titles, headings, speed, mobile friendliness, structure and an SEO-friendly website that search engines can read.",
        "best": "The foundation of every ranking."
      },
      {
        "tag": "Content",
        "t": "Service pages and blogs",
        "d": "New or improved pages that answer what your customers actually search for in Nashik.",
        "best": "Content gives Google more to show."
      },
      {
        "tag": "Local",
        "t": "Local SEO and Google Business Profile",
        "d": "Profile optimisation, reviews, local citations and maps visibility for customers near you.",
        "best": "Often the fastest win for local businesses."
      }
    ],
    "closing": "Reporting matters too. You should receive regular updates showing rankings, traffic and enquiries, explained in plain language.",
    "cta": true
  },
  {
    "n": "4",
    "short": "Local vs wider",
    "heading": "Local SEO or Wider SEO?",
    "image": "/images/blogs/seo-cost-04-local-vs-wider.svg",
    "alt": "Animated map pin for local SEO and globe for wider SEO",
    "paragraphs": [
      "The area you want to reach also affects the scope and price. Decide who your customers are before you decide how much to spend."
    ],
    "compare": {
      "left": {
        "title": "Local SEO",
        "points": [
          "Targets customers in and around Nashik",
          "Focuses on Google Maps, reviews and Google Business Profile",
          "Great for shops, clinics, restaurants and service providers",
          "Usually quicker to show early results"
        ]
      },
      "right": {
        "title": "Wider SEO",
        "points": [
          "Targets many cities or broader topics",
          "Needs more pages, content and links",
          "Suits online businesses, B2B and brands growing beyond one city",
          "Takes more time and effort"
        ]
      }
    },
    "closing": "Many Nashik businesses begin with local SEO and expand to wider SEO once they are getting steady enquiries."
  },
  {
    "n": "5",
    "short": "Timeline",
    "heading": "Why Results Build Step by Step",
    "image": "/images/blogs/seo-cost-05-results-timeline.svg",
    "alt": "Animated chart showing SEO results building from setup to growth",
    "paragraphs": [
      "SEO is an investment, not a switch you flip. Understanding the timeline helps you judge whether the price is fair."
    ],
    "bullets": [
      "Setup: audit, fixes, keyword plan and first pages. Results are rarely visible yet.",
      "Early gains: rankings and visits begin to improve for easier searches.",
      "Growth: with steady content and good reviews, more competitive searches start to bring enquiries.",
      "Timelines vary with competition, website quality and the work done, and many businesses see movement over a few months."
    ],
    "closing": "Paid ads stop bringing visitors the day you stop paying. SEO keeps working and often lowers your cost per lead over time."
  },
  {
    "n": "6",
    "short": "Red flags",
    "heading": "Red Flags to Watch For",
    "image": "/images/blogs/seo-cost-06-red-flags.svg",
    "alt": "Animated warning sign with common SEO red flags",
    "paragraphs": [
      "Some offers sound attractive but cost you more in the end. Be careful if you see any of these:"
    ],
    "bullets": [
      "A guaranteed No. 1 ranking or a guaranteed result in a few days. No one outside Google can promise that.",
      "No written scope, so you do not know what you are paying for.",
      "Hidden fees for basics such as reports, content or changes.",
      "No access to your own website, analytics or Google Business Profile.",
      "Bulk links, copied content or tricks that risk your website being penalised.",
      "Vague answers when you ask how the work will be done."
    ],
    "closing": "A price far below every other quote usually means shortcuts, and fixing a damaged website costs more than doing it right the first time."
  },
  {
    "n": "7",
    "short": "Compare quotes",
    "heading": "How to Compare SEO Quotes in Nashik",
    "image": "/images/blogs/seo-cost-07-compare-quotes.svg",
    "alt": "Animated magnifying glass comparing three SEO quotes",
    "paragraphs": [
      "Put the quotes side by side and check these points before you look at the price:"
    ],
    "bullets": [
      "What exactly is included each month, and how many pages or blogs?",
      "Which keywords and locations will the work target?",
      "How often will you get reports, and what will they show?",
      "Who will do the work, and who will you speak to?",
      "What happens if you want to pause or stop?",
      "Do they ask about your customers and goals before quoting?"
    ],
    "paragraphs2": [
      "Brand and Beeyond is an SEO company in Nashik that offers SEO services, local SEO, SEO-friendly website design and Google Business Profile optimisation as part of its digital marketing services. Share your website and your goals, and our team can suggest a clear plan and explain what is included."
    ],
    "closing": "The best quote is the one that is clear about the work, honest about the timeline and matched to your goals.",
    "cta": true
  }
];

const faqs = [
  {
    "q": "How much does SEO cost in Nashik?",
    "a": "There is no fixed price. It depends on your competition, the size and health of your website, the content needed, your locations and your goals. A good agency will review your website and then give a written quote."
  },
  {
    "q": "Is SEO a monthly cost or a one-time cost?",
    "a": "Both models exist. A one-time project suits audits and website SEO setup, while a monthly plan suits ongoing growth. Because competitors and rankings keep changing, many businesses continue monthly work after the foundation is set."
  },
  {
    "q": "How long does SEO take to show results?",
    "a": "It depends on competition, your website and the work done, but many businesses see movement over a few months. Local SEO can sometimes show earlier gains than wider SEO."
  },
  {
    "q": "Can an SEO company guarantee first page rankings?",
    "a": "No. Rankings are decided by Google, so no one can honestly guarantee a position. Be careful of agencies that promise a No. 1 rank or fixed results in days."
  },
  {
    "q": "Is cheap SEO a good idea?",
    "a": "Very low prices often mean limited work or risky shortcuts. Compare the scope, reporting and support in each quote instead of choosing only on price."
  },
  {
    "q": "Does Brand and Beeyond offer SEO services in Nashik?",
    "a": "Yes. Brand and Beeyond offers SEO, local SEO, Google Business Profile optimisation, website design and development and digital marketing in Nashik."
  }
];

const pageUrl = `${SITE}/${SLUG}`;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: TITLE,
  description: meta.description,
  image: `${SITE}/images/blogs/seo-cost-og.png`,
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
    <h2>Get a Clear SEO Plan for Your Business</h2>
    <p>Share your website and goals and we will explain what SEO can do for you and what it needs.</p>
    <Link to="/contact">Get a Free SEO Consultation</Link>
  </div>
);

export default function HowMuchDoesSeoCostInNashik() {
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
        <meta property="og:image" content={`${SITE}/images/blogs/seo-cost-og.png`} />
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
            <Link to="/best-seo-marketing-agency-in-nashik">Best SEO Marketing Agency in Nashik</Link>
            <Link to="/how-much-does-a-website-cost-in-nashik">How Much Does a Website Cost in Nashik?</Link>
            <Link to="/google-ads-vs-seo-which-is-better-for-leads-in-nashik">Google Ads vs SEO: Which Is Better for Getting Leads in Nashik?</Link>
          </section>

          <div className="wc-cta">
            <h2>Want Clear SEO Pricing for Your Business?</h2>
            <p>
              Tell us about your business, your services and the areas you want to reach. The Brand and Beeyond team will suggest a clear SEO plan and explain what is included.
            </p>
            <Link to="/contact" className="wc-btn">Talk to Our Team</Link>
          </div>
        </article>
      </main>
    </>
  );
}
