/* eslint-disable react/prop-types */

const PageTitle = ({
  tittle,
  subTitle,
  children,
  titleClassName,
  subTitleClassName,
  number,
  className,
  titleBlockClassName,
}) => {
  return (
    <div
      className={`flex h-auto w-full flex-col justify-start gap-4 md:flex-row md:items-center md:justify-between md:gap-0 md:px-4 ${className ?? ""}`}
    >
      <div
        className={`item-start flex w-full min-w-0 flex-shrink-0 flex-col gap-[0.5rem] md:w-fit md:max-w-[60%] md:gap-[0.6875rem] ${titleBlockClassName ?? ""}`}
      >
      
      
        <h2
          className={` ${titleClassName} text-Semi-bold-Headline-Small text-primary-10 md:text-Semi-bold-Headline-Medium`}
        >
          {tittle}
        </h2>


        {((subTitle != null && subTitle !== "") || number != null) && (
          <p
            className={`text-wrap text-Regular-Body-Small text-neutral-40 md:w-fit md:text-nowrap md:text-Regular-Body-Large ${subTitleClassName ?? ""}`}
          >
            {subTitle}
            <span className="text-Semi-bold-Body-Medium text-primary-40">
              {number}
            </span>
          </p>
        )}
      </div>
      {children}
    </div>
  );
};

export default PageTitle;
