import Button from "../../components/Button";
// import heroimage from "../../assets/heroimage.png";
import Layout from "../landingpage/Layout";
import suitcaseIcon from "../../assets/SuitcaseIcon.svg";
import { useNavigate } from "react-router";
import { Briefcase, Send } from "lucide-react";

const LeftHero = () => {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-[calc(100dvh-5rem)] w-full shrink-0 flex-col items-center justify-center gap-[4rem] text-center md:min-h-0 md:w-1/2 md:items-start md:justify-between md:gap-0 md:pt-24 md:text-left">
      <div className="flex h-auto w-full shrink-0 flex-col items-center gap-[4rem] md:items-start md:gap-[3.75rem]">
        <div className="flex h-auto w-full flex-col items-center gap-[1.5rem] self-stretch md:items-start">
          <h1 className="text-center text-[1.875rem] font-bold leading-[2.25rem] -tracking-[0.0125rem] text-primary-40 sm:text-[2.25rem] sm:leading-[2.75rem] md:text-left md:text-[4.5rem] md:leading-[5rem]">
            Build Your
            <span className="font-[Sofia] font-normal text-[#0F172A]">
              Future
            </span>
            <br /> in <span className="text-accent-40">Construction</span>
          </h1>
          <p className="text-center text-Regular-Body-Large text-neutral-60 md:text-left">
            Join a platform that connects skilled professionals with top
            employers. <br /> Browse the latest job openings or post jobs to
            find the perfect match.
          </p>
        </div>

        <div className="flex h-auto w-full flex-col items-center justify-start gap-[0.5rem] md:w-[80%] md:flex-row md:justify-start md:gap-3">
          <Button
            onClick={() => navigate("/login")}
            className="flex min-h-[2.75rem] w-full flex-row font-semibold text-Semi-bold-Title-Medium text-OnPrimaryColor sm:min-h-[3rem] md:text-Semi-bold-Title-Large md:hover:bg-opacity-90"
          >
            Find Jobs
            <img
              src={suitcaseIcon}
              className="hidden md:block"
              alt="SuitcaseIcon"
              loading="eager"
              decoding="async"
            />
            <Briefcase className="block h-[1.25rem] w-[1.25rem] px-[0.1rem] md:hidden" />
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate("/login")}
            className="group max-md:!h-auto max-md:!min-h-[2.75rem] sm:max-md:!min-h-[3rem] md:!h-[3.5rem] w-full max-w-[16rem] max-md:!max-w-none sm:max-md:!w-full md:w-[16rem] shrink-0 max-md:!px-4 max-md:!py-[0.375rem] md:!px-6 md:!py-3 !gap-[0.625rem] text-Semi-bold-Title-Medium !font-semibold hover:!bg-primary-40 hover:!text-white"
          >
            Post A Job
            <Send
              className="h-[1.25rem] w-[1.25rem] shrink-0 !text-primary-40 transition-colors group-hover:!text-white"
              aria-hidden
            />
          </Button>
        </div>
      </div>

      <div className="flex h-auto w-full flex-row items-start justify-center gap-4 sm:gap-6 md:hidden">
        <div className="flex h-[6.25rem] w-[6.75rem] shrink-0 flex-col items-center justify-center gap-[0.38rem]">
          <h2 className="text-center text-Bold-Headline-Medium text-[#404259]">
            10k+
          </h2>
          <p className="text-center text-Regular-Title-Medium text-[#474545]">
            Jobs Posted
          </p>
        </div>
        <div className="flex h-[6.25rem] w-[6.75rem] shrink-0 flex-col items-center justify-center gap-[0.38rem]">
          <h2 className="text-center text-Bold-Display-Small text-[#404259]">
            95%
          </h2>
          <p className="text-center text-Regular-Title-Medium text-[#474545]">
            Job Success
          </p>
        </div>
        <div className="flex h-[6.25rem] w-[6.75rem] shrink-0 flex-col items-center justify-center gap-[0.38rem]">
          <h2 className="text-center text-Bold-Headline-Medium text-[#404259]">
            50k+
          </h2>
          <p className="text-nowrap text-center text-Regular-Title-Medium text-[#474545]">
            Active Workers
          </p>
        </div>
      </div>
    </div>
  );
};

const RightHero = () => {
  return (
    <div
      className="hidden h-[920px] w-full shrink-0 overflow-hidden md:-mt-3 md:flex md:w-1/2 md:basis-1/2"
      aria-hidden
    >
      <picture className="h-full w-full">
        <source srcSet="/images/hero-main.webp" type="image/webp" />
        <img
          src="/images/hero-main.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
          loading="lazy"
          decoding="async"
          width={1600}
          height={2134}
        />
      </picture>
    </div>
  );
};

const Hero = () => {
  return (
    <Layout
      id="home"
      shellClassName="mt-0 mb-[4rem] md:my-0"
      className="md:pb-0 md:pr-0 md:pt-0 xl:pr-0 2xl:pr-0"
    >
      <div className="flex h-auto w-full flex-col items-center justify-center md:flex-row md:items-stretch md:justify-between">
        <LeftHero />
        <RightHero />
      </div>
    </Layout>
  );
};

export default Hero;
