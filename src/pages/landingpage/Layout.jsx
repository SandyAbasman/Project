/* eslint-disable react/prop-types */

const Layout = ({ children, className, ...rest }) => {
  return (
    <div
      {...rest}
      className={` ${className} || h-auto w-full px-[1rem] lg:px-[4rem]`}
    >
      {children}
    </div>
  );
};

export default Layout;
