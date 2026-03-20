export const DashboardCard = ({
  bg,
  title,
  number,
  percent,
  icon,
  numberColor,
  percentColor,
  iconColor,
  titleColor,
}) => {
  return (
    <div
      className={`flex w-full min-h-[150px] flex-row items-center justify-between rounded-[0.5rem] p-4 md:min-h-0 md:h-[9.25rem] md:w-auto md:p-[1.25rem] ${bg}`}
    >
      <div className="flex min-w-0 flex-shrink-0 flex-col gap-1.5 md:gap-2">
        <p
          className={`text-nowrap text-Semi-bold-Title-Small ${titleColor ? titleColor : "text-primary-10"} md:text-Semi-bold-Title-Medium`}
        >
          {title}
        </p>
        <p className={`${numberColor} text-Semi-bold-Title-Medium md:text-Semi-bold-Title-Large`}>
          {number}
        </p>
        <p className="text-Medium-Body-Medium text-[#474545]">
          <span className={`${percentColor}`}>{percent} </span> vs last month
        </p>
      </div>

      <div
        className={`flex size-14 shrink-0 items-center justify-center rounded-full md:size-16 ${iconColor}`}
      >
        {typeof icon === "string" ? (
          <img
            src={icon}
            alt={`${title} icon`}
            className="h-7 w-7 object-contain md:h-9 md:w-9"
          />
        ) : (
          <span className="flex items-center justify-center [&>svg]:size-7 [&>svg]:text-white md:[&>svg]:size-9">
            {icon}
          </span>
        )}
      </div>
    </div>
  );
};
