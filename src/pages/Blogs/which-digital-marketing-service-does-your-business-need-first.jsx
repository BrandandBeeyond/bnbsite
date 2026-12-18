import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import HexCanvas from "../../components/hexcanvas/HexCanvas";

const SITE = "https://brandandbeeyond.com";
const SLUG = "which-digital-marketing-service-does-your-business-need-first";
const TITLE = "Which Digital Marketing Service Does Your Business Need First? A Simple Guide to Brand and Beeyond's Services";

const meta = {
  title: "Which Digital Marketing Service Do You Need First? | BnB",
  description:
    "Not sure where to start? A simple guide to SEO, websites, branding, social media, ads and print, and which Brand and Beeyond service solves which problem.",
  keywords:
    "digital marketing services in Nashik, digital marketing agency in Nashik, best digital marketing company in Nashik, complete digital marketing services, SEO company in Nashik, website design company in Nashik, web development services in Nashik, social media marketing agency in Nashik, branding agency in Nashik, logo design company in Nashik, Google business profile optimization, performance marketing, print media design in Nashik, custom CRM software, business strategy, 360 degree marketing agency Nashik, Brand and Beeyond",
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
  "Every week, business owners in Nashik ask us some version of the same question: I want to grow my business online, so where do I start? Should I build a website, run ads, hire someone for Instagram or fix my logo first?",
  "It is a fair question, because digital marketing has many parts and each one is sold as the answer. The truth is that the right first step depends on the problem you have today.",
  "This guide walks through the most common business problems and shows which service solves each one, using the services Brand and Beeyond offers in Nashik. By the end you will know what to do first, what can wait and how the pieces fit together."
];

const quick =
  "Start with the problem, not the service. If customers cannot find you on Google, you need SEO and a Google Business Profile. If your website brings few enquiries, you need a website built to convert. If your brand looks inconsistent, you need brand design. If you post but get no leads, you need social media with a clear goal. If you need leads faster, you need performance marketing with a landing page. Most businesses combine two or three of these in the right order.";

const sections = [
  {
    "n": "1",
    "short": "Start here",
    "heading": "Start With the Problem, Not the Service",
    "image": "/images/blogs/service-01-start-here.svg",
    "alt": "Animated signpost pointing from common business problems to the right services",
    "paragraphs": [
      "When a business starts with a service, such as we need Instagram or we need a website, it often spends money on the wrong thing first. A beautiful Instagram page cannot fix a website that confuses visitors. A new logo cannot fix the fact that no one finds you on Google.",
      "The better question is what is actually stopping customers from reaching you. The sections below take the six most common answers and match each one with the right fix."
    ],
    "closing": "Find the problem that sounds most like yours, then read that section first."
  },
  {
    "n": "2",
    "short": "Not found on Google",
    "heading": "Problem: Customers Cannot Find You on Google",
    "image": "/images/blogs/service-02-found-on-google.svg",
    "alt": "Animated search results where your business moves up to the first position",
    "paragraphs": [
      "If people search for your service in Nashik and your competitors appear but you do not, you are losing customers who were already looking for you. This is the clearest sign that you need SEO and a strong Google Business Profile."
    ],
    "bullets": [
      "SEO: improves your website pages, content and structure so Google understands what you offer and who it is for.",
      "Local SEO: helps you appear for searches such as your service near me and in Nashik.",
      "Google Business Profile optimisation: completes your listing with photos, services, hours and reviews so you show up on Google Maps and in local results.",
      "Reviews: genuine customer reviews build trust and support your local ranking."
    ],
    "closing": "This is a long-term investment. Results build over months, but they keep working without paying for every click.",
    "cta": true
  },
  {
    "n": "3",
    "short": "Few enquiries",
    "heading": "Problem: You Have a Website but Few Enquiries",
    "image": "/images/blogs/service-03-website-that-converts.svg",
    "alt": "Animated website with a call to action button and a new enquiry notification",
    "paragraphs": [
      "Traffic that does not turn into enquiries is a website problem, not a traffic problem. Slow pages, confusing menus, weak messaging and hidden contact options push visitors away."
    ],
    "bullets": [
      "Website design built around what your customer wants to do, not just how it looks.",
      "Web development that adds the features you need, such as enquiry forms, WhatsApp and click-to-call buttons, booking or an admin panel.",
      "Mobile-first layouts and fast loading, because most visitors use phones.",
      "SEO-friendly structure so the website can also be found, not just admired.",
      "Clear proof such as reviews, photos of work and contact details."
    ],
    "closing": "If your website is more than a few years old or hard to use on mobile, rebuilding it often gives a better return than spending more on ads."
  },
  {
    "n": "4",
    "short": "Brand",
    "heading": "Problem: Your Business Looks Different Everywhere",
    "image": "/images/blogs/service-04-brand-identity.svg",
    "alt": "Animated brand kit with logo, colours, typography and print mockup",
    "paragraphs": [
      "If your signboard, website, Instagram page and brochure all look like they belong to different businesses, customers find it harder to trust and remember you. Consistency is not decoration. It is a signal that you are organised and reliable."
    ],
    "bullets": [
      "Logo and brand design: a clear identity that works on screens and on print.",
      "Brand colours, fonts and tone so every piece feels like it comes from the same business.",
      "Print media design: business cards, brochures, flyers, packaging and stationery that match your digital brand.",
      "Business strategy: clarity on who you serve, how you are different and what you say."
    ],
    "closing": "Branding is especially valuable for new businesses and for businesses that have grown but never updated how they look."
  },
  {
    "n": "5",
    "short": "Social media",
    "heading": "Problem: You Post Regularly but Get No Leads",
    "image": "/images/blogs/service-05-social-media-with-a-goal.svg",
    "alt": "Animated social media post leading to a new enquiry notification",
    "paragraphs": [
      "Posting every day without a plan rarely brings customers. Social media works when each post has a job, the profile makes contacting you easy and messages are answered quickly."
    ],
    "bullets": [
      "Social media marketing with a content mix that educates, proves and offers.",
      "Profiles set up like mini landing pages, with a clear bio, one enquiry link and contact buttons.",
      "Consistent creatives and videos that match your brand.",
      "Tracking of enquiries, calls and link clicks instead of only likes."
    ],
    "closing": "Social media is excellent for trust and awareness. It works best when your website and follow-up are ready to catch the people it attracts."
  },
  {
    "n": "6",
    "short": "Need speed",
    "heading": "Problem: You Need Leads Faster",
    "image": "/images/blogs/service-06-ads-and-landing-pages.svg",
    "alt": "Animated chart of enquiries rising from ads and a landing page",
    "paragraphs": [
      "SEO and branding build slowly. If you have an offer to promote, a new service to launch or a busy season coming, performance marketing can bring enquiries much faster."
    ],
    "bullets": [
      "Google Ads and Meta ads that put your offer in front of people who are likely to need it.",
      "Landing pages made for each campaign, so visitors see one clear message and one action.",
      "Tracking, so you know which campaigns bring real enquiries and what each enquiry costs.",
      "Follow-up systems, such as WhatsApp and a simple CRM, so leads are not lost.",
      "Custom software and CRM, when you need your leads, customers and processes managed in one place."
    ],
    "closing": "Ads stop bringing visitors the day you stop paying, so they work best alongside the longer-term foundations above.",
    "cta": true
  },
  {
    "n": "7",
    "short": "Where to start",
    "heading": "So, Where Should You Start?",
    "image": "/images/blogs/service-07-where-to-start.svg",
    "alt": "Animated three question guide that points to the first service to start with",
    "paragraphs": [
      "Use these quick questions to choose your first step. Most businesses end up combining two or three services, in this order of priority:"
    ],
    "cards": [
      {
        "tag": "New business",
        "t": "Brand, website and Google profile",
        "d": "Get your identity, a simple conversion-focused website and a complete Google Business Profile in place first.",
        "best": "Foundation before promotion."
      },
      {
        "tag": "Local service business",
        "t": "Google profile, local SEO and reviews",
        "d": "Make sure nearby customers find you on Maps and trust what they see, then add social media and a better website.",
        "best": "Fastest win for local searches."
      },
      {
        "tag": "Growing business",
        "t": "Ads, social media and follow-up",
        "d": "Once your website converts, add performance marketing, content and a CRM to scale the enquiries you already get.",
        "best": "Scale what already works."
      }
    ],
    "paragraphs2": [
      "Brand and Beeyond is a digital marketing agency in Nashik that offers website design and development, SEO, Google Business Profile optimisation, social media marketing, performance marketing, brand and logo design, print media design, business strategy and custom software under one roof. If you are not sure where to start, share your business and your biggest problem, and our team can suggest the first step and a realistic order for the rest."
    ],
    "closing": "You do not need everything at once. You need the right thing first.",
    "cta": true
  }
];

const faqs = [
  {
    "q": "Which digital marketing service should I start with?",
    "a": "Start with the problem you have today. If customers cannot find you, start with SEO and Google Business Profile. If your website brings few enquiries, fix the website. If you look inconsistent, start with branding. If you need leads faster, add performance marketing."
  },
  {
    "q": "Do I need all digital marketing services at once?",
    "a": "No. Most businesses start with one or two services that solve their biggest problem and add others as they grow. The right order matters more than doing everything together."
  },
  {
    "q": "What is the difference between SEO and performance marketing?",
    "a": "SEO improves your visibility on Google over time without paying for each click, while performance marketing uses paid ads to bring visitors and enquiries quickly. Many businesses use both."
  },
  {
    "q": "Should I build a website or run ads first?",
    "a": "Build or fix the website first if it is slow, outdated or confusing. Ads send paying visitors to your website, so a weak website wastes the budget."
  },
  {
    "q": "Can one agency handle website, SEO, branding and ads together?",
    "a": "Yes, and it often helps because everything is planned together, from your logo and website to your social media and ads. This keeps your message consistent and avoids gaps between vendors."
  },
  {
    "q": "Which services does Brand and Beeyond offer in Nashik?",
    "a": "Brand and Beeyond offers website design and development, SEO, Google Business Profile optimisation, social media marketing, performance marketing, brand and logo design, print media design, business strategy and custom software and CRM in Nashik."
  }
];

const pageUrl = `${SITE}/${SLUG}`;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: TITLE,
  description: meta.description,
  image: `${SITE}/images/blogs/service-og.png`,
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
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
    <h2>Not Sure Where to Start?</h2>
    <p>Tell us your business and your biggest problem and we will suggest the first step.</p>
    <Link to="/contact">Get a Free Consultation</Link>
  </div>
);

export default function WhichDigitalMarketingServiceDoesYourBusinessNeedFirst() {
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
        <meta property="og:image" content={`${SITE}/images/blogs/service-og.png`} />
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
            <span>17 December 2026</span>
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
            <Link to="/services">All Brand and Beeyond Services</Link>
            <Link to="/websitedesign">Website Design and Development in Nashik</Link>
            <Link to="/googlemybusiness">Google Business Profile Optimisation</Link>
            <Link to="/socialmedia">Social Media Marketing in Nashik</Link>
            <Link to="/logodesign">Logo and Brand Design in Nashik</Link>
          </section>

          <div className="wc-cta">
            <h2>Ready to Pick the Right First Step?</h2>
            <p>
              Share your business, your goals and what is not working today. The Brand and Beeyond team will suggest which service to start with and a sensible order for the rest.
            </p>
            <Link to="/contact" className="wc-btn">Talk to Our Team</Link>
          </div>
        </article>
      </main>
    </>
  );
}
