import Layout from "./Layout";
import CopyrightIcon from "../../assets/CopyrightIcon.svg";
import facebookIcon from "../../assets/FacebookLogo.svg";
import instagramIcon from "../../assets/InstagramLogo.svg";
import linkedinIcon from "../../assets/LinkedinLogo.svg";
import twitterIcon from "../../assets/TwitterLogo.svg";

const TopFooter = () => (
  <div className="flex h-auto w-full flex-col content-start items-start justify-between gap-[3rem] self-stretch lg:flex-row lg:gap-[0]">
    <div className="flex w-full flex-col items-start gap-[1rem] lg:w-[30%]">
      <h1 className="text-Semi-bold-Headline-Small">Uwa</h1>
      <p className="text-Regular-Body-Medium text-[#B3B4B5] lg:text-Regular-Body-Large">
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
          <img src={linkedinIcon} alt="linkedIn" />
        </li>
        <li>
          <img src={twitterIcon} alt="twitter" />
        </li>
        <li>
          <img src={facebookIcon} alt="facebook" />
        </li>
        <li>
          <img src={instagramIcon} alt="instagram" />
        </li>
      </ul>
    </div>
  </div>
);
const BottomFooter = () => (
  <div className="flex h-auto w-full flex-col justify-center border-t-2 border-primary-60">
    <div className="flex flex-row items-center justify-center gap-[0.88rem] border-t-[0.0625rem] border-primary-60 pt-[2rem]">
      <img src={CopyrightIcon} alt="copyright" />
      <p className="text-Regular-Body-Large text-primary-80">
        2024 Uwa. All Rights Reserved
      </p>
    </div>
  </div>
);

const Footer = () => {
  return (
    <Layout className="z-10 flex flex-col gap-[3rem] bg-primary-40 p-[2rem] text-primary-100 lg:items-center lg:justify-center lg:self-stretch lg:py-[3rem]">
      <TopFooter />
      <BottomFooter />
    </Layout>
  );
};

export default Footer;
