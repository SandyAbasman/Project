import React from 'react'
export const DashboardCard = ({
    bg,
    title,
    number,
    percent,
    icon,
    numberColor,
    percentColor,
    iconColor
}) => {
    return (


        <div
            className={`flex h-[8.625rem] w-[15.0625rem] flex-row items-center justify-between rounded-[0.5rem] p-[1rem] ${bg}`}
        >
            <div className="flex w-2/3 flex-shrink-0 flex-col gap-[0.625rem]">
                <p className="text-Medium-Body-Medium text-primary-10">{title}</p>
                <p className={`${numberColor} text-[1.5rem] font-bold leading-normal`}>
                    {number}
                </p>
                <p className="text-[0.875rem] font-normal leading-normal text-[#474545]">
                    <span className={`${percentColor}`}>{percent} </span> vs last month
                </p>
            </div>

            <div className={`flex items-center justify-center size-12 rounded-full ${iconColor}`}>
                <img src={icon} alt={`${title} icon`} />
            </div>
        </div>
    );
}