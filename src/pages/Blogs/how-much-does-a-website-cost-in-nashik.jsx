import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import HexCanvas from "../../components/hexcanvas/HexCanvas";

const SITE = "https://brandandbeeyond.com";
const SLUG = "how-much-does-a-website-cost-in-nashik";
const IMG = "/blog-images/website-cost";
const TITLE = "How Much Does a Website Cost in Nashik? A Complete Pricing Guide for 2026";

const meta = {
  title: "How Much Does a Website Cost in Nashik? 2026 Guide | BnB",
  description:
    "Wondering about website cost in Nashik? Learn what decides website price, the types of websites, hidden costs and how to get a fair quote.",
  keywords:
    "website cost in Nashik, website design cost in Nashik, how much does a website cost in Nashik, website development price in India, cost of business website, website design company in Nashik, web development company in Nashik, ecommerce website cost, custom website cost, website maintenance cost, website hosting cost, website development cost 2026, affordable website design Nashik, business website price, website quote Nashik, Brand and Beeyond",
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
  "If you are planning a new website, the first question is almost always the same: how much will it cost?",
  "The honest answer is that it depends. A one-page website for a local service and a custom online store are very different projects, and their prices are very different too. Two quotes that look far apart are often not for the same work.",
  "This guide explains what actually decides the price of a website in Nashik, what each type of website is used for, which costs people forget, and how to compare quotes fairly so you pay for value and not just a number.",
];

const quick =
  "A website's cost depends on its type, number of pages, design effort, features, content, SEO and the ongoing cost of hosting and maintenance. A simple template site costs much less than a custom e-commerce platform. Do not compare quotes by price alone. Compare what each one includes, and ask for an itemised quote in writing.";

const sections = [
  {
    n: "1",
    short: "What decides the cost",
    heading: "What Decides the Cost of a Website in Nashik",
    image: "01-website-cost-overview.jpg",
    alt: "Website cost in Nashik: what decides the price of a business website",
    paragraphs: [
      "There is no single price list for websites, because every business needs something different. Most of the cost comes from the time and skill needed to plan, design, build, test and launch the site. These are the main things that move the price:",
    ],
    bullets: [
      "The type of website: a simple page, a business site, an online store or a custom application.",
      "How many pages and how much content it needs.",
      "Whether the design is based on a template or created from scratch.",
      "The features you need, such as booking, payments, login or integrations.",
      "How much SEO, speed and mobile optimisation is included.",
      "Ongoing hosting, security and maintenance after launch.",
    ],
    closing:
      "Think of it like building a shop. A small stall, a full showroom and a warehouse with delivery are all 'a shop', but they are not the same project.",
  },
  {
    n: "2",
    short: "Types of websites",
    heading: "Types of Websites and What Each Is Used For",
    image: "02-types-of-websites.jpg",
    alt: "Types of websites: landing page, business website, ecommerce store and custom web app",
    paragraphs: [
      "Choosing the right type is the biggest step in controlling your budget. Here are the four most common types, from simplest to most complex:",
    ],
    cards: [
      {
        tag: "Simplest",
        t: "Landing page or one-page website",
        d: "A single page that introduces your business or promotes one offer, with an enquiry form and contact details.",
        best: "Best for: a new service, a campaign, a freelancer or a quick online presence.",
      },
      {
        tag: "Most popular",
        t: "Business website",
        d: "Usually around 5 to 10 pages such as Home, About, Services, Gallery, Blog and Contact, designed to build trust and bring enquiries.",
        best: "Best for: local businesses, clinics, consultants, builders, schools and agencies.",
      },
      {
        tag: "Sell online",
        t: "E-commerce website",
        d: "An online store with product pages, cart, payment gateway, order management and delivery options.",
        best: "Best for: brands and shops that want to sell products across India.",
      },
      {
        tag: "Most complex",
        t: "Custom web application",
        d: "A tailor-made system such as a booking platform, customer portal, dashboard or CRM built around your process.",
        best: "Best for: businesses with a unique workflow that off-the-shelf tools cannot handle.",
      },
    ],
    closing:
      "If you are not sure which one fits, a short discussion with a web development company in Nashik can save you from paying for features you do not need.",
  },
  {
    n: "3",
    short: "Factors that change price",
    heading: "Six Factors That Change the Price of a Website",
    image: "03-cost-factors.jpg",
    alt: "Factors that change website price: pages, design, features and content",
    paragraphs: ["When two quotes differ, one or more of these factors is usually the reason:"],
    cards: [
      { tag: "Factor 1", t: "Number of pages", d: "More pages mean more design, development, content and testing time." },
      { tag: "Factor 2", t: "Design effort", d: "Unique layouts, animations and custom graphics take more time than a standard layout." },
      { tag: "Factor 3", t: "Functionality", d: "Features such as online payments, booking, user accounts or search add development work." },
      { tag: "Factor 4", t: "Content", d: "Writing, photography, video and translation can be part of the project or supplied by you." },
      { tag: "Factor 5", t: "Integrations", d: "Connecting with WhatsApp, a CRM, email tools, payment gateways or accounting software adds scope." },
      { tag: "Factor 6", t: "Timeline and revisions", d: "Urgent delivery and unlimited changes cost more than a planned schedule with clear approval stages." },
    ],
  },
  {
    n: "4",
    short: "Template or custom design",
    heading: "Template or Custom Design: Which Is Right for You?",
    image: "04-template-vs-custom-design.jpg",
    alt: "Template website design compared with custom website design",
    paragraphs: [
      "This choice has a big effect on both cost and results. Neither option is wrong. It depends on your goals and budget.",
    ],
    compare: {
      left: {
        title: "Template-based design",
        points: [
          "Faster to launch and usually lower in cost.",
          "Good for simple needs and tight budgets.",
          "Your site may look similar to others using the same template.",
          "Limited flexibility for unusual features.",
        ],
      },
      right: {
        title: "Custom design",
        points: [
          "Designed around your brand, audience and goals.",
          "Stands out from competitors and supports stronger branding.",
          "Easier to scale with new features later.",
          "Takes more time and costs more upfront.",
        ],
      },
    },
    closing:
      "A practical middle path is a customised design on a proven framework. You get a distinct look without paying for everything built from zero.",
    cta: true,
  },
  {
    n: "5",
    short: "Features and integrations",
    heading: "Features and Integrations That Add to the Cost",
    image: "05-features-integrations.jpg",
    alt: "Website features and integrations such as WhatsApp, payments, CRM and forms",
    paragraphs: [
      "Features are where budgets quietly grow. Every feature should earn its place by helping you get leads or sales. Common ones include:",
    ],
    bullets: [
      "WhatsApp chat or click-to-chat buttons for quick enquiries.",
      "Enquiry and contact forms with instant email alerts.",
      "Online payment gateway for products, bookings or services.",
      "Booking or appointment scheduling.",
      "CRM connection so every lead is tracked and followed up.",
      "Blog, multi-language support and analytics dashboards.",
    ],
    closing:
      "Start with the features that directly bring enquiries. You can add the rest later as the business grows, which keeps the first investment manageable.",
  },
  {
    n: "6",
    short: "SEO and speed",
    heading: "SEO and Speed: Why a Cheap Website Can Cost You Leads",
    image: "06-seo-and-speed.jpg",
    alt: "Website speed and SEO performance gauge for a business website",
    paragraphs: [
      "A beautiful website that nobody finds and that loads slowly on a phone does not bring customers. That is why basic SEO and performance should be part of the build, not an afterthought.",
      "Ask whether the quote includes:",
    ],
    bullets: [
      "Mobile-first design that works well on every screen size.",
      "Fast loading, with compressed images and clean code.",
      "Proper page titles, meta descriptions and heading structure.",
      "Schema markup, sitemap and Google Search Console setup.",
      "Local SEO basics, such as your Google Business Profile and Nashik keywords.",
    ],
    closing:
      "If your goal is more enquiries, read our guide on how to get more enquiries through your business website, which covers what to do after launch.",
  },
  {
    n: "7",
    short: "Hosting and maintenance",
    heading: "Hosting, Domain and Maintenance: The Ongoing Costs",
    image: "07-hosting-and-maintenance.jpg",
    alt: "Website hosting, SSL, backups and maintenance costs",
    paragraphs: [
      "The build is a one-time cost, but a website also has running costs. These are often missing from low quotes, so always ask about them:",
    ],
    bullets: [
      "Domain name registration and yearly renewal.",
      "Web hosting, which depends on traffic and the type of site.",
      "SSL certificate for security and the padlock in the browser.",
      "Regular backups, software updates and security monitoring.",
      "Content updates, new pages and small design changes.",
      "Marketing costs such as SEO, Google Ads and social media, if you want ongoing growth.",
    ],
    closing:
      "Clarify who owns the domain, hosting account and source files. They should be in your name or fully transferable to you.",
  },
  {
    n: "8",
    short: "Cheap vs real value",
    heading: "Cheap vs Real Value: How to Choose the Right Company",
    image: "08-cheap-vs-value.jpg",
    alt: "Comparing a cheap website quote with real value from a web development company",
    paragraphs: [
      "The lowest quote is not always the cheapest in the end. A site that has to be rebuilt in a year, or that brings no enquiries, costs more than one done properly. Watch for these warning signs:",
    ],
    bullets: [
      "No written scope or itemised quote.",
      "Design that is not tested on mobile.",
      "Hidden charges for hosting, SSL, forms or changes.",
      "The company keeps ownership of your domain or files.",
      "No support or maintenance after launch.",
      "No portfolio or real examples you can check.",
    ],
    paragraphs2: ["Before you decide, ask every company these questions:"],
    bullets2: [
      "What exactly is included, and what costs extra?",
      "How many revisions are included?",
      "How long will it take, and what are the milestones?",
      "Will the site be mobile-friendly and SEO-ready at launch?",
      "Who owns the domain, hosting and code?",
      "What support do I get after the site goes live?",
    ],
    closing:
      "A good web development company in Nashik will explain the price clearly and recommend only what your business needs.",
  },
];

const faqs = [
  {
    q: "How much does a website cost in Nashik?",
    a: "It depends on the type of website, the number of pages, design, features and content. A simple one-page or template website costs much less than a custom business site, and an e-commerce store or web application costs more. The best way to get an accurate figure is to share your requirements and ask for an itemised quote.",
  },
  {
    q: "How long does it take to build a website?",
    a: "A simple website can often be ready in a couple of weeks, while a larger business site or online store usually takes longer. Timelines depend on how quickly content and feedback are shared, so a clear plan with approval stages helps.",
  },
  {
    q: "Is hosting and domain included in the website price?",
    a: "It varies by company. Some include the first year of hosting and domain, others charge separately. Always ask for hosting, domain, SSL and renewals to be listed clearly in the quote.",
  },
  {
    q: "Should I choose a template or a custom website?",
    a: "A template is a good choice for a quick launch and a limited budget. Custom design suits businesses that want a unique brand look and room to grow. A customised design on a proven framework is a popular middle option.",
  },
  {
    q: "Can I update my website myself after launch?",
    a: "Yes, most modern websites come with an easy admin panel so you can edit text, images and blog posts. Confirm this before you sign, and ask whether training or support is included.",
  },
  {
    q: "Do you also help with SEO and marketing after the website is built?",
    a: "Yes. Brand and Beeyond provides website design, development, SEO, social media marketing, branding and digital marketing in Nashik, so your website can keep bringing in leads after launch.",
  },
];

const pageUrl = `${SITE}/${SLUG}`;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: TITLE,
  description: meta.description,
  image: `${SITE}${IMG}/01-website-cost-overview.jpg`,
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

const Band = () => (
  <div className="wc-band">
    <h2>Get a Clear, Itemised Quote for Your Website</h2>
    <p>Tell us what you need and we will explain exactly what is included, with no hidden charges.</p>
    <Link to="/contact">Get a Free Quote</Link>
  </div>
);

export default function HowMuchDoesAWebsiteCostInNashik() {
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
        <meta property="og:image" content={`${SITE}${IMG}/01-website-cost-overview.jpg`} />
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
            <span>5 December 2026</span>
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
                <img className="wc-img" src={`${IMG}/${s.image}`} alt={s.alt} loading="lazy" />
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
            <Link to="/best-website-and-web-development-company-in-nashik">Best Website and Web Development Company in Nashik</Link>
            <Link to="/best-website-design-company-in-nashik">Best Website Design Company in Nashik</Link>
            <Link to="/how-can-i-get-more-enquiries-through-my-business-website">How Can I Get More Enquiries Through My Business Website?</Link>
          </section>

          <div className="wc-cta">
            <h2>Ready to Plan Your Website?</h2>
            <p>
              Share your business type, the pages you need, any features you want and a few websites you like. We will
              suggest the right type of website and send a clear quote.
            </p>
            <Link to="/contact" className="wc-btn">Talk to Our Team</Link>
          </div>
        </article>
      </main>
    </>
  );
}
