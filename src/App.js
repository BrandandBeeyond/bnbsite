import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Header from "./components/header/Header";
import ReactGA from "react-ga4";
import Footer from "./components/footer/Footer";
import "./App.css";
import AOS from "aos";
import "aos/dist/aos.css";
import Home from "./pages/Home";
import { Route, Routes, useLocation } from "react-router-dom";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";
import LogoDesign from "./pages/Services/LogoDesign";
import WebsiteDesign from "./pages/Services/WebsiteDesign";
import SocialMedia from "./pages/Services/SocialMedia";
import Googlemybusiness from "./pages/Services/Googlemybusiness";
import PrintMediadesigns from "./pages/Services/PrintMediadesigns";
import ScrollSmoother from "gsap/ScrollSmoother";
import gsap from "gsap";
import Sidebar from "./components/header/Sidebar";
import Blogs from "./pages/Blogs";
import ScrollTrigger from "gsap/ScrollTrigger";
import StrategicBrandingBlog from "./pages/Blogs/why_your_business_needs_strategic_branding";
import ThankYou from "./pages/ThankYou";
import WebsiteMarketing from "./pages/Blogs/why-your-business-needs-strategic-website";
import LogoMarketing from "./pages/Blogs/best-logo-design-trends";
import WebsiteDevNashikMumbaiBlog from "./pages/Blogs/how-to-choose-right-website-agency-in-nashik";
import CustomVSreadymadeTemp from "./pages/Blogs/custom-website-development";
import WebsiteSEOImpactBlog from "./pages/Blogs/best-seo-marketing-agency-in-nashik";
import Marketing360AgencyNashik from "./pages/Blogs/best-360-degree-marketing-agency-nashik";
import BestDigitalMarketingAgencyNashik from "./pages/Blogs/best-digital-marketing-agency-in-nashik";
import RightDigitalMarketingStrategyBusinessGrowth from "./pages/Blogs/right-digital-marketing-strategy-business-growth";
import BestWebsiteDesignAndDevelopmentServicesNashik from "./pages/Blogs/best-website-design-and-development-services-in-nashik";
import SocialMediaMarketingNashik from "./pages/Blogs/social-media-marketing-agency-in-nashik";
import WhyBrandAndBeeyondTopDigitalMarketingAgencyNashik from "./pages/Blogs/why-brand-and-beeyond-is-top-digital-marketing-agency-in-nashik";
import WhyCustomCrmSoftwareEssentialForYourBusiness2026 from "./pages/Blogs/why-custom-crm-software-is-essential-for-your-business-in-2026";
import BestWebsiteDesignCompanyInNashik from "./pages/Blogs/best-website-design-company-in-nashik";
import WhyCustomCrmSoftwareIsMandatoryForYourBusinessIn2026 from "./pages/Blogs/why-custom-crm-software-is-mandatory-for-your-business-in-2026";
import BestSocialMediaMarketingAgencyInNashik from "./pages/Blogs/best-social-media-marketing-agency-in-nashik";
import HowSocialMediaCanIncreaseYourSales from "./pages/Blogs/how-social-media-can-increase-your-sales";
import WhyDigitalGrowthIsEssentialForYourBusiness from "./pages/Blogs/why-digital-growth-is-essential-for-your-business";
import SoftwareDevelopment from "./pages/SoftwareDevelopment";
import PostingEveryDayNoLeads from "./pages/Blogs/posting-everyday-getting-no-leads";
import AIChangingMarketingHumanCreativity from "./pages/Blogs/ai-changing-marketing-human-creativity";
import BrandSeriesBlog from "./pages/Blogs/BrandSeriesBlog";
import { brandSeriesPosts } from "./pages/Blogs/brandSeriesPosts";
import WebsiteAboutFaqPolicyPages from "./pages/Blogs/website-about-faq-policy-pages-importance";
import WebsiteContentStrategyBeforeDesign from "./pages/Blogs/website-content-strategy-before-design";
import WebsiteDesignedForGoogleNotHumans from "./pages/Blogs/website-designed-for-google-not-humans";
import BestWebsiteAndWebDevelopmentCompanyNashik from "./pages/Blogs/best-website-and-web-development-company-in-nashik";
import BestBrandingAgencyAndMarketingCompanyNashik from "./pages/Blogs/best-branding-agency-and-marketing-company-in-nashik";
import HowToGetMyBusinessOnFirstPageOfGoogleInNashik from "./pages/Blogs/how-to-get-my-business-on-first-page-of-google-in-nashik";
import WhichCompanyProvidesCompleteDigitalMarketingServicesForBusinesses from "./pages/Blogs/which-company-provides-complete-digital-marketing-services-for-businesses";
import HowCanIGetMoreEnquiriesThroughMyBusinessWebsite from "./pages/Blogs/how-can-i-get-more-enquiries-through-my-business-website";
import HowHotelsAndResortsCanGetMoreDirectBookings from "./pages/Blogs/how-hotels-and-resorts-can-get-more-direct-bookings";
import HowMuchDoesAWebsiteCostInNashik from "./pages/Blogs/how-much-does-a-website-cost-in-nashik";
import DigitalMarketingBudgetForSmallBusinessInNashik from "./pages/Blogs/digital-marketing-budget-for-small-business-in-nashik";
import GoogleAdsVsSeoWhichIsBetterForLeadsInNashik from "./pages/Blogs/google-ads-vs-seo-which-is-better-for-leads-in-nashik";
import ChoosingAWebsiteDesigningCompanyInNashik from "./pages/Blogs/choosing-a-website-designing-company-in-nashik";
import TurningWebsiteVisitorsIntoRealCustomers from "./pages/Blogs/turning-website-visitors-into-real-customers";
import WhyBlogsAreImportantForBusinessWebsitesInNashik from "./pages/Blogs/why-blogs-are-important-for-business-websites-in-nashik";
import HowToPlanADigitalMarketingBudgetForASmallBusiness from "./pages/Blogs/how-to-plan-a-digital-marketing-budget-for-a-small-business";
import HowGoogleReviewsBringMoreCustomersForLocalBusinesses from "./pages/Blogs/how-google-reviews-bring-more-customers-for-local-businesses";
import WhatsAppForBusinessTurnChatsIntoCustomers from "./pages/Blogs/whatsapp-for-business-turn-chats-into-customers";
import HowMuchDoesSeoCostInNashik from "./pages/Blogs/how-much-does-seo-cost-in-nashik";
import WhyYourAdsNeedALandingPage from "./pages/Blogs/why-your-ads-need-a-landing-page";
import PrintMediaDesignInNashikWhyPrintStillWorks from "./pages/Blogs/print-media-design-in-nashik-why-print-still-works";
import BeeyondLikesSocialMediaMarketingThatBringsLeads from "./pages/Blogs/beeyond-likes-social-media-marketing-that-brings-leads";
import WhichDigitalMarketingServiceDoesYourBusinessNeedFirst from "./pages/Blogs/which-digital-marketing-service-does-your-business-need-first";
import NashikSimhasthaKumbh2027DigitalMarketingForLocalBusinesses from "./pages/Blogs/nashik-simhastha-kumbh-2027-digital-marketing-for-local-businesses";
import DigitalMarketingPlan2027ChecklistForNashikBusinesses from "./pages/Blogs/digital-marketing-plan-2027-checklist-for-nashik-businesses";
import WhyIsMyWebsiteSlowCausesAndFixes from "./pages/Blogs/why-is-my-website-slow-causes-and-fixes";
import HowToChooseADigitalMarketingAgencyInNashikQuestionsToAsk from "./pages/Blogs/how-to-choose-a-digital-marketing-agency-in-nashik-questions-to-ask";
import HowMuchDoesSocialMediaMarketingCostInNashik from "./pages/Blogs/how-much-does-social-media-marketing-cost-in-nashik";
import HowMuchDoesLogoDesignCostInNashik from "./pages/Blogs/how-much-does-logo-design-cost-in-nashik";
import SignsYourWebsiteNeedsARedesign from "./pages/Blogs/signs-your-website-needs-a-redesign";
import WhyChooseBrandAndBeeyondDigitalMarketingPartner from "./pages/Blogs/why-choose-brand-and-beeyond-digital-marketing-partner";
import BrandAndBeeyondGenerateMoreOnlineLeads from "./pages/Blogs/brand-and-beeyond-generate-more-online-leads";
import BrandAndBeeyondGuideToGoogleFirstPageRanking from "./pages/Blogs/brand-and-beeyond-guide-to-google-first-page-ranking";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const App = () => {
  const TRACKING_ID = "G-8TTH8GV3LY";
  const location = useLocation();
  const smoothRef = useRef(null);
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  useEffect(() => {
    ReactGA.initialize(TRACKING_ID);
  }, []);

  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: location.pathname });
  }, [location]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [location.key]);

  useEffect(() => {
    AOS.init({
      once: true,
      duration: 700,
      easing: "ease-out-cubic",
    });

    const handleLoad = () => AOS.refresh();
    window.addEventListener("load", handleLoad);

    return () => window.removeEventListener("load", handleLoad);
  }, []);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;

    if (!wrapper || !content) return;

    if (!smoothRef.current) {
      smoothRef.current = ScrollSmoother.create({
        wrapper,
        content,
        smooth: 0.8,
        effects: true,
      });
    } else {
      smoothRef.current.scrollTo(0, false);
    }
  }, [location.key]);

  const hideHeaderFooter = location.pathname === "/thank-you";

  return (
    <>
      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
      <div id="smooth-wrapper" ref={wrapperRef}>
        <div id="smooth-content" ref={contentRef}>
          <main className="overflow-x-hidden">
            {!hideHeaderFooter && <Header toggleSidebar={toggleSidebar} />}
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/logodesign" element={<LogoDesign />} />
              <Route path="/websitedesign" element={<WebsiteDesign />} />
              <Route path="/socialmedia" element={<SocialMedia />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/best-website-and-web-development-company-in-nashik" element={<BestWebsiteAndWebDevelopmentCompanyNashik />} />
              <Route path="/best-branding-agency-and-marketing-company-in-nashik" element={<BestBrandingAgencyAndMarketingCompanyNashik />} />
              <Route path="/how-to-get-my-business-on-first-page-of-google-in-nashik" element={<HowToGetMyBusinessOnFirstPageOfGoogleInNashik />} />
              <Route path="/which-company-provides-complete-digital-marketing-services-for-businesses" element={<WhichCompanyProvidesCompleteDigitalMarketingServicesForBusinesses />} />
              <Route path="/how-can-i-get-more-enquiries-through-my-business-website" element={<HowCanIGetMoreEnquiriesThroughMyBusinessWebsite />} />
              <Route path="/how-hotels-and-resorts-can-get-more-direct-bookings" element={<HowHotelsAndResortsCanGetMoreDirectBookings />}/>
              <Route path="/how-much-does-a-website-cost-in-nashik" element={<HowMuchDoesAWebsiteCostInNashik />}/>
              <Route path="/digital-marketing-budget-for-small-business-in-nashik" element={<DigitalMarketingBudgetForSmallBusinessInNashik />} />
              <Route path="/google-ads-vs-seo-which-is-better-for-leads-in-nashik" element={<GoogleAdsVsSeoWhichIsBetterForLeadsInNashik />} />
              <Route path="/choosing-a-website-designing-company-in-nashik" element={<ChoosingAWebsiteDesigningCompanyInNashik />} />
              <Route path="/turning-website-visitors-into-real-customers" element={<TurningWebsiteVisitorsIntoRealCustomers />} />
              <Route path="/why-blogs-are-important-for-business-websites-in-nashik" element={<WhyBlogsAreImportantForBusinessWebsitesInNashik />} />
              <Route path="/how-to-plan-a-digital-marketing-budget-for-a-small-business" element={<HowToPlanADigitalMarketingBudgetForASmallBusiness />} />
              <Route path="/how-google-reviews-bring-more-customers-for-local-businesses" element={<HowGoogleReviewsBringMoreCustomersForLocalBusinesses />} />
              <Route path="/whatsapp-for-business-turn-chats-into-customers" element={<WhatsAppForBusinessTurnChatsIntoCustomers />} />
              <Route path="/how-much-does-seo-cost-in-nashik" element={<HowMuchDoesSeoCostInNashik />} />
              <Route path="/why-your-ads-need-a-landing-page" element={<WhyYourAdsNeedALandingPage />} />
              <Route path="/print-media-design-in-nashik-why-print-still-works" element={<PrintMediaDesignInNashikWhyPrintStillWorks />} />
              <Route path="/beeyond-likes-social-media-marketing-that-brings-leads" element={<BeeyondLikesSocialMediaMarketingThatBringsLeads />} />
              <Route path="/which-digital-marketing-service-does-your-business-need-first" element={<WhichDigitalMarketingServiceDoesYourBusinessNeedFirst />} />
              <Route path="/nashik-simhastha-kumbh-2027-digital-marketing-for-local-businesses" element={<NashikSimhasthaKumbh2027DigitalMarketingForLocalBusinesses />} />
              <Route path="/digital-marketing-plan-2027-checklist-for-nashik-businesses" element={<DigitalMarketingPlan2027ChecklistForNashikBusinesses />} />
              <Route path="/why-is-my-website-slow-causes-and-fixes" element={<WhyIsMyWebsiteSlowCausesAndFixes />} />
              <Route path="/how-to-choose-a-digital-marketing-agency-in-nashik-questions-to-ask" element={<HowToChooseADigitalMarketingAgencyInNashikQuestionsToAsk />} />
              <Route path="/how-much-does-social-media-marketing-cost-in-nashik" element={<HowMuchDoesSocialMediaMarketingCostInNashik />} />
              <Route path="/how-much-does-logo-design-cost-in-nashik" element={<HowMuchDoesLogoDesignCostInNashik />} />
              <Route path="/signs-your-website-needs-a-redesign" element={<SignsYourWebsiteNeedsARedesign />} />
              <Route path="/why-choose-brand-and-beeyond-digital-marketing-partner" element={<WhyChooseBrandAndBeeyondDigitalMarketingPartner />} />
              <Route path="/brand-and-beeyond-generate-more-online-leads" element={<BrandAndBeeyondGenerateMoreOnlineLeads />} />
              <Route path="/brand-and-beeyond-guide-to-google-first-page-ranking" element={<BrandAndBeeyondGuideToGoogleFirstPageRanking />} />
              <Route
                path="/best-website-design-company-in-nashik"
                element={<BestWebsiteDesignCompanyInNashik />}
              />
              <Route
                path="/why-custom-crm-software-is-mandatory-for-your-business-in-2026"
                element={<WhyCustomCrmSoftwareIsMandatoryForYourBusinessIn2026 />}
              />
              <Route
                path="/best-social-media-marketing-agency-in-nashik"
                element={<BestSocialMediaMarketingAgencyInNashik />}
              />
              <Route path="/googlemybusiness" element={<Googlemybusiness />} />
              <Route
                path="/printmediadesigns"
                element={<PrintMediadesigns />}
              />
              <Route
                path="/why_your_business_needs_strategic_branding"
                element={<StrategicBrandingBlog />}
              />
              <Route
                path="/why-your-business-needs-strategic-website"
                element={<WebsiteMarketing />}
              />
              <Route
                path="/best-logo-design-trends"
                element={<LogoMarketing />}
              />
              <Route
                path="/best-website-development-agencies-mumbai"
                element={<WebsiteDevNashikMumbaiBlog />}
              />
              <Route
                path="/custom-website-design-company-in-nashik"
                element={<CustomVSreadymadeTemp />}
              />
              <Route
                path="/best-seo-marketing-agency-in-nashik"
                element={<WebsiteSEOImpactBlog />}
              />
              <Route
                path="/best-360-degree-marketing-agency-nashik"
                element={<Marketing360AgencyNashik />}
              />
              <Route
                path="/best-digital-marketing-agency-in-nashik"
                element={<BestDigitalMarketingAgencyNashik />}
              />
              <Route
                path="/best-website-design-and-development-services-in-nashik"
                element={<BestWebsiteDesignAndDevelopmentServicesNashik />}
              />
              <Route
                path="/right-digital-marketing-strategy-business-growth"
                element={<RightDigitalMarketingStrategyBusinessGrowth />}
              />
              <Route
                path="/social-media-marketing-agency-in-nashik"
                element={<SocialMediaMarketingNashik />}
              />
              <Route
                path="/how-social-media-can-increase-your-sales"
                element={<HowSocialMediaCanIncreaseYourSales />}
              />
              <Route
                path="/why-digital-growth-is-essential-for-your-business"
                element={<WhyDigitalGrowthIsEssentialForYourBusiness />}
              />
              <Route
                path="/why-brand-and-beeyond-is-top-digital-marketing-agency-in-nashik"
                element={<WhyBrandAndBeeyondTopDigitalMarketingAgencyNashik />}
              />
              <Route
                path="/why-custom-crm-software-is-essential-for-your-business-in-2026"
                element={<WhyCustomCrmSoftwareEssentialForYourBusiness2026 />}
              />
              <Route
                path="/best-software-development-services-in-nashik"
                element={<SoftwareDevelopment />}
              />
              <Route
                path="/why-brand-and-beeyond-is-top-digital-marketing-agency-in-nashik"
                element={<WhyBrandAndBeeyondTopDigitalMarketingAgencyNashik />}
              />
              <Route
                path="/posting-every-day-getting-no-leads"
                element={<PostingEveryDayNoLeads />}
              />
              <Route
                path="/ai-changing-marketing-can-it-replace-human-creativity"
                element={<AIChangingMarketingHumanCreativity />}
              />
              <Route path="/website-about-faq-policy-pages-importance" element={<WebsiteAboutFaqPolicyPages />} />
              <Route path="/website-content-strategy-before-design" element={<WebsiteContentStrategyBeforeDesign />} />
              <Route path="/website-designed-for-google-not-humans" element={<WebsiteDesignedForGoogleNotHumans />} />
              {brandSeriesPosts.map((post) => (
                <Route key={post.slug} path={`/${post.slug}`} element={<BrandSeriesBlog post={post} />} />
              ))}
              <Route path="/thank-you" element={<ThankYou />} />
            </Routes>
            {!hideHeaderFooter && <Footer />}
          </main>
        </div>
      </div>
    </>
  );
};

export default App;