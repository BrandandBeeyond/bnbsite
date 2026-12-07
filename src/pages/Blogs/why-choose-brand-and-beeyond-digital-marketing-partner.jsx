import React from "react";
import { Helmet } from "react-helmet-async"; // change to "react-helmet" if your other blogs use that
import HexCanvas from "../../components/hexcanvas/HexCanvas";

const pageUrl = "https://brandandbeeyond.com/why-choose-brand-and-beeyond-digital-marketing-partner";
const heroImage = "https://brandandbeeyond.com/images/blogs/why-choose-brand-and-beeyond-hero.svg";

const faqs = [
  {
    "q": "What makes Brand and Beeyond a good digital marketing company in Nashik?",
    "a": "Brand and Beeyond combines branding, website development, SEO, social media and performance marketing under one roof, and starts every project with research and strategy instead of a fixed package."
  },
  {
    "q": "Which online marketing services does Brand and Beeyond offer?",
    "a": "Services include website design and development, SEO, social media marketing, brand strategy, logo design, graphic design, Google Business Profile optimization, print media design and performance marketing."
  },
  {
    "q": "Which industries does Brand and Beeyond work with?",
    "a": "The team works with real estate, hospitality, healthcare, manufacturing, education, retail, technology, startups and corporate businesses."
  }
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Why Choose Brand and Beeyond as Your Digital Marketing Partner?",
  description: "Discover how Brand and Beeyond helps businesses grow through digital marketing, SEO, branding, website development and online strategies.",
  image: heroImage,
  datePublished: "2026-12-01",
  dateModified: "2026-12-01",
  mainEntityOfPage: pageUrl,
  author: { "@type": "Organization", name: "Brand and Beeyond" },
  publisher: {
    "@type": "Organization",
    name: "Brand and Beeyond",
    url: "https://brandandbeeyond.com",
  },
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

const WhyChooseBrandAndBeeyondDigitalMarketingPartner = () => {
  return (
    <>
      <Helmet>
        <title>{"Why Choose Brand and Beeyond? | Digital Marketing Agency"}</title>
        <meta name="description" content="Discover how Brand and Beeyond helps businesses grow through digital marketing, SEO, branding, website development and online strategies." />
        <meta name="keywords" content="Digital Marketing Agency in Nashik, Digital Marketing Company in Nashik, Online Marketing Services, Business Growth, Digital Branding, SEO company in Nashik, best website design and development company in Nashik, Brand and Beeyond" />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Why Choose Brand and Beeyond as Your Digital Marketing Partner?" />
        <meta property="og:description" content="Discover how Brand and Beeyond helps businesses grow through digital marketing, SEO, branding, website development and online strategies." />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={heroImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <HexCanvas title={"Why Choose Brand and Beeyond as Your Digital Marketing Partner?"} />

      <div className="container">
        <div className="blog-para mt-4">
          <img
            src="/images/blogs/why-choose-brand-and-beeyond-hero.svg"
            alt="Why choose Brand and Beeyond as your digital marketing partner"
            className="img-fluid"
            style={{ width: "100%", borderRadius: "16px" }}
          />
        </div>

        <div className="mt-5 pt-5 text-white interr">
          <h2 className="fs-2" style={{ color: "#f9b000" }}>
            Choosing a Partner, Not Just an Agency
          </h2>
          <div className="blog-para">
            <p>Every business wants growth, but the path to growth is rarely a straight line. The right digital marketing partner saves you time, protects your budget and helps you build a brand people remember.</p>
          </div>
          <div className="blog-para">
            <p>If you are comparing a digital marketing agency in Nashik, here is why many businesses choose Brand and Beeyond as the partner for their online journey.</p>
          </div>
        </div>

        <div className="mt-5 pt-5 text-white interr">
          <h2 className="fs-2" style={{ color: "#f9b000" }}>
            A Complete 360-Degree Digital Marketing Approach
          </h2>
          <div className="blog-para">
            <p>Brand and Beeyond is a 360-degree marketing and branding company. Instead of handing you one disconnected service, the team plans everything together so each activity supports the next.</p>
          </div>
          <ul className="list-unstyled bloglist mt-4">
            <li className="text-white my-3">Website Design &amp; Development</li>
            <li className="text-white my-3">Search Engine Optimization (SEO)</li>
            <li className="text-white my-3">Social Media Marketing</li>
            <li className="text-white my-3">Brand Strategy and Digital Branding</li>
            <li className="text-white my-3">Logo Design and Graphic Design</li>
            <li className="text-white my-3">Google Business Profile Optimization</li>
            <li className="text-white my-3">Print Media Design</li>
            <li className="text-white my-3">Performance Marketing</li>
          </ul>
          <div className="blog-para">
            <img
              src="/images/blogs/integrated-marketing-growth-body.svg"
              alt="Integrated 360 degree digital marketing compared with single-service marketing"
              className="img-fluid"
              loading="lazy"
              style={{ width: "100%", borderRadius: "16px", margin: "10px 0" }}
            />
          </div>
        </div>

        <div className="mt-5 pt-5 text-white interr">
          <h2 className="fs-2" style={{ color: "#f9b000" }}>
            Strategy Before Execution
          </h2>
          <div className="blog-para">
            <p>Many businesses spend on ads before they know who they are targeting. Brand and Beeyond starts with research: your business goals, customers, competitors and market trends. Only then does the team build a customised plan for business growth.</p>
          </div>
        </div>

        <div className="mt-5 pt-5 text-white interr">
          <h2 className="fs-2" style={{ color: "#f9b000" }}>
            Websites Built to Convert
          </h2>
          <div className="blog-para">
            <p>Your website is your digital storefront. Brand and Beeyond builds fast, mobile-responsive, SEO-friendly websites that look professional and guide visitors to contact you.</p>
          </div>
        </div>

        <div className="mt-5 pt-5 text-white interr">
          <h2 className="fs-2" style={{ color: "#f9b000" }}>
            SEO That Delivers Long-Term Growth
          </h2>
          <div className="blog-para">
            <p>Paid ads stop when the budget ends, while SEO keeps bringing organic visitors. The team works on technical SEO, on-page optimisation, local SEO, keyword research and content so your business becomes easier to find.</p>
          </div>
        </div>

        <div className="mt-5 pt-5 text-white interr">
          <h2 className="fs-2" style={{ color: "#f9b000" }}>
            Digital Branding That Builds Trust
          </h2>
          <div className="blog-para">
            <p>People buy from brands they remember and trust. From logo design to complete brand identity and communication, strong digital branding helps you stand out and earn customer loyalty.</p>
          </div>
        </div>

        <div className="mt-5 pt-5 text-white interr">
          <h2 className="fs-2" style={{ color: "#f9b000" }}>
            Social Media and Performance Marketing
          </h2>
          <div className="blog-para">
            <p>Customers spend hours on Instagram, Facebook, LinkedIn and YouTube. Content planning, reels and videos, creative graphics and paid campaigns help turn attention into enquiries, and every campaign is tracked so it can be improved.</p>
          </div>
        </div>

        <div className="mt-5 pt-5 text-white interr">
          <h2 className="fs-2" style={{ color: "#f9b000" }}>
            Transparent Communication
          </h2>
          <div className="blog-para">
            <p>Clients receive regular updates, campaign reports, performance analysis and clear recommendations. You always know what is working and what the next step is.</p>
          </div>
        </div>

        <div className="mt-5 pt-5 text-white interr">
          <h2 className="fs-2" style={{ color: "#f9b000" }}>
            Industries We Work With
          </h2>
          <ul className="list-unstyled bloglist mt-4">
            <li className="text-white my-3">Real Estate</li>
            <li className="text-white my-3">Hospitality</li>
            <li className="text-white my-3">Healthcare</li>
            <li className="text-white my-3">Manufacturing</li>
            <li className="text-white my-3">Education</li>
            <li className="text-white my-3">Retail</li>
            <li className="text-white my-3">Technology</li>
            <li className="text-white my-3">Startups and Corporate Businesses</li>
          </ul>
        </div>

        <div className="mt-5 pt-5 text-white interr">
          <h2 className="fs-2" style={{ color: "#f9b000" }}>
            What Makes Brand and Beeyond Different
          </h2>
          <ul className="list-unstyled bloglist mt-4">
            <li className="text-white my-3">All online marketing services under one roof</li>
            <li className="text-white my-3">Custom strategies instead of copy-paste campaigns</li>
            <li className="text-white my-3">Creative and technical teams working together</li>
            <li className="text-white my-3">SEO-focused website development</li>
            <li className="text-white my-3">Honest reporting and long-term planning</li>
          </ul>
        </div>

        <div className="mt-5 pt-5 text-white interr">
          <h2 className="fs-2" style={{ color: "#f9b000" }}>
            Frequently Asked Questions
          </h2>
          {faqs.map((f) => (
            <div className="blog-para" key={f.q}>
              <p>
                <strong style={{ color: "#f9b000" }}>{f.q}</strong>
              </p>
              <p>{f.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 pt-5 text-white interr">
          <h2 className="fs-2" style={{ color: "#f9b000" }}>
            Final Thoughts
          </h2>
          <div className="blog-para">
            <p>Choosing a digital marketing partner is one of the most important decisions for your business. The right team gives you strategy, creativity, technology and clear reporting in one place.</p>
          </div>
          <div className="blog-para">
            <p>If you are looking for a trusted digital marketing company in Nashik, Brand and Beeyond is ready to help your business grow with a plan built around your goals.</p>
          </div>
          <div className="blog-para">
            <p>
              Ready to grow?{" "}
              <a href="/contact" style={{ color: "#f9b000" }}>
                Contact Brand and Beeyond
              </a>{" "}
              today for a free consultation.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhyChooseBrandAndBeeyondDigitalMarketingPartner;