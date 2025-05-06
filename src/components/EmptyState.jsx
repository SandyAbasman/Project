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
    <div className="flex h-auto w-full flex-col gap-[2rem]">
      <div className="gap-[0.5rem]text-center flex h-auto w-full flex-col items-center justify-start">
        <h2 className="text-center text-Semi-bold-Headline-Large text-primary-10">
          {title}
        </h2>
        <p className="text-center text-Regular-Body-Large text-neutral-40">
          {subTitle}
        </p>
      </div>

      <div className="flex flex-col w-full content-center items-center justify-start gap-[0.5rem] rounded-lg border-neutral-80 bg-white p-[4rem] shadow-md">
        <img src={img} className="h-[10.625rem] w-[10.625rem]" />

        <div className="flex w-full flex-col items-center gap-[1rem] self-stretch">
          <h2 className="text-center text-Semi-bold-Headline-Small text-neutral-20">
            {description}
          </h2>
          <p className="w-full text-center text-Regular-Body-Large text-neutral-40">
            {subDescription}
          </p>

          {children}
        </div>
      </div>
    </div>
  );
};

export default EmptyState;
