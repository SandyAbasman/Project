/* eslint-disable react/prop-types */
const EmptyState = ({
  title,
  subTitle,
  img,
  description,
  subDescription,
  children,
}) => {
  return (
    <div className="flex h-auto w-full flex-col items-center justify-start gap-[1rem]">
      <div className="flex h-full w-full flex-col items-center justify-start gap-[0.5rem] text-center">
        <h2 className="text-center text-Semi-bold-Headline-Large text-primary-10">
          {title}
        </h2>
        <p className="text-center text-Regular-Body-Large text-neutral-40">
          {subTitle}
        </p>
      </div>

      <div className="flex flex-shrink-0 flex-col content-center items-center justify-start gap-[0.5rem] rounded-[1rem] border-neutral-80 bg-white p-[4rem]">
        <img src={img} className="h-[10.625rem] w-[10.625rem]" />

        <div className="flex flex-col items-center gap-[1rem] self-stretch">
          <h2 className="text-center text-Semi-bold-Headline-Small text-neutral-20">
            {description}
          </h2>
          <p className="w-full text-center text-Regular-Body-Large text-neutral-40 md:w-1/2">
            {subDescription}
          </p>

          {children}
        </div>
      </div>
    </div>
  );
};

export default EmptyState;
