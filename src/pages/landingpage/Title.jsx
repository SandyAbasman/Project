/* eslint-disable react/prop-types */

function Title({ title1, title2, title3, subTitle, className, children }) {
  return (
    <div
      className={`${className} || item-center flex h-auto w-full flex-col gap-[0.25rem] self-stretch text-center lg:gap-[1.5rem]`}
    >
      <h2 className="text-center text-Semi-bold-Headline-Large text-primary-40 sm:text-Semi-bold-Display-Medium lg:text-Semi-bold-Display-Large">
        {title1} <span className="text-accent-60">{title2}</span>{" "}
        <span> {title3}</span>
      </h2>

      <p className="mx-auto max-w-[65ch] text-center text-Regular-Body-Medium sm:text-Regular-Body-Large lg:text-Regular-Body-Large">
        {subTitle} {children}
      </p>
    </div>
  );
}

export default Title;
