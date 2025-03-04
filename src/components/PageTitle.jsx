/* eslint-disable react/prop-types */

const PageTitle = ({ tittle, subTitle, children }) => {
  return (
    <div className="flex h-auto w-full flex-row items-center justify-between">
      <div className="item-start flex flex-shrink-0 flex-col gap-[0.6875rem]">
        <h2 className="text-Semi-bold-Headline-Medium text-primary-10">
          {tittle}
        </h2>
        <p className="text-Regular-Body-Large text-neutral-40">{subTitle}</p>
      </div>

      {children}
    </div>
  );
};

export default PageTitle;
