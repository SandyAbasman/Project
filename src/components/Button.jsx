/* eslint-disable react/prop-types */

const baseStyles =
  "inline-flex items-center justify-center gap-[0.2rem] text-nowrap font-medium transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 md:gap-[0.625rem]";

const variantStyles = {
  primary: [
    "box-border rounded-[6.25rem] border border-transparent bg-primary-40 px-[1rem] py-[0.375rem] text-Medium-Body-Small text-OnPrimaryColor",
    "hover:border-primary-40 hover:bg-primary-20 active:bg-primary-30",
    "md:py-[0.75rem] md:text-Medium-Body-Large lg:py-[0.625rem] lg:hover:text-OnPrimaryColor",
  ].join(" "),
  /** Inline border (below) + Tailwind stroke so the outline stays visible across preflight / utility order. */
  outline: [
    "box-border rounded-[6.25rem] border border-solid border-[#466804] bg-white px-4 py-2 text-Medium-Body-Small text-primary-40",
    "hover:bg-primary-98 hover:text-primary-10 hover:border-[#466804]",
    "active:bg-primary-90 active:border-[#466804] disabled:cursor-not-allowed",
  ].join(" "),
};

const OUTLINE_BORDER = {
  boxSizing: "border-box",
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: "#466804",
};

const Button = ({
  children,
  className = "",
  variant = "primary",
  style,
  ...rest
}) => {
  const v = variantStyles[variant] ?? variantStyles.primary;
  const outlineStyle = variant === "outline" ? OUTLINE_BORDER : undefined;

  return (
    <button
      {...rest}
      style={outlineStyle ? { ...outlineStyle, ...style } : style}
      className={`${baseStyles} ${v} ${className}`.trim()}
    >
      {children}
    </button>
  );
};

export default Button;
