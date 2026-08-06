/* eslint-disable react/prop-types */
import Layout from "./Layout";
import usericon from "../../assets/Usersicon.svg";
import shieldicon from "../../assets/Shieldicon.svg";
import clockicon from "../../assets/Clockicon.svg";

const TopAbout = () => (
  <div className="flex h-auto w-full flex-col items-center justify-start gap-[4rem] lg:flex-row lg:items-center lg:justify-between lg:gap-0">
    <div className="h-auto w-full lg:w-1/2 lg:flex-shrink-0 lg:basis-1/2">
      <img
        src="/images/DJI_0404.JPG"
        className="mx-auto h-auto max-h-[min(55vh,21rem)] w-full object-cover sm:max-h-none sm:h-[20.9375rem] lg:h-[39.8125rem]"
        alt=""
        loading="lazy"
        decoding="async"
      />
    </div>

    <div className="flex h-auto w-full flex-col items-center justify-start gap-[1.5rem] pb-0 text-center lg:w-1/2 lg:gap-[1.5rem] lg:text-left">
      <h2 className="text-center text-Bold-Headline-Medium text-primary-10 sm:text-Bold-Display-Small md:text-Bold-Display-Medium lg:text-Bold-Headline-Large">
        About <span className="text-accent-70">Us</span>
      </h2>
      <p className="max-w-[65ch] text-center text-Regular-Body-Medium text-neutral-40 sm:text-Regular-Body-Large lg:text-left">
        At Uwa, we aim to simplify hiring and job seeking in the construction
        industry by offering an innovative platform that brings skilled and
        unskilled workers together with employers. Our mission is to streamline
        the process of finding jobs and hiring talent to build a better future.
      </p>
    </div>
  </div>
);

const AboutCard = ({ icon, title, className, subTitle }) => (
  <div
    className={`${className} || flex min-h-[13.375rem] w-full cursor-pointer flex-col items-start justify-center gap-[1rem] rounded-[1rem] p-4 transition-all duration-700 sm:p-[1.5rem] md:h-[13.375rem] md:w-1/3 md:hover:shadow-2xl md:hover:shadow-primary-0/20`}
  >
    <img src={icon} alt="icon" loading="lazy" decoding="async" />
    <h3 className="text-[1.375rem] font-semibold leading-[1.75rem] text-black">
      {title}
    </h3>
    <p className="text-[1rem] font-normal leading-[1.5rem] tracking-[0.03125rem] text-[#474545]">
      {subTitle}
    </p>
  </div>
);

const DownAbout = () => (
  <div className="flex h-auto w-full flex-col items-center justify-start gap-[0.5rem] self-stretch md:flex-row md:items-center md:justify-center md:gap-[3.5rem]">
    <AboutCard
      icon={usericon}
      className="bg-primary-90"
      title="Skilled Matching"
      subTitle="Connect with the right professionals for your specific needs"
    />
    <AboutCard
      icon={clockicon}
      className="bg-secondary-90"
      title="Quick Hiring"
      subTitle="Streamlined process to get workers on site faster"
    />
    <AboutCard
      icon={shieldicon}
      className="bg-accent-90"
      title="Verified Profiles"
      subTitle="All professionals are thoroughly vetted"
    />
  </div>
);

const About = ({ overlapAfterDiscoverCarousel = false }) => {
  return (
    <Layout
      id="about"
      shellClassName={`relative z-0 bg-[#F3F3F3] ${overlapAfterDiscoverCarousel ? "lg:-mt-[9rem]" : ""}`}
      className={`flex flex-col items-center gap-[4.75rem] py-[2rem] ${overlapAfterDiscoverCarousel ? "lg:pt-[13rem] lg:pb-16" : "lg:py-16"}`}
    >
      <TopAbout />
      <DownAbout />
    </Layout>
  );
};

export default About;
