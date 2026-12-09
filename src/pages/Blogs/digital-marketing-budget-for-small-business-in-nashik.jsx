import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import HexCanvas from "../../components/hexcanvas/HexCanvas";

const SITE = "https://brandandbeeyond.com";
const SLUG = "digital-marketing-budget-for-small-business-in-nashik";
const TITLE = "How Much Should a Small Business in Nashik Spend on Digital Marketing in 2026? A Practical Budget Guide";

const meta = {
  title: "Digital Marketing Budget for Small Business in Nashik 2026 | BnB",
  description:
    "How much should a small business in Nashik spend on digital marketing? Learn budget rules, where to spend on SEO, ads and social media, and how to track ROI.",
  keywords:
    "digital marketing budget for small business, how much to spend on digital marketing, digital marketing cost in Nashik, digital marketing agency in Nashik, best digital marketing company in Nashik, SEO company in Nashik, social media marketing agency in Nashik, performance marketing, Google Ads budget, marketing budget for small business India, lead generation, Brand and Beeyond",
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
  "Almost every small business owner in Nashik asks the same question sooner or later: how much should I spend on digital marketing?",
  "Spend too little and nobody notices you. Spend too much without a plan and the money disappears with very few enquiries to show for it. The right budget is not a magic number. It depends on your goal, your stage, your competition and how well your marketing is set up.",
  "This guide gives you a practical way to decide your budget, split it across SEO, ads, social media and your website, and track whether it is really bringing you leads."
];

const quick =
  "Many small businesses set aside roughly 5 to 10 percent of their revenue for marketing, and new businesses often spend a little more while they build awareness. Split that money between a strong foundation (website, Google Business Profile, tracking), long-term organic growth (SEO and content) and short-term lead generation (ads). Then measure your cost per enquiry and cost per customer every month and move money to what works.";

const sections = [
  {
    "n": "1",
    "short": "Why a budget matters",
    "heading": "Why Your Digital Marketing Needs a Real Budget",
    "image": "/images/blogs/reverse-marketing-strategy.jpg",
    "alt": "Small business owner in Nashik planning a digital marketing budget",
    "paragraphs": [
      "Marketing without a budget usually turns into random posting, a boosted post here and a forgotten ad there. Results are hard to measure, so it is hard to know what to continue and what to stop.",
      "A fixed monthly budget gives you three things: a clear goal, a way to compare channels and the patience to let slow channels such as SEO work. As a general rule of thumb, many small businesses plan to spend about 5 to 10 percent of revenue on marketing. It is a starting point, not a rule. A new business that needs to be discovered may spend more, and a well-known business with steady referrals may spend less."
    ],
    "closing": "A budget is not an expense you hope will work. It is an investment you track like any other part of your business."
  },
  {
    "n": "2",
    "short": "What decides your budget",
    "heading": "What Decides How Much You Should Spend",
    "image": "/images/blogs/marketing-strategy-funnel.jpg",
    "alt": "Factors that decide a digital marketing budget for a Nashik business",
    "paragraphs": [
      "Two businesses of the same size can need very different budgets. These are the main things to think about before you fix a number:"
    ],
    "bullets": [
      "Your goal: more brand awareness, more enquiries, more online sales or more footfall.",
      "Your stage: a new business needs more visibility than one with years of reputation.",
      "Competition: crowded areas such as real estate, restaurants, clinics and coaching classes are more expensive to compete in.",
      "Your profit per customer: if one customer is worth a lot, you can afford to pay more to win them.",
      "Seasonality: wedding, festival and holiday seasons often need extra spending.",
      "Your current foundation: a weak website or missing Google Business Profile needs fixing before you spend on ads."
    ],
    "closing": "The most useful question is not how much marketing costs, but how much a new customer is worth to you."
  },
  {
    "n": "3",
    "short": "Where the money goes",
    "heading": "Where Should the Money Go? A Simple Split",
    "image": "/images/blogs/lead-generation-system.jpg",
    "alt": "Digital marketing budget split between website, SEO, ads and social media",
    "paragraphs": [
      "Instead of putting everything into one channel, divide your budget by purpose. The shares below are illustrative starting points that you should adjust to your own business and then refine using real results."
    ],
    "cards": [
      {
        "tag": "Foundation",
        "t": "Website, tracking and Google Business Profile",
        "d": "A fast, mobile-friendly website with a clear enquiry form, call tracking or analytics, and a complete Google Business Profile. Without this, every other rupee works harder than it should.",
        "best": "Often about 15 to 20 percent early on, then less."
      },
      {
        "tag": "Long term",
        "t": "SEO and content",
        "d": "Service pages, blogs, local SEO and reviews that help customers find you on Google without paying for every click.",
        "best": "Often about 20 to 25 percent."
      },
      {
        "tag": "Fast leads",
        "t": "Paid ads",
        "d": "Google Ads and Meta ads bring visitors quickly and help you test offers, audiences and messages.",
        "best": "Often about 30 to 40 percent."
      },
      {
        "tag": "Trust",
        "t": "Social media and creatives",
        "d": "Consistent posts, reels and visuals that build recognition, show proof and keep you in front of customers.",
        "best": "Often about 15 to 20 percent."
      }
    ],
    "closing": "These are not fixed percentages. A business that already has a good website can move that share into ads or content.",
    "cta": true
  },
  {
    "n": "4",
    "short": "Budget by business stage",
    "heading": "Budget Ideas by Business Stage",
    "image": "/images/blogs/small-business-google-profile.jpg",
    "alt": "Budget planning for a starting, growing and scaling business",
    "paragraphs": [
      "What you should do first depends on where your business stands today."
    ],
    "cards": [
      {
        "tag": "Just starting",
        "t": "Build the base",
        "d": "Focus on a simple professional website, a verified Google Business Profile, basic branding and one or two social platforms. Run small, focused ads to test what people respond to.",
        "best": "Priority: be easy to find and easy to trust."
      },
      {
        "tag": "Growing",
        "t": "Add consistent lead generation",
        "d": "Add regular SEO work, monthly content, retargeting and well-tracked Google or Meta campaigns. Start measuring cost per enquiry.",
        "best": "Priority: predictable enquiries every month."
      },
      {
        "tag": "Scaling",
        "t": "Expand what already works",
        "d": "Increase spend on the channels that give the best return, add new locations or services, and use automation such as WhatsApp follow-ups and CRM.",
        "best": "Priority: grow without wasting money."
      }
    ]
  },
  {
    "n": "5",
    "short": "Organic vs paid",
    "heading": "SEO vs Paid Ads: Finding the Right Mix",
    "image": "/images/seo.jpg",
    "alt": "Balancing SEO and paid advertising for a local business",
    "paragraphs": [
      "Organic marketing and paid ads do different jobs. Smart small businesses use both instead of choosing only one."
    ],
    "compare": {
      "left": {
        "title": "Organic (SEO and content)",
        "points": [
          "Takes time to build, often a few months",
          "Lower cost per lead over the long run",
          "Builds lasting trust and visibility",
          "Keeps working even if you pause spending"
        ]
      },
      "right": {
        "title": "Paid ads",
        "points": [
          "Can bring enquiries within days",
          "Cost rises with competition",
          "Great for testing offers and new services",
          "Stops when the budget stops"
        ]
      }
    },
    "closing": "Think of ads as a tap you can turn on quickly and SEO as a well you keep digging. You need water today and water for the years ahead."
  },
  {
    "n": "6",
    "short": "Track your ROI",
    "heading": "How to Know If Your Budget Is Working",
    "image": "/images/blogs/performance-marketing-results.jpg",
    "alt": "Tracking digital marketing results and cost per lead on a dashboard",
    "paragraphs": [
      "If you cannot measure it, you cannot improve it. Track a few simple numbers every month and review them honestly:"
    ],
    "bullets": [
      "Total marketing spend for the month.",
      "Number of enquiries (calls, forms, WhatsApp messages).",
      "Cost per enquiry = total spend divided by enquiries.",
      "Number of enquiries that became paying customers.",
      "Cost per customer = total spend divided by new customers.",
      "Revenue earned from those customers compared with what you spent."
    ],
    "paragraphs2": [
      "Check results by channel too. If Google Ads gives you cheaper, better enquiries than social ads, move budget toward it. If SEO enquiries keep rising, protect that investment."
    ],
    "cta": true
  },
  {
    "n": "7",
    "short": "Mistakes to avoid",
    "heading": "Common Budget Mistakes That Waste Money",
    "image": "/images/blogs/posting-daily-no-leads-hero.jpg",
    "alt": "Common digital marketing budget mistakes small businesses make",
    "paragraphs": [
      "Most wasted marketing money comes from the same few mistakes:"
    ],
    "bullets": [
      "Running ads to a slow, confusing website that does not convert.",
      "Spending on followers and likes instead of enquiries.",
      "Changing strategy every few weeks before results can show.",
      "Having no tracking, so no one knows what is working.",
      "Choosing an agency only because it is the cheapest quote.",
      "Ignoring follow-up, so leads go cold after the first enquiry."
    ],
    "closing": "A smaller budget used with a clear plan will beat a bigger budget spent without one."
  }
];

const faqs = [
  {
    "q": "How much should a small business in Nashik spend on digital marketing?",
    "a": "There is no single number, but many small businesses plan to spend roughly 5 to 10 percent of revenue on marketing. New businesses often spend more at the start. The best budget depends on your goal, competition and the value of each customer."
  },
  {
    "q": "Is SEO or Google Ads better for a small budget?",
    "a": "Google Ads can bring enquiries faster, while SEO costs less per lead over time. Most small businesses do best with a mix, starting with a strong website and Google Business Profile and then adding the channel that suits their goal."
  },
  {
    "q": "How long does digital marketing take to show results?",
    "a": "Paid ads can start bringing enquiries within days, while SEO and content usually take a few months to build momentum. Timelines depend on your competition and how strong your website is."
  },
  {
    "q": "Should I hire a digital marketing agency or do it in-house?",
    "a": "An agency gives you a full team for strategy, design, content, SEO and ads at a predictable monthly cost. Doing it in-house can work if you have the time and skills. Many businesses start with an agency and build an internal team later."
  },
  {
    "q": "What is a good cost per lead?",
    "a": "It varies by industry. A service that earns a high profit per customer can afford a higher cost per lead than a low-priced product. Compare your cost per customer with the profit that customer brings you."
  },
  {
    "q": "Does Brand and Beeyond offer digital marketing packages in Nashik?",
    "a": "Yes. Brand and Beeyond offers SEO, social media marketing, performance marketing, website design and development, branding and digital marketing in Nashik, with plans built around your goals and budget."
  }
];

// Works with .jpg, .jpeg or .png: if the .jpg is missing, the page tries .jpeg then .png automatically.
const swapExt = (e) => {
  const img = e.currentTarget;
  const tries = img.dataset.tries ? parseInt(img.dataset.tries, 10) : 0;
  const exts = [".jpeg", ".png"];
  if (tries < exts.length) {
    img.dataset.tries = String(tries + 1);
    img.src = img.src.replace(/\.(jpg|jpeg|png)$/i, exts[tries]);
  }
};

const pageUrl = `${SITE}/${SLUG}`;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: TITLE,
  description: meta.description,
  image: `${SITE}${sections[0].image}`,
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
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
    <h2>Get a Marketing Plan That Fits Your Budget</h2>
    <p>Tell us your goal and monthly budget and we will suggest where to invest for the best results.</p>
    <Link to="/contact">Get a Free Consultation</Link>
  </div>
);

export default function DigitalMarketingBudgetForSmallBusinessInNashik() {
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
        <meta property="og:image" content={`${SITE}${sections[0].image}`} />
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
            <span>9 December 2026</span>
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
                <img className="wc-img" src={s.image} alt={s.alt} loading="lazy" onError={swapExt} />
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
            <Link to="/how-to-get-my-business-on-first-page-of-google-in-nashik">How to Get My Business on the First Page of Google in Nashik?</Link>
            <Link to="/which-company-provides-complete-digital-marketing-services-for-businesses">Which Company Provides Complete Digital Marketing Services for Businesses?</Link>
            <Link to="/how-can-i-get-more-enquiries-through-my-business-website">How Can I Get More Enquiries Through My Business Website?</Link>
          </section>

          <div className="wc-cta">
            <h2>Ready to Plan Your Marketing Budget?</h2>
            <p>
              Share your business type, your goal and your monthly budget. We will suggest a clear plan across SEO, ads, social media and your website.
            </p>
            <Link to="/contact" className="wc-btn">Talk to Our Team</Link>
          </div>
        </article>
      </main>
    </>
  );
}