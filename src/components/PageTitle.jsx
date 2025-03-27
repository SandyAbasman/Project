/* eslint-disable react/prop-types */

const PageTitle = ({ tittle, subTitle, children }) => {
  return (
    <div className="flex h-auto w-full flex-row items-start justify-between md:items-center md:justify-between">
      <div className="item-start flex w-[60%] flex-shrink-0 flex-col gap-[0.5rem] md:w-fit md:gap-[0.6875rem]">
        <h2 className="text-Semi-bold-Title-Small text-primary-10 md:text-Semi-bold-Title-Large">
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
