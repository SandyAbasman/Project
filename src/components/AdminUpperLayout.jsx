// import Search from "./Search";
import { Link } from "react-router";
import { useGetAdminNotificationsQuery } from "../redux/adminSlice";
import { useAdminTour } from "./tour/useAdminTour";
import { adminTourDataAttrs } from "./tour/tour-targets";

const AdminUpperLayout = () => {
  const { data: notificationData } = useGetAdminNotificationsQuery();
  const { replayTour } = useAdminTour();

  return (
    <div className="hidden h-auto w-full flex-row items-center justify-end self-stretch rounded-sm py-[1rem] md:flex">
      <div className="flex h-auto flex-row items-center justify-center gap-[1.5rem]">
        <button
          type="button"
          onClick={replayTour}
          className="whitespace-nowrap rounded-[6.25rem] px-3 py-2 text-Medium-Body-Large text-primary-40 underline-offset-2 transition-colors hover:bg-primary-98 hover:underline md:px-4 md:py-[0.375rem]"
        >
          Take a tour
        </button>
        <div>
          <Link
            to={"/admin/blogpreview"}
            data-tour={adminTourDataAttrs.blogPreviewCta}
            className="inline-flex cursor-pointer items-center rounded-[6.25rem] px-3 py-2 text-Medium-Body-Large text-primary-10 transition-colors hover:bg-primary-40 hover:text-white md:px-4 md:py-[0.375rem]"
          >
            Blog Preview
          </Link>
        </div>

        <div className="relative h-fit w-fit cursor-pointer">
          <Link to={"/admin/notification"} data-tour={adminTourDataAttrs.notificationsBell}>
            <img src="/images/bell.svg" className="h-[1.5rem] w-[1.55563rem]" />
            <span className="absolute -right-[7px] -top-[4px] flex h-[0.9375rem] w-[0.97225rem] flex-shrink-0 flex-col items-center justify-center rounded-[6.25rem] bg-accent-60 p-[0.625rem] text-center text-Medium-Body-Small text-white">
              {notificationData?.unread_count}
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminUpperLayout;
