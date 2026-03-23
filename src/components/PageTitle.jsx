import { Children } from "react";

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
      className={`flex h-auto  w-full flex-row items-start justify-between gap-x-3 gap-y-2 md:items-center md:gap-0 ${className ?? ""}`}
    >
      <div
        className={`flex min-w-0 flex-1 flex-col items-start gap-[2px] self-start md:max-w-[60%] md:flex-none md:w-fit ${titleBlockClassName ?? ""}`}
      >
      
      
        <h2
          className={`text-Semi-bold-Title-Large text-primary-10 ${titleClassName ?? ""}`.trim()}
        >
          {tittle}
        </h2>


        {((subTitle != null && subTitle !== "") || number != null) && (
          <p
            className={`flex flex-wrap items-baseline gap-x-2 text-wrap text-Regular-Body-Small text-neutral-40 md:w-fit md:text-nowrap md:text-Regular-Body-Large ${subTitleClassName ?? ""}`}
          >
            {subTitle != null && subTitle !== "" ? (
              <span>{subTitle}</span>
            ) : null}
            {number != null && number !== "" ? (
              <span className="text-Semi-bold-Body-Medium text-primary-40">
                {number}
              </span>
            ) : null}
          </p>
        )}
      </div>
      {Children.count(children) > 0 ? (
        <div className="flex shrink-0 items-start self-start">{children}</div>
      ) : null}
    </div>
  );
};

export default PageTitle;
