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
      className={`flex h-[8.625rem] w-full flex-row items-center justify-between rounded-[0.5rem] p-[1rem] md:w-auto ${bg}`}
    >
      <div className="flex flex-shrink-0 flex-col gap-[0.625rem]">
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
        className={`flex size-10 items-center justify-center rounded-full ${iconColor}`}
      >
        <img src={icon} alt={`${title} icon`} />
      </div>
    </div>
  );
};
