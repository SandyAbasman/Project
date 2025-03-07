import About from "./About";
import ContactUs from "./ContactUs";
import DiscoverJobs from "./DiscoverJobs";
import DiscoverNewJobs from "./DiscoverNewJobs";
import Footer from "./Footer";
import Header from "./Header";
import Hero from "./Hero";
import HowItWorks from "./HowItWorks";
import Insights from "./Insights";
import WhatOurUsersSay from "./WhatOurUsersSay";
import MobileNavbar from "./MobileNavbar";

function LandingPage() {
  return (
    <div className="flex h-auto w-full flex-col pt-[1rem] lg:gap-0 lg:py-0">
      <Header />
      <MobileNavbar/>
      <Hero />
      <DiscoverNewJobs />
      <About />
      <HowItWorks />
      <DiscoverJobs />
      <WhatOurUsersSay />
      <Insights />
      <ContactUs />
      <Footer />
    </div>
  );
}

export default LandingPage;
