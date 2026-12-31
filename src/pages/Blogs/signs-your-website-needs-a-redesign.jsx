import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import HexCanvas from "../../components/hexcanvas/HexCanvas";

const SITE = "https://brandandbeeyond.com";
const SLUG = "signs-your-website-needs-a-redesign";
const TITLE = "7 Signs Your Website Needs a Redesign in 2027 (and What to Do Next)";

const meta = {
  title: "7 Signs Your Website Needs a Redesign | Brand and Beeyond",
  description:
    "Outdated design, slow loading, poor mobile experience or few enquiries? Learn the 7 signs your website needs a redesign and how to plan the next step.",
  keywords:
    "website redesign, signs your website needs a redesign, when to redesign a website, website redesign in Nashik, website design company in Nashik, web development services in Nashik, website design and development Nashik, responsive website design, SEO friendly website, mobile friendly website, increase website enquiries, digital marketing agency in Nashik, Brand and Beeyond",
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
  "A website is not a one-time purchase. It is a working part of your business, and like a shop, it needs repairs, a fresh look and new features as customers and technology change. Many businesses keep the same website for years, simply because it still opens.",
  "But a website can be online and still be costing you customers. Visitors judge you in seconds, and an outdated, slow or confusing site sends them to your competitors without a word.",
  "This guide covers seven clear signs that your website needs a redesign, why each one matters and what to do next. It is a good checklist to run before you plan your marketing for 2027."
];

const quick =
  "Your website probably needs a redesign if it looks outdated, does not work well on mobile, loads slowly, brings few enquiries, is hard to update, does not appear on Google or no longer matches your brand and services. Start with an audit of what is holding the site back, set clear goals, then plan the design, content, features and SEO before you rebuild.";

const sections = [
  {
    "n": "1",
    "short": "Sign 1",
    "heading": "Sign 1: Your Design Looks Outdated",
    "image": "/images/blogs/redesign-01-outdated-design.svg",
    "alt": "Animated before and after comparison of an old cluttered website and a clean modern one",
    "paragraphs": [
      "People form an opinion about your business within seconds of landing on your website, and much of that opinion comes from how it looks. Old fonts, cluttered layouts, low-quality images and dated colours suggest that the business itself may be out of date."
    ],
    "bullets": [
      "Crowded pages with too many banners, links and animations.",
      "Low-quality or stretched images and mismatched fonts.",
      "Designs that look like they were built many years ago.",
      "No clear message or call to action in the first screen."
    ],
    "closing": "A modern, clean design does not need to be flashy. It needs to be clear, consistent and trustworthy."
  },
  {
    "n": "2",
    "short": "Sign 2",
    "heading": "Sign 2: It Is Not Mobile Friendly",
    "image": "/images/blogs/redesign-02-not-mobile-friendly.svg",
    "alt": "Animated comparison of a cut off desktop layout and a clean mobile layout",
    "paragraphs": [
      "Most visitors now arrive on a phone. If your website needs pinching, zooming or sideways scrolling, many will leave. Google also looks at how mobile-friendly your pages are."
    ],
    "bullets": [
      "Open your website on your own phone and check it honestly.",
      "Text should be readable without zooming.",
      "Buttons and menus should be easy to tap.",
      "Forms should be simple to fill on a small screen."
    ],
    "closing": "If the mobile experience is poor, a redesign is usually better than patching the old layout."
  },
  {
    "n": "3",
    "short": "Sign 3",
    "heading": "Sign 3: It Loads Too Slowly",
    "image": "/images/blogs/redesign-03-too-slow.svg",
    "alt": "Animated loading spinner and visitors leaving a slow website",
    "paragraphs": [
      "Slow pages lose visitors before they see your offer. Heavy images, old code, too many plugins and weak hosting are common causes. Some can be fixed with optimisation, but when the foundation itself is outdated, a rebuild is often the cleaner answer."
    ],
    "closing": "We explain the common causes and fixes in our guide on why websites are slow.",
    "cta": true
  },
  {
    "n": "4",
    "short": "Sign 4",
    "heading": "Sign 4: Visitors Come, but Enquiries Do Not",
    "image": "/images/blogs/redesign-04-low-enquiries.svg",
    "alt": "Animated funnel where many visitors enter and few become enquiries",
    "paragraphs": [
      "If your website gets visitors but few calls, messages or forms, the problem is usually the experience, not the traffic. Visitors may not understand what you offer, may not trust you or may not know how to contact you."
    ],
    "bullets": [
      "The main message is unclear or buried.",
      "Contact options and buttons are hard to find.",
      "There is little proof such as reviews, work samples or photos.",
      "Forms are long or broken.",
      "Pages are not built around what customers actually want."
    ],
    "closing": "A redesign focused on clear messaging and easy enquiry often brings more results from the same traffic."
  },
  {
    "n": "5",
    "short": "Sign 5",
    "heading": "Sign 5: It Is Hard to Update",
    "image": "/images/blogs/redesign-05-hard-to-update.svg",
    "alt": "Animated admin panel with an edit button and a note about needing a developer for every change",
    "paragraphs": [
      "If changing a phone number, adding a service or publishing a blog needs a developer each time, your website is slowing your business down. Content should be easy for your team to edit."
    ],
    "bullets": [
      "No simple admin panel or content system.",
      "Broken features, forms or links that nobody can fix easily.",
      "Outdated software, plugins or security warnings.",
      "Fear of changing anything in case the site breaks."
    ],
    "closing": "A modern website gives you control over your content and a safer foundation."
  },
  {
    "n": "6",
    "short": "Sign 6",
    "heading": "Sign 6: Google Cannot Find You",
    "image": "/images/blogs/redesign-06-not-found-on-google.svg",
    "alt": "Animated search results page where the business appears far down and tries to move up",
    "paragraphs": [
      "If you search for your own services in Nashik and your website is nowhere on the first pages, structure may be part of the problem. Poor page structure, missing titles and descriptions, thin content and weak mobile and speed performance all hold back SEO."
    ],
    "bullets": [
      "Pages without clear titles, headings and descriptions.",
      "One crowded page instead of separate pages for each service.",
      "No local details such as Nashik and your service areas.",
      "Weak performance on mobile and speed."
    ],
    "closing": "A redesign is a chance to build SEO into the website from day one instead of adding it later.",
    "cta": true
  },
  {
    "n": "7",
    "short": "Sign 7",
    "heading": "Sign 7: Your Brand and Services Have Moved On",
    "image": "/images/blogs/redesign-07-what-to-do-next.svg",
    "alt": "Animated three step plan of audit, plan and rebuild",
    "paragraphs": [
      "Businesses change. You may have new services, a new logo, new customers or a new way of working, while your website still describes the business you were years ago. A website that no longer matches reality confuses customers and weakens trust.",
      "If you recognised more than one of these signs, here is a sensible way to move forward:"
    ],
    "bullets": [
      "Audit: review design, mobile experience, speed, enquiries, content and SEO to see what is really holding the site back.",
      "Plan: set clear goals, decide the pages and features you need and prepare your content and branding.",
      "Rebuild: design, develop, test and launch the new website, with redirects so you keep your existing Google visibility."
    ],
    "paragraphs2": [
      "Brand and Beeyond is a digital marketing agency in Nashik that offers website design and development, SEO, branding and social media marketing. If you are not sure whether to fix or rebuild, share your website link and our team can review it and suggest the best next step."
    ],
    "closing": "A redesign is not about change for its own sake. It is about making your website work for your business again.",
    "cta": true
  }
];

const faqs = [
  {
    "q": "How often should a business website be redesigned?",
    "a": "There is no fixed schedule. Many websites need a refresh every few years, but the better guide is performance: if it looks dated, loads slowly, brings few enquiries or is hard to update, it is time to act."
  },
  {
    "q": "Will a redesign hurt my Google rankings?",
    "a": "It can if it is done carelessly. With proper planning, including keeping good URLs or redirecting old ones, preserving content that ranks and building SEO into the new site, a redesign can improve rankings."
  },
  {
    "q": "How long does a website redesign take?",
    "a": "It depends on the number of pages and features. A simple business website can take a few weeks, while larger projects take longer. Clear content and quick feedback from you help speed it up."
  },
  {
    "q": "Is it better to redesign or to fix the existing website?",
    "a": "If the problems are small, targeted fixes may be enough. If the design, structure, speed and mobile experience are all outdated, a redesign usually gives a better and longer-lasting result."
  },
  {
    "q": "How much does a website redesign cost?",
    "a": "It depends on the scope. Our guide on website cost in Nashik explains what affects the price, and a written scope from your agency should list exactly what is included."
  },
  {
    "q": "Does Brand and Beeyond redesign websites in Nashik?",
    "a": "Yes. Brand and Beeyond offers website design and development, redesigns, SEO and digital marketing in Nashik, and can review your current website and suggest what to do first."
  }
];

const pageUrl = `${SITE}/${SLUG}`;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: TITLE,
  description: meta.description,
  image: `${SITE}/images/blogs/redesign-og.png`,
  datePublished: "2026-12-31",
  dateModified: "2026-12-31",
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
    <h2>Not Sure if It Is Time to Redesign?</h2>
    <p>Share your website link and we will review it and suggest the best next step.</p>
    <Link to="/contact">Get a Free Website Review</Link>
  </div>
);

export default function SignsYourWebsiteNeedsARedesign() {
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
        <meta property="og:image" content={`${SITE}/images/blogs/redesign-og.png`} />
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
            <span>31 December 2026</span>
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
            <Link to="/websitedesign">Website Design and Development in Nashik</Link>
            <Link to="/why-is-my-website-slow-causes-and-fixes">Why Is My Website Slow? 5 Common Causes and How to Fix Them</Link>
            <Link to="/how-much-does-a-website-cost-in-nashik">How Much Does a Website Cost in Nashik?</Link>
            <Link to="/choosing-a-website-designing-company-in-nashik">Choosing a Website Designing Company in Nashik</Link>
          </section>

          <div className="wc-cta">
            <h2>Ready to Give Your Website a Fresh Start?</h2>
            <p>
              Send us your website address and your goals for 2027. The Brand and Beeyond team will review it and suggest whether to fix, improve or rebuild.
            </p>
            <Link to="/contact" className="wc-btn">Talk to Our Team</Link>
          </div>
        </article>
      </main>
    </>
  );
}
