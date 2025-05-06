import Button from "../../components/Button";
// import heroimage from "../../assets/heroimage.png";
import Layout from "../landingpage/Layout";
import suitcaseIcon from "../../assets/SuitcaseIcon.svg";
import paperPlaneRightIcon from "../../assets/PaperPlaneRightIcon.svg";
import { useNavigate } from "react-router";
import { Briefcase } from "lucide-react";

const LeftHero = () => {
  const navigate = useNavigate();
  return (
    <div className="flex h-auto w-full shrink-0 flex-col items-center justify-start gap-[4rem] text-center lg:w-1/2 lg:items-start lg:justify-between lg:gap-0 lg:text-left">
      <div className="flex h-auto w-full shrink-0 flex-col items-center gap-[4rem] lg:items-start lg:gap-[3.75rem]">
        <div className="flex h-auto w-full flex-col items-start gap-[1.5rem] self-stretch">
          <h1 className="text-[3rem] font-bold leading-[3.5rem] -tracking-[0.0125rem] text-primary-40 lg:text-[4.5rem] lg:leading-[5rem]">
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
            className="flex-rowfont-semibold flex w-full text-Semi-bold-Title-Medium text-OnPrimaryColor lg:text-Semi-bold-Title-Large lg:hover:bg-opacity-90"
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
            onClick={() => navigate("/login")}
            className="flex w-full flex-row border border-primary-40 bg-white text-Semi-bold-Title-Medium text-primary-40 lg:hover:text-white"
          >
            Post A Job
            <img src={paperPlaneRightIcon} alt="SuitcaseIcon" />
          </Button>
        </div>
      </div>

      <div className="flex h-auto w-full flex-row items-start justify-between lg:hidden">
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
    <div className="hidden h-[36.73963rem] w-[34.9375rem] flex-col justify-start bg-[url('/heroimage.png')] bg-cover lg:flex lg:items-end"></div>
  );
};

const Hero = () => {
  return (
    <Layout
      id="home"
      className="my-[4rem] lg:my-[0rem] lg:pb-0 lg:pr-0 lg:pt-0"
    >
      <div className="flex h-auto w-full flex-col items-center justify-center lg:flex-row lg:items-center lg:justify-between">
        <LeftHero />
        <RightHero />
      </div>
    </Layout>
  );
};

export default Hero;
