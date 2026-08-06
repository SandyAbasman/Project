import Layout from "./Layout";
import CopyrightIcon from "../../assets/CopyrightIcon.svg";
import facebookIcon from "../../assets/FacebookLogo.svg";
import instagramIcon from "../../assets/InstagramLogo.svg";
import linkedinIcon from "../../assets/LinkedinLogo.svg";
import twitterIcon from "../../assets/TwitterLogo.svg";

const TopFooter = () => (
  <div className="flex h-auto w-full flex-col content-start items-start justify-between gap-[3rem] self-stretch lg:flex-row lg:gap-[0]">
    <div className="flex w-full min-w-0 flex-col items-start gap-[1rem] lg:w-[30%]">
      <h1 className="text-Semi-bold-Headline-Small">Uwa</h1>
      <p className="w-full min-w-0 text-pretty text-Regular-Body-Medium text-[#B3B4B5] lg:max-w-[min(100%,18rem)] lg:text-Regular-Body-Large xl:max-w-[min(100%,20rem)] 2xl:max-w-[min(100%,22rem)]">
        Building the future of construction hiring
      </p>
    </div>

    <div className="flex h-auto w-full flex-row items-start justify-around lg:w-[50%]">
      <div className="item-start flex w-[60%] flex-col gap-[1rem] lg:w-[60%]">
        <h2 className="text-Semi-bold-Headline-Small">Quick Links</h2>
        <ul className="flex w-full cursor-pointer flex-col items-start gap-[1.25rem] text-Regular-Title-Medium">
          <a href="#home" className="hover:text-[#B3B4B5]">
            Home
          </a>
          <a href="#about" className="hover:text-[#B3B4B5]">
            About Us
          </a>
          <a href="/login" className="hover:text-[#B3B4B5]">
            Find Jobs
          </a>
          <a href="/login" className="hover:text-[#B3B4B5]">
            Post a Job
          </a>
        </ul>
      </div>

      <div className="flex w-[40%] flex-col gap-[1rem] lg:w-[40%] lg:items-start">
        <h2 className="text-Semi-bold-Headline-Small">Resources</h2>
        <ul className="flex w-full cursor-pointer flex-col items-start gap-[1.25rem] text-Regular-Title-Medium lg:items-start">
          <a href="/login" className="hover:text-[#B3B4B5]">
            Support
          </a>
          <a href="/privacy-policy" className="hover:text-[#B3B4B5]">
            Privacy Policy
          </a>
          <a href="/terms-and-conditions" className="hover:text-[#B3B4B5]">
            Terms and Conditions
          </a>
          <a href="#contact" className="hover:text-[#B3B4B5]">
            Contact
          </a>
        </ul>
      </div>
    </div>

    <div className="item-start flex w-full flex-col gap-[1rem] lg:w-[20%] lg:items-end">
      <h2 className="text-Semi-bold-Headline-Small">Follow Us</h2>
      <ul className="flex w-[7.0625rem] cursor-pointer flex-col items-start gap-[1.25rem] text-Regular-Title-Medium">
        <li>
          <img
            src={linkedinIcon}
            alt="linkedIn"
            loading="lazy"
            decoding="async"
          />
        </li>
        <li>
          <img
            src={twitterIcon}
            alt="twitter"
            loading="lazy"
            decoding="async"
          />
        </li>
        <li>
          <img
            src={facebookIcon}
            alt="facebook"
            loading="lazy"
            decoding="async"
          />
        </li>
        <li>
          <img
            src={instagramIcon}
            alt="instagram"
            loading="lazy"
            decoding="async"
          />
        </li>
      </ul>
    </div>
  </div>
);
const BottomFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
  <div className="flex h-auto w-full flex-col justify-center border-t border-primary-60/50">
    <div className="flex flex-row items-center justify-center gap-[0.88rem] pt-[2rem]">
      <img
        src={CopyrightIcon}
        alt="copyright"
        loading="lazy"
        decoding="async"
      />
      <p className="text-Regular-Body-Large text-primary-80">
        {currentYear} Uwa. All Rights Reserved
      </p>
    </div>
  </div>
  );
};

const Footer = () => {
  return (
    <Layout
      shellClassName="z-10 bg-primary-40 text-primary-100 lg:mt-0"
      className="flex flex-col gap-[3rem] p-[2rem] lg:items-center lg:justify-center lg:self-stretch lg:pt-16 lg:pb-16"
    >
      <TopFooter />
      <BottomFooter />
    </Layout>
  );
};

export default Footer;
