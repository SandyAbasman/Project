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
      className={`flex w-full min-h-[138px] flex-row items-center justify-between rounded-[0.5rem] p-4 md:min-h-0 md:h-[8.625rem] md:w-auto md:p-[1rem] ${bg}`}
    >
      <div className="flex flex-shrink-0 flex-col gap-1 md:gap-[0.625rem]">
        <p
          className={`text-nowrap text-Medium-Body-Small ${titleColor ? titleColor : "text-primary-10"} md:text-Medium-Body-Medium`}
        >
          {title}
        </p>
        <p className={`${numberColor} text-Semi-bold-Body-Large`}>{number}</p>
        <p className="text-Medium-Body-Small text-[#474545]">
          <span className={`${percentColor}`}>{percent} </span> vs last month
        </p>
      </div>

      <div
        className={`flex size-9 shrink-0 items-center justify-center rounded-full md:size-10 ${iconColor}`}
      >
        {typeof icon === "string" ? (
          <img src={icon} alt={`${title} icon`} className="h-4 w-4 object-contain md:h-5 md:w-5" />
        ) : (
          <span className="flex items-center justify-center [&>svg]:size-4 [&>svg]:text-white md:[&>svg]:size-5">
            {icon}
          </span>
        )}
      </div>
    </div>
  );
};
