const AuthTitle = ({ title, subTitle }) => {
  return (
    <div className="flex h-auto w-full flex-col items-center justify-start">
      <p className="text-center text-[2rem] font-medium leading-[150%] text-primary-10">
        Uwa
      </p>
      {/* <img src={uwaLogo} alt="uwalogo" /> */}
      <div className="flex h-auto w-full flex-col items-center justify-start text-center">
        <h2 className="text-center text-Semi-bold-Title-Large text-primary-20">
          {title}
        </h2>
        <p className="text-Regular-Body-Large text-neutral-50">{subTitle}</p>
      </div>
    </div>
  );
};

export default AuthTitle;
