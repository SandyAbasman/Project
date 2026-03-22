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
      className={`flex h-auto w-full flex-col justify-start gap-4 md:flex-row md:items-start md:justify-between md:gap-0 md:px-4 ${className ?? ""}`}
    >
      <div
        className={`flex w-full min-w-0 flex-shrink-0 flex-col items-start gap-[2px] md:w-fit md:max-w-[60%] ${titleBlockClassName ?? ""}`}
      >
      
      
        <h2
          className={`text-Semi-bold-Title-Large text-primary-10 ${titleClassName ?? ""}`.trim()}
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
