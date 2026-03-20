/* eslint-disable react/prop-types */

/**
 * shellClassName — full-width strip (backgrounds, borders, positioning)
 * className — padded content area (horizontal padding is always applied here)
 */
const Layout = ({
  children,
  shellClassName = "",
  className = "",
  constrainContent = true,
  ...rest
}) => {
  return (
    <div {...rest} className={`w-full min-w-0 ${shellClassName}`}>
      <div
        className={`h-auto w-full min-w-0 ${
          constrainContent
            ? "min-[1866px]:mx-auto min-[1866px]:max-w-[2000px]"
            : ""
        } px-4 sm:px-5 md:px-6 lg:px-16 xl:px-20 2xl:px-[6.5rem] min-[1866px]:px-6 min-[2200px]:px-10 min-[2560px]:px-14 min-[3200px]:px-20 ${className}`}
      >
        {children}
      </div>
    </div>
  );
};

export default Layout;
