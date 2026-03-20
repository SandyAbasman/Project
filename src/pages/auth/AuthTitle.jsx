import Logo from "../../assets/UwaLogo.png";

const AuthTitle = ({ title, subTitle }) => {
  return (
    <div className="flex h-auto w-full flex-col items-center justify-start gap-3">
      <img
        src={Logo}
        alt="Uwa"
        className="mx-auto h-8 w-auto object-contain sm:h-9 md:h-10"
      />
      <div className="flex h-auto w-full flex-col items-center justify-start text-center">
        <h2 className="text-center text-[1.125rem] font-semibold leading-[1.4375rem] text-primary-20">
          {title}
        </h2>
        <p className="text-Regular-Body-Medium text-neutral-50">{subTitle}</p>
      </div>
    </div>
  );
};

export default AuthTitle;
