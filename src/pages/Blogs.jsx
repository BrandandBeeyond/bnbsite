import React from "react";
import HexCanvas from "../components/hexcanvas/HexCanvas";
import { Link } from "react-router-dom";
import { brandSeriesPosts } from "./Blogs/brandSeriesPosts";

const Blogs = () => {
  const blogs = [
  {
    name: "7 Signs Your Website Needs a Redesign in 2027 (and What to Do Next)",
    thumbnail: "/images/blogs/redesign-01-outdated-design.svg",
    slug: "signs-your-website-needs-a-redesign",
    blogpara:
      "Outdated design, slow loading, poor mobile experience or few enquiries? Learn the 7 signs your website needs a redesign and how to plan the next step.",
    altseo: "website redesign nashik",
  },
  {
    name: "How Much Does Logo Design Cost in Nashik? What You Pay For and What You Should Get",
    thumbnail: "/images/blogs/logocost-01-shapes-to-logo.svg",
    slug: "how-much-does-logo-design-cost-in-nashik",
    blogpara:
      "Logo design cost in Nashik depends on research, concepts, revisions and files. Learn what a proper logo package includes, your options and how to avoid mistakes.",
    altseo: "logo design cost in nashik",
  },
  {
    name: "How Much Does Social Media Marketing Cost in Nashik? What Decides the Price and What You Should Get",
    thumbnail: "/images/blogs/socialcost-01-what-decides-price.svg",
    slug: "how-much-does-social-media-marketing-cost-in-nashik",
    blogpara:
      "What decides social media marketing cost in Nashik? Learn what a package includes, management fee vs ad budget, and how to compare quotes fairly.",
    altseo: "social media marketing cost in nashik",
  },
  {
    name: "How to Choose a Digital Marketing Agency in Nashik: 10 Questions to Ask Before You Hire",
    thumbnail: "/images/blogs/agency-01-compare.svg",
    slug: "how-to-choose-a-digital-marketing-agency-in-nashik-questions-to-ask",
    blogpara:
      "10 questions to ask before you hire a digital marketing agency in Nashik, what good answers look like, red flags and a simple scorecard to compare agencies.",
    altseo: "digital marketing agency in nashik",
  },
  {
    name: "Why Is My Website Slow? 5 Common Causes and How to Fix Them",
    thumbnail: "/images/blogs/speed-01-speed-gauge.svg",
    slug: "why-is-my-website-slow-causes-and-fixes",
    blogpara:
      "A slow website loses visitors, enquiries and Google rankings. Learn the 5 most common causes of slow websites, how to test your speed and how to fix each one.",
    altseo: "website speed optimization nashik",
  },
  {
    name: "Digital Marketing Plan for 2027: A Simple Checklist for Nashik Businesses",
    thumbnail: "/images/blogs/plan-01-planning-desk.jpg",
    slug: "digital-marketing-plan-2027-checklist-for-nashik-businesses",
    blogpara:
      "Plan your 2027 digital marketing in one afternoon. A simple checklist for Nashik businesses covering goals, website, Google profile, content, budget and tracking.",
    altseo: "digital marketing plan 2027 nashik",
  },
  {
    name: "Nashik Simhastha Kumbh 2027: How Local Businesses Can Get Their Digital Marketing Ready",
    thumbnail: "/images/blogs/kumbh-01-timeline.svg",
    slug: "nashik-simhastha-kumbh-2027-digital-marketing-for-local-businesses",
    blogpara:
      "The Simhastha Kumbh is a once-in-12-years moment for Nashik. Learn how hotels, restaurants, shops and services can get found, booked and trusted online.",
    altseo: "nashik kumbh mela 2027 marketing",
  },
  {
    name: "Which Digital Marketing Service Does Your Business Need First? A Simple Guide to Brand and Beeyond's Services",
    thumbnail: "/images/blogs/service-01-start-here.svg",
    slug: "which-digital-marketing-service-does-your-business-need-first",
    blogpara:
      "Not sure where to start? A simple guide to SEO, websites, branding, social media, ads and print, and which Brand and Beeyond service solves which problem.",
    altseo: "digital marketing services in nashik",
  },
  {
    name: "Beeyond Likes: How Social Media Marketing Brings Real Leads to Nashik Businesses",
    thumbnail: "/images/blogs/social-01-likes-vs-leads.svg",
    slug: "beeyond-likes-social-media-marketing-that-brings-leads",
    blogpara:
      "Likes do not pay the bills. Learn how Nashik businesses can get real leads from social media with clear goals, a strong profile, smart content and fast follow-up.",
    altseo: "social media marketing in nashik",
  },
  {
    name: "Print Media Design in Nashik: Why Brochures, Flyers and Packaging Still Win Customers",
    thumbnail: "/images/blogs/print-01-print-still-works.svg",
    slug: "print-media-design-in-nashik-why-print-still-works",
    blogpara:
      "Brochures, flyers, cards and packaging still build trust. Learn what to print, how to link print to digital with QR codes and how to avoid costly mistakes.",
    altseo: "print media design in nashik",
  },
  {
    name: "Why Your Ads Need a Landing Page (And How to Build One That Converts)",
    thumbnail: "/images/blogs/landing-01-ad-to-landing-page.svg",
    slug: "why-your-ads-need-a-landing-page",
    blogpara:
      "Sending ad clicks to your homepage wastes money. Learn what a landing page is, what makes it convert and how to test and improve it.",
    altseo: "landing page design nashik",
  },
  {
    name: "How Much Does SEO Cost in Nashik? What Affects the Price and What You Should Get",
    thumbnail: "/images/blogs/seo-cost-01-what-decides-price.svg",
    slug: "how-much-does-seo-cost-in-nashik",
    blogpara:
      "SEO pricing in Nashik depends on competition, scope and goals. Learn pricing models, what a good package includes, red flags and how to compare quotes.",
    altseo: "seo services in nashik",
  },
  {
    name: "WhatsApp for Business: How to Turn Everyday Chats into Paying Customers",
    thumbnail: "/images/blogs/whatsapp-01-why-whatsapp.svg",
    slug: "whatsapp-for-business-turn-chats-into-customers",
    blogpara:
      "Learn how small businesses can use WhatsApp to get leads, reply faster, follow up smartly and track every chat like a real lead.",
    altseo: "whatsapp lead generation nashik",
  },
  {
    name: "How Google Reviews Bring You More Customers (And How to Get More of Them)",
    thumbnail: "/images/blogs/small-business-google-profile.jpg",
    slug: "how-google-reviews-bring-more-customers-for-local-businesses",
    blogpara:
      "Google reviews build trust and help local rankings. Learn how to get more genuine reviews, reply to them and turn them into customers.",
    altseo: "google business profile optimization nashik",
  },
  {
    name: "How to Plan a Digital Marketing Budget for a Small Business: A Step-by-Step Guide",
    thumbnail: "/images/blogs/google-ads-dashboard-results.jpg",
    slug: "how-to-plan-a-digital-marketing-budget-for-a-small-business",
    blogpara:
      "Plan your small business digital marketing budget in 7 steps: set goals, split spend across SEO, ads and social media, and track ROI with Brand and Beeyond.",
    altseo: "digital marketing company in nashik",
  },
  {
    name: "What Happens When a Business Starts Blogging? Why Blogs Matter for SEO, Trust and Leads",
    thumbnail: "/images/blogs/brand-identity-storytelling.jpg",
    slug: "why-blogs-are-important-for-business-websites-in-nashik",
    blogpara:
      "Wondering why blogs matter? Learn what happens when a business starts blogging, and how blogs improve SEO, build trust and bring more leads over time.",
    altseo: "content marketing in nashik",
  },
  {
    name: "Beeyond the Click: Turning Website Visitors into Real Customers",
    thumbnail: "/images/blogs/digital-marketing-laptop.jpg",
    slug: "turning-website-visitors-into-real-customers",
    blogpara:
      "Getting clicks is easy, getting customers is not. Learn how clear messaging, trust, easy contact and fast follow-up turn website visitors into real enquiries.",
    altseo: "increase website enquiries nashik",
  },
  {
    name: "The Day a Website Became More Than Just an Online Address: Choosing a Website Designing Company in Nashik",
    thumbnail: "/images/blogs/website-responsive-devices.jpg",
    slug: "choosing-a-website-designing-company-in-nashik",
    blogpara:
      "A website is no longer just an online address. Learn what to look for in a website designing company in Nashik and web development services that turn visitors into real enquiries.",
    altseo: "website designing company in nashik",
  },
  {
    name: "How Much Should a Small Business in Nashik Spend on Digital Marketing in 2026? A Practical Budget Guide",
    thumbnail: "/images/blogs/reverse-marketing-strategy.jpg",
    slug: "digital-marketing-budget-for-small-business-in-nashik",
    blogpara:
      "Not sure how much to spend on digital marketing? Learn budget rules, how to split money across SEO, ads and social media, and how to track ROI for your Nashik business.",
    altseo: "digital marketing agency in nashik",
  },
  {
    name: "Google Ads vs SEO: Which Is Better for Getting Leads for Your Business in Nashik?",
    thumbnail: "/images/seo.jpg",
    slug: "google-ads-vs-seo-which-is-better-for-leads-in-nashik",
    blogpara:
      "Google Ads or SEO? Compare speed, cost and lead quality, and learn how to combine both to get steady enquiries for your business in Nashik.",
    altseo: "seo company in nashik",
  },
      {
    name: "Why Choose Brand and Beeyond as Your Digital Marketing Partner?",
    thumbnail: "/images/blogs/why-choose-brand-and-beeyond-hero.svg",
    slug: "why-choose-brand-and-beeyond-digital-marketing-partner",
    blogpara:
      "Discover how Brand and Beeyond helps businesses grow through digital marketing, SEO, branding, website development and online strategies.",
    altseo: "digital marketing agency in nashik",
  },
  {
    name: "How Brand and Beeyond Helps Businesses Generate More Online Leads",
    thumbnail: "/images/blogs/generate-more-online-leads-hero.svg",
    slug: "brand-and-beeyond-generate-more-online-leads",
    blogpara:
      "Learn how Brand and Beeyond helps businesses attract potential customers, increase website enquiries and generate quality leads online.",
    altseo: "lead generation services in nashik",
  },
  {
    name: "Brand and Beeyond's Guide to Ranking Your Business on Google's First Page",
    thumbnail: "/images/blogs/google-first-page-ranking-guide-hero.svg",
    slug: "brand-and-beeyond-guide-to-google-first-page-ranking",
    blogpara:
      "Want your business on Google's first page? Explore SEO strategies from Brand and Beeyond to improve search visibility and attract organic traffic.",
    altseo: "seo services in nashik",
  },
    {
  name: "How Much Does a Website Cost in Nashik? A Complete Pricing Guide for 2026",
  thumbnail: "/blog-thumbs/website-cost.svg",
  slug: "how-much-does-a-website-cost-in-nashik",
  blogpara:
    "Wondering what a website costs in Nashik? Learn the types of websites, the factors that change the price, hidden costs like hosting and maintenance, and how to compare quotes fairly.",
  altseo: "Website cost in Nashik pricing guide by Brand and Beeyond web development company",
},
    {
  name: "How Hotels and Resorts Can Get More Direct Bookings Without Depending Only on Travel Platforms",
  thumbnail: "/blog-thumbs/direct-bookings.svg",
  slug: "how-hotels-and-resorts-can-get-more-direct-bookings",
  blogpara:
    "Travel platforms bring visibility, but they also take commission and the guest relationship. Learn how hotels and resorts can grow direct bookings through SEO, website optimization, Google Ads, social media and WhatsApp.",
  altseo: "Hotel and resort direct booking strategies by Brand and Beeyond digital marketing agency",
},
      {
    name: "How to Get My Business on the First Page of Google in Nashik? A Practical Local SEO Guide",
    thumbnail: "/images/blogs/first-page-google-nashik-hero.svg",
    slug: "how-to-get-my-business-on-first-page-of-google-in-nashik",
    blogpara:
      "Want to rank on the first page of Google in Nashik? Learn local SEO, Google Business Profile and website steps that bring customers to your business.",
    altseo: "seo company in nashik",
  },
  {
    name: "Which Company Provides Complete Digital Marketing Services for Businesses? A Guide to Choosing the Right Partner",
    thumbnail: "/images/blogs/complete-digital-marketing-services-hero.svg",
    slug: "which-company-provides-complete-digital-marketing-services-for-businesses",
    blogpara:
      "Wondering which company offers complete digital marketing services? See what full-service marketing includes and how to pick the right agency in Nashik.",
    altseo: "digital marketing agency in nashik",
  },
  {
    name: "How Can I Get More Enquiries Through My Business Website? 9 Proven Ways to Turn Visitors into Leads",
    thumbnail: "/images/blogs/more-enquiries-website-hero.svg",
    slug: "how-can-i-get-more-enquiries-through-my-business-website",
    blogpara:
      "Getting traffic but few enquiries? Discover design, CTA, speed, SEO and form tips that turn your business website into a steady lead generator.",
    altseo: "website design and development company in nashik",
  },
        {
      name: "Best Website & Web Development Company in Nashik: How to Choose the Right Partner in 2026",
      thumbnail: "/images/blogs/nashik-web-development-hero.svg",
      slug: "best-website-and-web-development-company-in-nashik",
      blogpara:
        "Looking for the best website company or web development company in Nashik? Learn the 7 checks, the process, technology options and red flags before you hire.",
      altseo: "best web development company in nashik",
    },
    {
      name: "Best Branding Agency & Marketing Company in Nashik: Why Your Brand and Marketing Must Work Together",
      thumbnail: "/images/blogs/nashik-branding-marketing-hero.svg",
      slug: "best-branding-agency-and-marketing-company-in-nashik",
      blogpara:
        "Searching for the best branding agency or marketing company in Nashik? See how branding and marketing work together and how to choose the right partner.",
      altseo: "best branding agency in nashik",
    },
    ...brandSeriesPosts.map((p) => ({
      name: p.title,
      thumbnail: p.hero,
      slug: p.slug,
      blogpara: p.listPara,
      altseo: p.heroAlt,
    })),
       
    {
  name: "Posting Every Day, Getting No Leads? Here's What Your Marketing Strategy Is Missing",
  thumbnail: "/images/blogs/posting-daily-no-leads-hero.jpg",
  slug: "posting-every-day-getting-no-leads",
  blogpara:
    "Posting daily on social media but not getting enquiries? Discover what your marketing strategy is missing and how a digital marketing agency in Nashik turns posts into real leads.",
  altseo: "digital marketing agency in nashik",
},
{
  name: "AI Is Changing Marketing, But Can It Replace Human Creativity?",
  thumbnail: "/images/blogs/ai-marketing-hero.jpg",
  slug: "ai-changing-marketing-can-it-replace-human-creativity",
  blogpara:
    "AI is transforming digital marketing, but can it replace human creativity? Learn where AI helps, where it falls short, and how the best brands use both.",
  altseo: "AI in digital marketing nashik",
},
    {
      name: "Best Website Design Company in Nashik: Why Businesses Need a High-Converting Website in 2026",
      thumbnail: "/images/website-design.jpg",
      slug: "best-website-design-company-in-nashik",
      blogpara:
        "Discover why the best website design company in Nashik can help your business grow in 2026 with a high-converting, SEO-friendly, mobile-first website.",
      altseo: "best website design company in nashik",
    },
    {
      name: "Why Custom CRM Software Is Mandatory for Your Business in 2026 & How Brand & Beeyond Helps",
      thumbnail: "/images/software-development-herobg.png",
      slug: "why-custom-crm-software-is-mandatory-for-your-business-in-2026",
      blogpara:
        "Learn why custom CRM software development is mandatory in 2026 and how Brand & Beeyond builds CRM software for business growth, automation, and better customer management.",
      altseo: "custom crm software development",
    },
    {
      name: "Best Social Media Marketing Agency in Nashik: How the Right Strategy Can Grow Your Business in 2026",
      thumbnail: "/images/socialmedia1.jpg",
      slug: "best-social-media-marketing-agency-in-nashik",
      blogpara:
        "Discover how the best social media marketing agency in Nashik can grow your business in 2026 with strategy, content, social media management, and paid advertising.",
      altseo: "best social media marketing agency in nashik",
    },
    {
      name: "Why Digital Growth is Essential for Your Business",
      thumbnail: "/images/dm.avif",
      slug: "why-digital-growth-is-essential-for-your-business",
      blogpara:
        "Learn why digital growth is essential for every business and how Brand & Beeyond helps brands grow through websites, SEO, social media, branding, and digital strategy.",
      altseo: "why digital growth is essential for your business",
    },
    {
      name: "How Social Media Marketing Can Increase Your Sales",
      thumbnail: "/images/social-media.jpg",
      slug: "how-social-media-can-increase-your-sales",
      blogpara:
        "Learn how social media marketing helps businesses build brand awareness, generate quality leads, drive website traffic, and increase sales.",
      altseo: "how social media marketing can increase your sales",
    },
    {
      name: "Why Brand and Beeyond is the Top Digital Marketing Agency in Nashik",
      thumbnail: "/images/dm.avif",
      slug: "why-brand-and-beeyond-is-top-digital-marketing-agency-in-nashik",
      blogpara:
        "Discover why Brand and Beeyond is trusted in Nashik for SEO, websites, branding, social media, and complete digital growth solutions.",
      altseo: "top digital marketing agency in nashik",
    },
    {
      name: "Why Custom CRM Software is Essential for Your Business in 2026",
      thumbnail: "/images/webdev2.webp",
      slug: "why-custom-crm-software-is-essential-for-your-business-in-2026",
      blogpara:
        "Discover why custom CRM software is becoming essential for businesses in 2026 and how it improves sales, automation, customer management, and growth.",
      altseo: "custom crm software for business in 2026",
    },
    {
      name: "Social Media Marketing Agency in Nashik | Digital Marketing Services",
      thumbnail: "/images/social-media.jpg",
      slug: "social-media-marketing-agency-in-nashik",
      blogpara:
        "Discover how social media marketing helps businesses build brand awareness, generate quality leads, and increase sales.",
      altseo: "digital marketing strategy for business growth",
    },
    {
      name: "Website Development Company in Nashik | Professional Website Development Services",
      thumbnail: "/images/webdev2.webp",
      slug: "best-website-design-and-development-services-in-nashik",
      blogpara:
        "Looking for a website development company in Nashik? Discover how a professional website can generate leads",
      altseo: "digital marketing strategy for business growth",
    },
    {
      name: "How the Right Digital Marketing Strategy Helps Businesses Grow Faster",
      thumbnail: "/images/dm.avif",
      slug: "right-digital-marketing-strategy-business-growth",
      blogpara:
        "The right digital marketing strategy helps businesses improve visibility, build customer trust, generate quality leads, and create sustainable long-term growth.",
      altseo: "digital marketing strategy for business growth",
    },
    {
      name: "Why Brand and Beeyond is Among the Best Digital Marketing Agencies in Nashik",
      thumbnail: "/images/dm.avif",
      slug: "best-digital-marketing-agency-in-nashik",
      blogpara:
        "Brand and Beeyond is more than another digital marketing agency in Nashik. We build meaningful digital experiences with SEO, websites, branding, and social media strategies that help businesses grow.",
      altseo: "best digital marketing agency in nashik",
    },
    {
      name: "Best Website Design and Development Services in Nashik",
      thumbnail: "/images/website-design.jpg",
      slug: "best-website-design-and-development-services-in-nashik",
      blogpara:
        "Brand and Beeyond delivers website design and development services in Nashik that are responsive, SEO-friendly, and built to support real business growth.",
      altseo: "best website design and development services in nashik",
    },
    {
      name: "From Visibility to Conversions: 360-Degree Digital Marketing | Brand and Beeyond",
      thumbnail: "/images/360marketing.png",
      slug: "best-360-degree-marketing-agency-nashik",
      blogpara:
        " In today’s competitive digital landscape, visibility alone is not enough. Many businesses appear online but still struggle to generate quality leads.",
      altseo: "360 degree marketing agency in nashik",
    },
    {
      name: "How a Well-Developed Website Improves Your SEO and Google Ranking",
      thumbnail: "/images/seo.jpg",
      slug: "best-seo-marketing-agency-in-nashik",
      blogpara:
        " At Brand and Beeyond, we have seen firsthand how businesses start  ranking better simply by fixing their website structure, speed, and design.",
      altseo: "seo marketing agency in nashik",
    },
    {
      name: "Custom Website vs Ready-Made Templates: What’s Best for Your Business?",
      thumbnail: "/images/stratacarebg.png",
      slug: "custom-website-design-company-in-nashik",
      blogpara:
        " Choosing the right website development company is more than a technical decision it’s an emotional investment in the future of your brand. Backed by two years of immersive experience and a portfolio that spans across real estate, hospitality, MSMEs, clinics, startups, and more, we help businesses brand smart, grow fast, and lead with meaning.",
      altseo: "strategic branding in nashik",
    },
    {
      name: "How to Choose the Right Website Development Agency in Nashik & Mumbai",
      thumbnail: "/images/fairytale.png",
      slug: "best-website-development-agencies-mumbai",
      blogpara:
        " Choosing the right website development company is more than a technical decision it’s an emotional investment in the future of your brand. Backed by two years of immersive experience and a portfolio that spans across real estate, hospitality, MSMEs, clinics, startups, and more, we help businesses brand smart, grow fast, and lead with meaning.",
      altseo: "strategic branding in nashik",
    },
    {
      name: "Why Your Business Needs Strategic Branding in 2025",
      thumbnail: "/images/strategic_branding.png",
      slug: "why_your_business_needs_strategic_branding",
      blogpara:
        "  We are not just another branding agency in India. We are a strategic growth partner that builds brands from the inside out—brands that resonate, convert, and sustain. Backed by two years of immersive experience and a portfolio that spans across real estate, hospitality, MSMEs, clinics, startups, and more, we help businesses brand smart, grow fast, and lead with meaning.",
      altseo: "strategic branding in nashik",
    },
    {
      name: "Why Your Business Needs a Strategic Website in 2025",
      thumbnail: "/images/website-design.jpg",
      slug: "why-your-business-needs-strategic-website",
      blogpara:
        " Step into 2025, and you’ll notice one undeniable truth: your website is no longer a “good-to-have,” it’s your digital heartbeat. In a world where attention spans are shrinking and customer choices are multiplying, a website is not just a showcase of your business—it’s the soul of your brand online.",
      altseo: "website design company in nashik",
    },
    {
      name: "The Evolution of Logo Design: Trends to Know in 2025",
      thumbnail: "/images/logodesign.jpg",
      slug: "best-logo-design-trends",
      blogpara:
        " A logo is not just a visual. It is the spirit of a brand, the mark that leaves a memory long after someone has seen it. ",
      altseo: "logo design company in nashik",
    },
  ];

  return (
    <>
      <HexCanvas title={"Blogs"} />

      <section className="printmediapage">
        <div className="container">
          {blogs.map((blg) => (
            <div className="row mt-5" key={blg.slug}>
              <div className="col-lg-6">
                <img
                  src={blg.thumbnail}
                  className="img-fluid object-fit-cover w-100"
                  style={{ maxHeight: "350px" }}
                  alt={blg.altseo}
                />
              </div>
              <div className="col-lg-6">
                <Link className="nav-link" to={`/${blg.slug}`}>
                  <h2 className="foliohead-sm" style={{ color: "#fff" }}>
                    {blg.name}
                  </h2>
                  <div className="blog-para text-white">
                    <p>{blg.blogpara}</p>
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Blogs;
