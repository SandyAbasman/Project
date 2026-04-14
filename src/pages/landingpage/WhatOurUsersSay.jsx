/* eslint-disable react/prop-types */
import Layout from "./Layout";
import Title from "./Title";
import bottomLeftCircleIcon from "../../assets/bottomLeftCircleIcon.svg";
import topRightCircleIcon from "../../assets/top-right-circleIcon.svg";
import thunderstormicon from "../../assets/thunderstormicon.svg";
import UserAvatar from "../../assets/UserAvatar.png";
import testimonialAvatar2 from "/images/candidatephoto.svg";
import testimonialAvatar3 from "/images/avatar.svg";
import threeStarsIcon from "../../assets/three-starsIcon.svg";
import towerIcon from "../../assets/towerIcon.svg";

const WhatOurUsersSayCard = ({
  className,
  textColor,
  icon,
  text,
  avatar,
  name,
  occupation,
  occupationColor,
  nameColor,
}) => (
  <div
    className={` ${className} || flex w-full min-w-0 flex-col items-start gap-[1rem] rounded-[1.5rem] bg-primary-40 px-4 py-5 sm:px-6 sm:py-6 lg:h-auto lg:w-1/3 lg:px-[2rem] lg:py-[2rem]`}
  >
    <img src={icon} alt="icon" />

    <p
      className={`text-Regular-Body-Medium lg:text-Regular-Body-Large ${textColor}`}
    >
      {text}
    </p>

    <div className="flex h-auto w-full flex-row items-center justify-start gap-[1rem]">
      <div className="shrink-0">
        <img
          src={avatar}
          alt={name ? `Photo of ${name}` : ""}
          className="h-10 w-10 rounded-full object-cover sm:h-12 sm:w-12"
        />
      </div>

      <div>
        <h3 className={`text-Medium-Title-Medium ${nameColor}`}>{name}</h3>
        <p
          className={`text-Regular-Body-Medium lg:text-Regular-Body-Large ${occupationColor} `}
        >
          {occupation}
        </p>
      </div>
    </div>
  </div>
);

const WhatOurUsersSay = () => {
  return (
    <div
      id="testimonial"
      className="relative my-[3rem] w-full min-w-0 lg:mb-0 lg:mt-16"
    >
      <img
        className="absolute bottom-0 left-0 z-0"
        src={bottomLeftCircleIcon}
        alt="bottom-left-icon"
      />
      <img
        className="absolute right-0 top-0 z-0 h-[4.75rem] w-[4.25rem] lg:h-[12.9375rem] lg:w-[11.9375rem]"
        src={topRightCircleIcon}
        alt="top-right-circle icon"
      />
      <Layout className="relative z-10 flex flex-col gap-[3rem] pb-[2rem] pt-[4rem] lg:gap-16 lg:py-16">
      <div className="flex h-auto w-full flex-row items-center justify-center">
        <Title title1="What Our" title2="Users" title3="Say" />
      </div>

      <div className="z-10 flex h-auto w-full flex-col items-start justify-center gap-[1.5rem] self-stretch lg:z-0 lg:flex-row lg:items-center lg:justify-start lg:gap-[2.38rem]">
        <WhatOurUsersSayCard
          icon={thunderstormicon}
          text={`Joining this platform was the best career decision I've made. Within a
      week, I secured a project that perfectly matched my expertise. It's
      seamless and reliable!`}
          avatar={UserAvatar}
          name=" Abigail Okoro"
          occupation="Civil Engineer"
          textColor="text-[#fff]"
          nameColor="text-[#ffff]"
          occupationColor="text-primary-80"
        />
        <WhatOurUsersSayCard
          className="border border-primary-40 bg-white"
          icon={threeStarsIcon}
          text={`I’ve always struggled to find steady work, but this platform connected me with multiple jobs in my area. It’s easy to use and has changed my life`}
          avatar={testimonialAvatar2}
          name="Emeka Nnamdi"
          occupation="Carpenter"
          textColor="text-[#1C1C1C]"
          nameColor="text-[#1C1C1C]"
          occupationColor="text-neutral-40"
        />
        <WhatOurUsersSayCard
          icon={towerIcon}
          text={`We needed a reliable platform to find skilled workers for our construction sites. This app delivered exceptional candidates every time. Highly recommended!`}
          avatar={testimonialAvatar3}
          name="Ahmed Musa"
          occupation="HR, Superior Structures Ltd"
          textColor="text-[#fff]"
          nameColor="text-[#ffff]"
          occupationColor="text-primary-80"
        />
      </div>
      </Layout>
    </div>
  );
};

export default WhatOurUsersSay;
