import { Plus } from "lucide-react";
import Button from "./Button";
import Search from "./Search";
import { Link } from "react-router";
import { useGetNotificationQuery } from "../redux/employerSlice";

const Upperlayout = () => {
  const { data: notificationData } = useGetNotificationQuery();

  return (
    <div className="hidden h-auto w-full flex-row items-center justify-between self-stretch bg-white p-[1rem] md:flex">
      {/* search bar */}
      <div className="w-2/3">
        <Search placeholder={"Search"} />
      </div>

      <div className="flex h-auto w-1/3 flex-row items-center justify-center gap-[1.5rem]">
        <Link to={"/employer/createjobs"}>
          <Button className="flex gap-[0.62rem] border border-primary-40 bg-white text-primary-40">
            <Plus />
            Post a Job
          </Button>
        </Link>

        <div>
          <Link
            to={"/employer/blog"}
            className="cursor-pointer text-Medium-Body-Large text-primary-10 hover:underline"
          >
            Blog
          </Link>
        </div>

        <div className="relative h-fit w-fit cursor-pointer">
          <img src="/images/bell.svg" className="h-[1.5rem] w-[1.55563rem]" />
          <span className="absolute -right-[7px] -top-[4px] flex h-[0.9375rem] w-[0.97225rem] flex-shrink-0 flex-col items-center justify-center rounded-[6.25rem] bg-accent-60 p-[0.625rem] text-center text-Medium-Body-Small text-white">
            {notificationData?.unread_count}
          </span>
          {/* notification count */}
        </div>
      </div>
    </div>
  );
};

export default Upperlayout;
