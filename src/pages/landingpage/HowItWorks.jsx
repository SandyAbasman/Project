/* eslint-disable react/prop-types */
import Layout from "./Layout";
import Title from "./Title";
import userplusicon from "../../assets/UserPlusicon.svg";
import fileTexticon from "../../assets/FileTexticon.svg";
import users2icon from "../../assets/Users2icon.svg";

const HowItWorksCard = ({ icon, title, subTitle }) => (
  <div className="flex h-auto w-full cursor-pointer flex-col items-center gap-[1.5rem] rounded-[1rem] border border-primary-30 bg-white p-[3rem] transition-all lg:h-[20.1875rem] lg:w-1/3 lg:gap-[2.6875rem] lg:duration-700 lg:hover:shadow-2xl lg:hover:shadow-primary-0/20">
    <div className="flex h-[4.25rem] w-[4.25rem] items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-50 p-[0.625rem]">
      <img className="h-fit w-fit" src={icon} alt="icon" />
    </div>

    <div className="flex flex-col items-center gap-[0.5rem] self-stretch">
      <h3 className="text-[1.75rem] font-semibold leading-[2.25rem] text-neutral-10">
        {title}
      </h3>
      <p className="text-center text-[1rem] font-normal leading-[1.5rem] tracking-[0.03125rem] text-neutral-40">
        {subTitle}
      </p>
    </div>
  </div>
);

function HowItWorks() {
  return (
    <Layout className="my-[3rem] flex flex-col items-center justify-center gap-[3rem] self-stretch bg-white lg:my-[0rem] lg:gap-[3.75rem] lg:py-[4rem]">
      <Title title1="How It" title2="Works" />
      <div className="flex h-auto w-full flex-col flex-wrap content-center items-center justify-between gap-[2rem] lg:flex-row lg:flex-nowrap lg:items-center lg:justify-between lg:gap-[2.37rem]">
        <HowItWorksCard
          icon={userplusicon}
          title="Create an Account"
          subTitle="Sign up as an employer or job seeker to start your journey."
        />
        <HowItWorksCard
          icon={fileTexticon}
          title="Post or Apply"
          subTitle="Employers can post job openings while job seekers apply to roles that fit their skills."
        />
        <HowItWorksCard
          icon={users2icon}
          title="Admin Coordination"
          subTitle="Our admin ensures the best talent is shortlisted for employers."
        />
      </div>
    </Layout>
  );
}

export default HowItWorks;
