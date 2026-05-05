import { useGetEmployeeNotificationsQuery } from "../redux/employeeSlice";
import Button from "./Button";
// import Search from "./Search";
import { Link } from "react-router";
import { useEmployeeTour } from "./tour/useEmployeeTour";
import { employeeTourDataAttrs } from "./tour/tour-targets";

const EmployeeUpperLayout = () => {
  const { data: notificationData } = useGetEmployeeNotificationsQuery();
  const { replayTour } = useEmployeeTour();
  return (
    <div className="hidden h-auto w-full flex-row items-center justify-end self-stretch rounded-sm py-[1rem] md:flex">
      {/* search bar */}
      {/* <div className="md:w-2/3">
        <Search />
      </div> */}

      <div className="flex h-auto flex-row items-center justify-center gap-[1.5rem]">
        <button
          type="button"
          onClick={replayTour}
          className="whitespace-nowrap rounded-[6.25rem] px-3 py-2 text-Medium-Body-Large text-primary-40 underline-offset-2 transition-colors hover:bg-primary-98 hover:underline md:px-4 md:py-[0.375rem]"
        >
          Take a tour
        </button>
        <Link
          to={"/employee/searchjobs"}
          data-tour={employeeTourDataAttrs.findJobsCta}
        >
          <Button
            variant="outline"
            className="group flex gap-[0.62rem] !bg-transparent !py-3 !text-Medium-Body-Large hover:!bg-primary-40 hover:!text-white md:!py-[0.375rem]"
          >
            <img
              src="/images/search.svg"
              className="transition duration-200 group-hover:brightness-0 group-hover:invert"
            />
            Find Jobs
          </Button>
        </Link>

        <div>
          <Link
            to={"/employee/blog"}
            className="inline-flex cursor-pointer items-center rounded-[6.25rem] px-3 py-2 text-Medium-Body-Large text-primary-10 transition-colors hover:bg-primary-40 hover:text-white md:px-4 md:py-[0.375rem]"
          >
            Blog
          </Link>
        </div>

        <div className="relative h-fit w-fit cursor-pointer">
          <Link
            to={"/employee/notification"}
            data-tour={employeeTourDataAttrs.notificationsBell}
            className="relative inline-flex"
            aria-label="Notifications"
          >
            <img src="/images/bell.svg" alt="" className="h-[1.5rem] w-[1.55563rem]" />
            <span className="absolute -right-[7px] -top-[4px] flex h-[0.9375rem] w-[0.97225rem] flex-shrink-0 flex-col items-center justify-center rounded-[6.25rem] bg-accent-60 p-[0.625rem] text-center text-Medium-Body-Small text-white">
              {notificationData?.unread_count}
            </span>
          </Link>
          {/* notification count */}
        </div>
      </div>
    </div>
  );
};

export default EmployeeUpperLayout;
