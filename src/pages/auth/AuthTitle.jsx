/* eslint-disable react/prop-types */
// import uwaLogo from "../../assets/UwaLogo.png";

const AuthTitle = ({ title, subTitle }) => {
  return (
    <div className="flex h-auto w-full flex-col items-center justify-start gap-[0.1rem]">
      <p className="text-center text-[2rem] font-medium leading-[150%] text-primary-10">
        Uwa
      </p>
      {/* <img src={uwaLogo} alt="uwalogo" /> */}
      <div className="flex h-auto w-full flex-col items-center justify-start gap-[0.1rem] text-center">
        <h2 className="text-center text-[1.5rem] font-semibold leading-[2.375rem] text-primary-20">
          {title}
        </h2>
        <p className="text-[1rem] font-normal leading-[1.5rem] text-neutral-50">
          {subTitle}
        </p>
      </div>
    </div>
  );
};

export default AuthTitle;
