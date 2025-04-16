/* eslint-disable react/prop-types */

const PageTitle = ({ tittle, subTitle, children, titleClassName }) => {
  return (
    <div className="flex h-auto w-full flex-col md:flex-row gap-4 md:gap-0 justify-start md:items-center md:justify-between">
      <div className="item-start flex w-[60%] flex-shrink-0 flex-col gap-[0.5rem] md:w-fit md:gap-[0.6875rem]">
        <h2
          className={` ${titleClassName} text-Semi-bold-Title-Large text-primary-10`}
        >
          {tittle}
        </h2>
        <p className="text-wrap text-Regular-Body-Small text-neutral-40 md:w-fit md:text-nowrap md:text-Regular-Body-Large">
          {subTitle}
        </p>
      </div>
      {children}
    </div>
  );
};

export default PageTitle;
