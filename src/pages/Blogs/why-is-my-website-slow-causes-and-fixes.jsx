import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import HexCanvas from "../../components/hexcanvas/HexCanvas";

const SITE = "https://brandandbeeyond.com";
const SLUG = "why-is-my-website-slow-causes-and-fixes";
const TITLE = "Why Is My Website Slow? 5 Common Causes and How to Fix Them";

const meta = {
  title: "Why Is My Website Slow? 5 Causes and Fixes | BnB",
  description:
    "A slow website loses visitors, enquiries and Google rankings. Learn the 5 most common causes of slow websites, how to test your speed and how to fix each one.",
  keywords:
    "why is my website slow, how to speed up website, website speed optimization, slow website fix, core web vitals, PageSpeed Insights, mobile website speed, web development services in Nashik, website design company in Nashik, SEO friendly website, SEO company in Nashik, digital marketing agency in Nashik, Brand and Beeyond",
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
  "You click your own website and watch it load. The logo appears, then the banner, then the text jumps down, and finally the page is ready. It feels like forever. If it feels slow to you, it feels even slower to a customer who is on a mobile network and has ten other options one swipe away.",
  "Website speed is not just a technical detail. It affects how many visitors stay, how many enquire and how well your site performs on Google. The good news is that slow websites are usually slow for a handful of common reasons, and most of them can be fixed.",
  "This guide explains why websites become slow, how to test yours and what to do about each cause, in simple language for business owners."
];

const quick =
  "Most slow websites suffer from five problems: oversized images, too many plugins and scripts, weak hosting without caching, heavy code and third-party tools, and poor performance on mobile. Test your site with Google PageSpeed Insights, compress images, remove what you do not use, add caching and a CDN, upgrade slow hosting and test again on a real phone.";

const sections = [
  {
    "n": "1",
    "short": "Speed matters",
    "heading": "Why Website Speed Matters for Your Business",
    "image": "/images/blogs/speed-01-speed-gauge.svg",
    "alt": "Animated speed gauge moving from slow to fast",
    "paragraphs": [
      "Visitors judge your business in the first few seconds. If a page takes too long, many will leave before they read anything, and they rarely come back. That means wasted ad money, lost enquiries and a weaker first impression.",
      "Speed also matters for Google. Page experience, including how quickly pages load and respond, is part of how Google looks at websites, so a faster site supports your SEO as well as your sales."
    ],
    "closing": "Speed is one of the few improvements that helps visitors, enquiries and rankings at the same time."
  },
  {
    "n": "2",
    "short": "Cause 1: images",
    "heading": "Cause 1: Images That Are Far Too Big",
    "image": "/images/blogs/speed-02-oversized-images.svg",
    "alt": "Animated comparison of a large original photo and a small optimised image",
    "paragraphs": [
      "The most common reason for a slow website is large, uncompressed images. A photo straight from a phone or camera can be many times larger than a website needs, and a few of them on one page can slow everything down."
    ],
    "bullets": [
      "Resize images to the size they are actually displayed.",
      "Compress them, and use modern formats such as WebP where possible.",
      "Use lazy loading so images below the first screen load only when needed.",
      "Avoid auto-playing background videos, or host them on a dedicated video platform."
    ],
    "closing": "Fixing images alone often makes a visible difference on mobile."
  },
  {
    "n": "3",
    "short": "Cause 2: plugins",
    "heading": "Cause 2: Too Many Plugins and Scripts",
    "image": "/images/blogs/speed-03-too-many-plugins.svg",
    "alt": "Animated grid of plugins with unneeded ones fading out",
    "paragraphs": [
      "Every slider, popup, chat widget, social feed and tracking script adds code that the browser must download and run. Over time, websites collect tools nobody remembers adding."
    ],
    "bullets": [
      "List every plugin and script on your site and ask whether you still use it.",
      "Remove or replace heavy sliders, effects and old plugins.",
      "Keep tracking tools you genuinely need, such as analytics and your enquiry or chat tools.",
      "Avoid loading the same library twice."
    ],
    "closing": "A lean website is faster, easier to maintain and usually more secure.",
    "cta": true
  },
  {
    "n": "4",
    "short": "Cause 3: hosting",
    "heading": "Cause 3: Weak Hosting and No Caching",
    "image": "/images/blogs/speed-04-hosting-and-caching.svg",
    "alt": "Animated server, CDN and visitor showing faster delivery with caching",
    "paragraphs": [
      "Even a well-built website will feel slow if the server is slow. Very cheap shared hosting, a crowded server or no caching can make every page take longer to start loading."
    ],
    "bullets": [
      "Choose reliable hosting with good performance and support.",
      "Turn on caching so pages are not rebuilt from scratch for every visitor.",
      "Use a CDN, which keeps copies of your files closer to visitors.",
      "Keep your website software and themes updated."
    ],
    "closing": "Hosting is not the place to save the last few rupees if your website brings you customers."
  },
  {
    "n": "5",
    "short": "Cause 4: code",
    "heading": "Cause 4: Heavy Code and Third-Party Tools",
    "image": "/images/blogs/speed-05-heavy-code.svg",
    "alt": "Animated loading timeline showing long blocks shrinking",
    "paragraphs": [
      "Large scripts, unoptimised fonts and chat or tracking widgets can block the page from showing. Heavy page builders and bloated themes can also add a lot of unused code."
    ],
    "bullets": [
      "Minify and combine CSS and JavaScript where it makes sense.",
      "Load non-essential scripts after the main content.",
      "Limit the number of fonts and font weights.",
      "Choose a lightweight theme or a custom-built website instead of a bloated template.",
      "Review third-party tools regularly and remove those that do not bring value."
    ],
    "closing": "This is where a skilled web development team makes the biggest difference."
  },
  {
    "n": "6",
    "short": "Cause 5: mobile",
    "heading": "Cause 5: Poor Performance on Mobile",
    "image": "/images/blogs/speed-06-core-web-vitals.svg",
    "alt": "Animated Core Web Vitals indicators turning green",
    "paragraphs": [
      "Most visitors use phones, often on ordinary mobile networks. A website that feels fine on your office computer may struggle on a phone. Google measures this real experience using Core Web Vitals:"
    ],
    "bullets": [
      "LCP (Largest Contentful Paint): how quickly the main content appears. Google suggests aiming for 2.5 seconds or less.",
      "INP (Interaction to Next Paint): how quickly the page responds when someone taps or clicks. Google suggests staying under 200 milliseconds.",
      "CLS (Cumulative Layout Shift): how much the layout jumps around while loading. Google suggests keeping it under 0.1."
    ],
    "closing": "Test on a real phone as well as on tools, because that is what your customers use."
  },
  {
    "n": "7",
    "short": "The fix",
    "heading": "How to Test and Fix Your Website Speed",
    "image": "/images/blogs/speed-07-fix-plan.svg",
    "alt": "Animated six step speed fix checklist",
    "paragraphs": [
      "Use this simple order of work:"
    ],
    "bullets": [
      "Test your pages with Google PageSpeed Insights and note the main suggestions.",
      "Compress and resize images first, because it is usually the quickest win.",
      "Remove plugins, scripts and effects you do not need.",
      "Enable caching and use a CDN, and move to better hosting if the server is slow.",
      "Test again, including on a real phone, and repeat for your most important pages."
    ],
    "paragraphs2": [
      "Brand and Beeyond is a digital marketing agency in Nashik that offers website design and development, SEO and performance marketing, and builds websites with speed, mobile use and enquiries in mind. If your website feels slow, share your link and our team can review it and suggest what to fix first."
    ],
    "closing": "A faster website is one of the simplest ways to get more from the traffic you already have.",
    "cta": true
  }
];

const faqs = [
  {
    "q": "Why is my website so slow?",
    "a": "The most common causes are oversized images, too many plugins and scripts, weak hosting without caching, heavy code and third-party tools, and poor performance on mobile. Testing with PageSpeed Insights shows which apply to you."
  },
  {
    "q": "How fast should a website load?",
    "a": "As fast as possible, especially on mobile. Google's Core Web Vitals guidance suggests aiming for the main content to appear within 2.5 seconds, quick response to taps and a stable layout."
  },
  {
    "q": "Does website speed affect SEO?",
    "a": "Yes. Page experience, including speed and responsiveness, is part of how Google evaluates websites, and slow pages also lose visitors who would otherwise enquire."
  },
  {
    "q": "How can I test my website speed for free?",
    "a": "Use Google PageSpeed Insights or Lighthouse in the Chrome browser. They give scores and specific suggestions for mobile and desktop."
  },
  {
    "q": "Can I fix a slow website myself?",
    "a": "You can handle simple fixes such as compressing images and removing unused plugins. For hosting, caching, code and deeper issues it is better to work with a web development team."
  },
  {
    "q": "Does Brand and Beeyond fix slow websites in Nashik?",
    "a": "Yes. Brand and Beeyond offers website design and development, SEO and digital marketing in Nashik, and can review your website and suggest improvements for speed, mobile use and enquiries."
  }
];

const pageUrl = `${SITE}/${SLUG}`;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: TITLE,
  description: meta.description,
  image: `${SITE}/images/blogs/speed-og.png`,
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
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
    <h2>Is Your Website Slowing You Down?</h2>
    <p>Share your website link and we will tell you what to fix first.</p>
    <Link to="/contact">Get a Free Website Review</Link>
  </div>
);

export default function WhyIsMyWebsiteSlowCausesAndFixes() {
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
        <meta property="og:image" content={`${SITE}/images/blogs/speed-og.png`} />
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
            <span>23 December 2026</span>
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
            <Link to="/how-much-does-a-website-cost-in-nashik">How Much Does a Website Cost in Nashik?</Link>
            <Link to="/choosing-a-website-designing-company-in-nashik">Choosing a Website Designing Company in Nashik</Link>
            <Link to="/why-your-ads-need-a-landing-page">Why Your Ads Need a Landing Page</Link>
          </section>

          <div className="wc-cta">
            <h2>Want a Faster Website?</h2>
            <p>
              Send us your website address and what you want it to achieve. The Brand and Beeyond team will review it and suggest clear next steps.
            </p>
            <Link to="/contact" className="wc-btn">Talk to Our Team</Link>
          </div>
        </article>
      </main>
    </>
  );
}
