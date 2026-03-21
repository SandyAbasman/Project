/* eslint-disable react/prop-types */

const baseStyles =
  "inline-flex items-center justify-center gap-[0.2rem] text-nowrap font-medium transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 md:gap-[0.625rem]";

const variantStyles = {
  primary: [
    "rounded-[6.25rem] bg-primary-40 px-[1rem] py-[0.375rem] text-Medium-Body-Small text-OnPrimaryColor",
    "hover:border hover:border-primary-40 hover:bg-primary-20 active:bg-primary-30",
    "md:py-[0.75rem] md:text-Medium-Body-Large lg:py-[0.625rem] lg:hover:text-OnPrimaryColor",
  ].join(" "),
  /** Matches primary interaction: same transition; neutral surface shifts into primary-tinted hover */
  outline: [
    "rounded-[6.25rem] border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40",
    "hover:border-primary-40 hover:bg-primary-98 hover:text-primary-10",
    "active:bg-primary-90 disabled:cursor-not-allowed",
  ].join(" "),
};

const Button = ({
  children,
  className = "",
  variant = "primary",
  ...rest
}) => {
  const v = variantStyles[variant] ?? variantStyles.primary;
  return (
    <button {...rest} className={`${baseStyles} ${v} ${className}`.trim()}>
      {children}
    </button>
  );
};

export default Button;
