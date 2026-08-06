/* eslint-disable react/prop-types */
import Layout from "./Layout";
import Title from "./Title";
import userplusicon from "../../assets/UserPlusicon.svg";
import fileTexticon from "../../assets/FileTexticon.svg";
import users2icon from "../../assets/Users2icon.svg";

const HowItWorksCard = ({ icon, title, subTitle }) => (
  <div className="flex h-auto w-full cursor-pointer flex-col items-start gap-4 rounded-[1rem] border border-primary-30 bg-white p-5 transition-all sm:gap-[1.5rem] sm:p-6 md:p-8 md:h-[20.1875rem] md:w-1/3 md:gap-[2.6875rem] md:p-[3rem] md:duration-700 md:hover:shadow-2xl md:hover:shadow-primary-0/20">
    <div className="flex h-[4.25rem] w-[4.25rem] items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-50 p-[0.625rem]">
      <img
        className="h-fit w-fit"
        src={icon}
        alt="icon"
        loading="lazy"
        decoding="async"
      />
    </div>

    <div className="flex flex-col items-start gap-[0.5rem] self-stretch text-left">
      <h3 className="text-Semi-bold-Title-Large text-neutral-10">
        {title}
      </h3>
      <p className="text-left text-Regular-Body-Medium text-neutral-40">
        {subTitle}
      </p>
    </div>
  </div>
);

function HowItWorks() {
  return (
    <Layout
      shellClassName="bg-white md:mt-16"
      className="my-[3rem] flex flex-col items-center justify-center gap-[3rem] self-stretch md:my-0 md:gap-16 md:py-16"
    >
      <Title title1="How It" title2="Works" />
      <div className="flex h-auto w-full flex-col flex-wrap content-center items-center justify-between gap-[2rem] md:flex-row md:flex-nowrap md:items-center md:justify-between md:gap-[2.37rem]">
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
