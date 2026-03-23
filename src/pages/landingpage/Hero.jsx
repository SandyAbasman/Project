import Button from "../../components/Button";
// import heroimage from "../../assets/heroimage.png";
import Layout from "../landingpage/Layout";
import suitcaseIcon from "../../assets/SuitcaseIcon.svg";
import { useNavigate } from "react-router";
import { Briefcase, Send } from "lucide-react";

const LeftHero = () => {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-[calc(100dvh-5rem)] w-full shrink-0 flex-col items-center justify-center gap-[4rem] text-center lg:min-h-0 lg:w-1/2 lg:items-start lg:justify-between lg:gap-0 lg:pt-24 lg:text-left">
      <div className="flex h-auto w-full shrink-0 flex-col items-center gap-[4rem] lg:items-start lg:gap-[3.75rem]">
        <div className="flex h-auto w-full flex-col items-center gap-[1.5rem] self-stretch lg:items-start">
          <h1 className="text-center text-[1.875rem] font-bold leading-[2.25rem] -tracking-[0.0125rem] text-primary-40 sm:text-[2.25rem] sm:leading-[2.75rem] md:text-[2.75rem] md:leading-[3.25rem] lg:text-left lg:text-[4.5rem] lg:leading-[5rem]">
            Build Your
            <span className="font-[Sofia] font-normal text-[#0F172A]">
              Future
            </span>
            <br /> in <span className="text-accent-40">Construction</span>
          </h1>
          <p className="text-center text-Regular-Body-Large text-neutral-60 lg:text-left">
            Join a platform that connects skilled professionals with top
            employers. <br /> Browse the latest job openings or post jobs to
            find the perfect match.
          </p>
        </div>

        <div className="flex h-auto w-full flex-col items-center justify-start gap-[0.5rem] lg:w-[80%] lg:flex-row lg:justify-start lg:gap-3">
          <Button
            onClick={() => navigate("/login")}
            className="flex min-h-[2.75rem] w-full flex-row font-semibold text-Semi-bold-Title-Medium text-OnPrimaryColor sm:min-h-[3rem] lg:text-Semi-bold-Title-Large lg:hover:bg-opacity-90"
          >
            Find Jobs
            <img
              src={suitcaseIcon}
              className="hidden md:block"
              alt="SuitcaseIcon"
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

      <div className="flex h-auto w-full flex-row items-start justify-center gap-4 sm:gap-6 lg:hidden">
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
      className="hidden shrink-0 flex-col justify-end bg-[url('/heroimage.png')] bg-cover bg-center lg:-mt-3 lg:flex w-[717px] h-[920px] max-w-full max-h-full"
      aria-hidden
    ></div>
  );
};

const Hero = () => {
  return (
    <Layout
      id="home"
      shellClassName="mt-0 mb-[4rem] lg:my-0"
      className="lg:pb-0 lg:pr-0 lg:pt-0 xl:pr-0 2xl:pr-0"
    >
      <div className="flex h-auto w-full flex-col items-center justify-center lg:flex-row lg:items-stretch lg:justify-between">
        <LeftHero />
        <RightHero />
      </div>
    </Layout>
  );
};

export default Hero;
