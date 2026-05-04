import { useEffect } from "react";
import About from "./About";
import ContactUs from "./ContactUs";
import DiscoverJobs from "./DiscoverJobs";
import DiscoverNewJobs from "./DiscoverNewJobs";
import Footer from "./Footer";
import Header from "./Header";
import Hero from "./Hero";
import HowItWorks from "./HowItWorks";
import Insights from "./Insights";
import LandingFaq from "./LandingFaq";
import WhatOurUsersSay from "./WhatOurUsersSay";
import MobileNavbar from "./MobileNavbar";
import CookieConsentBanner from "./CookieConsentBanner";
import { useGetLandingPageJobsMutation } from "../../redux/authSlice";

function LandingPage() {
  const [fetchLandingJobs, { data: landingJobs }] =
    useGetLandingPageJobsMutation();

  useEffect(() => {
    fetchLandingJobs(0).catch(() => {});
  }, [fetchLandingJobs]);

  const discoverCarouselVisible =
    Array.isArray(landingJobs) && landingJobs.length >= 2;

  return (
    <div className="flex min-h-0 w-full min-w-0 flex-col overflow-x-hidden pt-20 md:gap-0 md:pt-24">
      <Header />
      <MobileNavbar/>
      <Hero />
      <DiscoverNewJobs jobs={landingJobs} />
      <About overlapAfterDiscoverCarousel={discoverCarouselVisible} />
      <HowItWorks />
      <DiscoverJobs />
      <WhatOurUsersSay />
      <Insights />
      <ContactUs />
      <LandingFaq />
      <Footer />
      <CookieConsentBanner />
    </div>
  );
}

export default LandingPage;
