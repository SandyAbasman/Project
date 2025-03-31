/* eslint-disable react/prop-types */
const Button = ({ children, className, ...rest }) => {
  return (
    <button
      {...rest}
      // hover:bg-primary-10
      className={` ${className} || " items-center justify-center gap-[0.2rem] text-nowrap rounded-[6.25rem] bg-primary-40 px-[1rem] py-[0.375rem] text-Medium-Body-Small font-medium text-OnPrimaryColor hover:border-primary-40 hover:bg-primary-20 md:gap-[0.625rem] md:py-[0.75rem] md:text-Medium-Body-Large lg:py-[0.625rem] lg:hover:text-OnPrimaryColor`}
    >
      {children}
    </button>
  );
};

export default Button;
