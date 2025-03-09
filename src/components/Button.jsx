/* eslint-disable react/prop-types */
const Button = ({ children, className, ...rest }) => {
  return (
    <button
      {...rest}
      // hover:bg-primary-10
      className={` ${className} || "text-1rem flex items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-40 px-[1.5rem] py-[0.75rem] font-medium text-OnPrimaryColor hover:bg-primary-20 lg:py-[0.625rem] lg:hover:text-OnPrimaryColor`}
    >
      {children}
    </button>
  );
};

export default Button;
