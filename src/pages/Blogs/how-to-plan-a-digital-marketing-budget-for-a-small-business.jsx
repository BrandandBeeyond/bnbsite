import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import HexCanvas from "../../components/hexcanvas/HexCanvas";

const SITE = "https://brandandbeeyond.com";
const SLUG = "how-to-plan-a-digital-marketing-budget-for-a-small-business";
const TITLE = "How to Plan a Digital Marketing Budget for a Small Business: A Step-by-Step Guide";

const meta = {
  title: "How to Plan a Digital Marketing Budget | Brand and Beeyond",
  description:
    "Plan your small business digital marketing budget in 7 steps: set goals, split spend across SEO, ads and social, and track ROI. By Brand and Beeyond, Nashik.",
  keywords:
    "how to plan a digital marketing budget, digital marketing budget for small business, digital marketing agency in Nashik, best digital marketing company in Nashik, digital marketing company in Nashik, digital marketing services in Nashik, SEO company in Nashik, best SEO company in Nashik, local SEO Nashik, social media marketing agency in Nashik, performance marketing, Google business profile optimization, lead generation, website design company in Nashik, web development services in Nashik, branding agency in Nashik, 360 degree marketing agency Nashik, complete digital marketing services, online marketing services, business growth, Brand and Beeyond",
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
  "Almost every small business owner asks the same thing when they decide to grow online: how much should I spend on digital marketing, and where should the money go?",
  "Without a plan, budgets get spent in small pieces: a boosted post here, a few ads there, a website update when someone remembers. Nothing is measured, so nothing improves. At Brand and Beeyond, a digital marketing agency in Nashik, a clear plan is almost always the difference between marketing that feels like an expense and marketing that brings customers.",
  "This step-by-step guide shows you how to plan a digital marketing budget for your small business, from setting a goal to splitting the money across SEO, ads and social media, and reviewing it every month."
];

const quick =
  "To plan a digital marketing budget: set a measurable goal, decide your total using either a share of revenue (many small businesses start around 5 to 10 percent) or a goal-based calculation, split it across your website foundation, SEO, ads and social media, set up tracking, then review every month and move money to what brings real enquiries.";

const sections = [
  {
    "n": "1",
    "short": "Set a goal",
    "heading": "Step 1: Start With a Clear, Measurable Goal",
    "image": "/images/blogs/brand-strategy-clipboard.jpg",
    "alt": "Brand strategy clipboard with notes on a clean desk for planning a marketing goal",
    "paragraphs": [
      "A budget without a goal is just a guess. Before you decide any amount, decide what the marketing must achieve. Vague goals such as more visibility are hard to plan around. Numbers are easier:"
    ],
    "bullets": [
      "Get 30 new enquiries a month from the website and Google.",
      "Win 10 new customers a month from digital channels.",
      "Launch a new service and get the first 20 bookings.",
      "Rank for your main services in Nashik on Google.",
      "Grow your brand awareness before a season or festival."
    ],
    "closing": "Write your goal down with a number and a time frame. Every later decision becomes simpler."
  },
  {
    "n": "2",
    "short": "Decide the amount",
    "heading": "Step 2: Decide How Much You Can Spend",
    "image": "/images/blogs/google-ads-dashboard-results.jpg",
    "alt": "Google Ads dashboard showing clicks, cost and conversions used to plan a marketing budget",
    "paragraphs": [
      "There are two practical ways to arrive at a total. Many businesses use both and compare the answers."
    ],
    "compare": {
      "left": {
        "title": "Method 1: Share of revenue",
        "points": [
          "Set aside a percentage of revenue for marketing",
          "Many small businesses start around 5 to 10 percent, as a general rule of thumb",
          "New or fast-growing businesses often spend more",
          "Simple, but not tied to a specific goal"
        ]
      },
      "right": {
        "title": "Method 2: Goal-based",
        "points": [
          "Start from the customers you want",
          "Work backwards to the enquiries and visitors you need",
          "Multiply enquiries by the cost you can afford per enquiry",
          "More accurate, but needs some data"
        ]
      }
    },
    "paragraphs2": [
      "Here is an illustration with made-up numbers. If you want 10 new customers a month and about 1 in 5 enquiries becomes a customer, you need roughly 50 enquiries. If you decide you can afford about 400 rupees per enquiry, your monthly campaign budget is about 20,000 rupees, before agency fees and creative costs. Your own numbers will be different, so replace these with your real figures."
    ],
    "closing": "Always check the answer against your profit per customer. If a customer is worth far more than it costs to win them, you can invest more with confidence."
  },
  {
    "n": "3",
    "short": "Split the budget",
    "heading": "Step 3: Split the Budget Across the Right Channels",
    "image": "/images/blogs/digital-marketing-laptop.jpg",
    "alt": "Laptop showing digital marketing on a desk with a coffee cup",
    "paragraphs": [
      "Once you have a total, divide it by purpose rather than by habit. The shares below are illustrative starting points that you should adjust to your business, goal and competition."
    ],
    "cards": [
      {
        "tag": "Foundation",
        "t": "Website and Google Business Profile",
        "d": "A fast, mobile-friendly, conversion-focused website, plus Google Business Profile optimisation so local customers can find and contact you.",
        "best": "Often about 15 to 20 percent early on."
      },
      {
        "tag": "Long term",
        "t": "SEO and content",
        "d": "Local SEO in Nashik, service pages and blogs that bring organic visitors without paying for every click.",
        "best": "Often about 20 to 25 percent."
      },
      {
        "tag": "Fast leads",
        "t": "Performance marketing",
        "d": "Google Ads and Meta ads bring visitors quickly and help you test offers and audiences.",
        "best": "Often about 30 to 40 percent."
      },
      {
        "tag": "Brand",
        "t": "Social media marketing and creatives",
        "d": "Posts, reels and visuals that build recognition and trust and keep you in front of customers.",
        "best": "Often about 15 to 20 percent."
      }
    ],
    "closing": "Keep a small portion, around 5 percent, for tools and testing new ideas. A business with a good website can shift its foundation share into ads or content.",
    "cta": true
  },
  {
    "n": "4",
    "short": "Foundation first",
    "heading": "Step 4: Fix the Foundation Before You Scale the Spend",
    "image": "/images/blogs/website-design-monitor.jpg",
    "alt": "Designer working on a modern website layout on a large monitor",
    "paragraphs": [
      "The most common budget mistake is paying for traffic and sending it to a weak website. Every rupee of advertising works harder when the basics are ready:"
    ],
    "bullets": [
      "A responsive website that loads fast on mobile and has clear call and WhatsApp buttons.",
      "Service pages written for Nashik customers, with an SEO-friendly structure.",
      "A complete Google Business Profile with photos, services, hours and reviews.",
      "Dedicated landing pages for your ads instead of the home page.",
      "Clear branding so your logo, colours and tone look consistent everywhere."
    ],
    "closing": "Fixing these first can lower your cost per enquiry before you spend more on ads."
  },
  {
    "n": "5",
    "short": "Tracking",
    "heading": "Step 5: Set Up Tracking and Realistic Targets",
    "image": "/images/360marketing.png",
    "alt": "Laptop showing a website analytics dashboard with a hand on the keyboard",
    "paragraphs": [
      "Tracking turns a budget into a plan you can learn from. Before the first campaign, set up simple tracking for calls, WhatsApp clicks and form submissions, then watch these numbers:"
    ],
    "bullets": [
      "Cost per enquiry: total spend divided by enquiries.",
      "Conversion rate: enquiries divided by website visitors.",
      "Cost per customer: total spend divided by new customers.",
      "Return on spend: revenue from marketing customers compared with what you spent."
    ],
    "paragraphs2": [
      "Be realistic about timing. Paid ads can bring enquiries within days, while SEO and content usually take a few months to build momentum. A good plan expects both and does not judge SEO by its first few weeks."
    ]
  },
  {
    "n": "6",
    "short": "Review monthly",
    "heading": "Step 6: Review Every Month and Adjust",
    "image": "/images/blogs/brand-positioning-notebooks.jpg",
    "alt": "Notebooks on a desk used to review monthly marketing results",
    "paragraphs": [
      "A budget is a living plan. Set a monthly review and make small, informed changes."
    ],
    "bullets": [
      "Compare enquiries and cost per enquiry by channel, such as Google, Meta, SEO and referrals.",
      "Move money gradually toward the channels that bring real customers.",
      "Give campaigns enough time and data before judging them.",
      "Check lead quality, not only lead numbers, by asking how many enquiries turned into customers.",
      "Follow up on every enquiry quickly, because slow replies waste your ad spend."
    ],
    "closing": "Avoid the common traps: spreading money too thin, changing plans every week, chasing likes instead of leads, and picking a partner only because the quote is the lowest.",
    "cta": true
  },
  {
    "n": "7",
    "short": "How we help",
    "heading": "How Brand and Beeyond Helps You Plan and Use Your Budget",
    "image": "/images/blogs/website-responsive-devices.jpg",
    "alt": "Responsive website displayed on desktop, tablet and mobile screens",
    "paragraphs": [
      "Brand and Beeyond is a Nashik-based digital marketing company that plans, builds and runs complete digital marketing services under one roof. That means your budget is planned across channels together instead of in separate pieces."
    ],
    "bullets": [
      "SEO and local SEO to improve Google visibility for businesses in Nashik.",
      "Social media marketing, content and creatives for brand awareness.",
      "Performance marketing and lead generation campaigns on Google and Meta.",
      "Website design and development that is fast, SEO-friendly and built to convert.",
      "Branding, logo design and brand strategy so everything looks consistent.",
      "Google Business Profile optimisation to help local customers find you."
    ],
    "paragraphs2": [
      "We start with your goal and a realistic budget, suggest where to invest first, and review the numbers with you every month. If you have a smaller budget, we will tell you honestly what to do first and what can wait."
    ],
    "closing": "Your budget does not need to be big to work. It needs to be planned, tracked and used where it counts."
  }
];

const faqs = [
  {
    "q": "How much should a small business spend on digital marketing?",
    "a": "There is no single number. Many small businesses plan to spend roughly 5 to 10 percent of revenue on marketing, and new businesses often spend more at the start. A goal-based calculation using the customers you want and your cost per enquiry gives a more accurate figure."
  },
  {
    "q": "How do I split my digital marketing budget?",
    "a": "Divide it by purpose: a foundation for your website and Google Business Profile, long-term SEO and content, fast-lead performance marketing, and social media and creatives. Adjust the shares for your goal, competition and current website quality."
  },
  {
    "q": "Should I spend more on SEO or on ads?",
    "a": "Ads bring enquiries faster, while SEO costs less per lead over time. Most small businesses do best with a mix, starting with a strong website and then choosing the channel that suits their goal and timeline."
  },
  {
    "q": "How long before I see results from my digital marketing budget?",
    "a": "Paid campaigns can start bringing enquiries within days. SEO and content usually take a few months to build. Your competition and website quality affect both."
  },
  {
    "q": "Is it better to hire a digital marketing agency or manage it myself?",
    "a": "An agency gives you a team for strategy, design, content, SEO and ads at a predictable cost, so you can focus on running your business. Managing it yourself can work if you have the time and skills to learn and track each channel."
  },
  {
    "q": "Does Brand and Beeyond help small businesses in Nashik plan their digital marketing budget?",
    "a": "Yes. Brand and Beeyond offers SEO, social media marketing, performance marketing, website design and development, branding and Google Business Profile optimisation in Nashik, with plans built around your goals and budget."
  }
];

const pageUrl = `${SITE}/${SLUG}`;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: TITLE,
  description: meta.description,
  image: `${SITE}${sections[0].image}`,
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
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
    <h2>Plan a Budget That Brings Real Leads</h2>
    <p>Tell us your goal and monthly budget and we will suggest where to invest first.</p>
    <Link to="/contact">Get a Free Consultation</Link>
  </div>
);

export default function HowToPlanADigitalMarketingBudgetForASmallBusiness() {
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
            <span>14 December 2026</span>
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
            <Link to="/digital-marketing-budget-for-small-business-in-nashik">How Much Should a Small Business in Nashik Spend on Digital Marketing in 2026?</Link>
            <Link to="/google-ads-vs-seo-which-is-better-for-leads-in-nashik">Google Ads vs SEO: Which Is Better for Getting Leads in Nashik?</Link>
            <Link to="/turning-website-visitors-into-real-customers">Beeyond the Click: Turning Website Visitors into Real Customers</Link>
          </section>

          <div className="wc-cta">
            <h2>Ready to Plan Your Digital Marketing Budget?</h2>
            <p>
              Share your business, your goal and your monthly budget. The Brand and Beeyond team will suggest a clear plan across SEO, ads, social media and your website.
            </p>
            <Link to="/contact" className="wc-btn">Talk to Our Team</Link>
          </div>
        </article>
      </main>
    </>
  );
}
