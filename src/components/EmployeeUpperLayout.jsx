import { useGetEmployeeNotificationsQuery } from "../redux/employeeSlice";
import Button from "./Button";
import Search from "./Search";
import { Link } from "react-router";

const EmployeeUpperLayout = () => {
  const { data: notificationData } = useGetEmployeeNotificationsQuery();
  return (
    <div className="h-auto w-full flex-row items-center justify-between self-stretch bg-white p-[1rem] md:flex">
      {/* search bar */}
      <div className="md:w-2/3">
        <Search />
      </div>

      <div className="flex h-auto md:w-1/3 flex-row items-center justify-center gap-[1.5rem] mt-5 md:mt-0">
        <Link to={"/employee/searchjobs"}>
          <Button className="flex gap-[0.62rem] !py-3 !text-Medium-Body-Large md:!py-[0.375rem] border border-primary-40 bg-white text-primary-40">
            <img src="/images/search.svg" />
            Find Jobs
          </Button>
        </Link>

        <div>
          <Link
            to={"/employee/blog"}
            className="cursor-pointer text-Medium-Body-Large text-primary-10 hover:underline"
          >
            Blog
          </Link>
        </div>

        <div className="relative h-fit w-fit cursor-pointer">
          <Link to={"/employee/notification"}>
            <img src="/images/bell.svg" className="h-[1.5rem] w-[1.55563rem]" />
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
