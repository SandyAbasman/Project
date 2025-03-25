import Search from "../../components/Search";
import { DashboardCard } from "../employer/DashboardCard";

const AdminDashboard = () => {
  return (
    <div className="flex h-full w-full flex-col gap-[1rem]">
      <div className="hidden h-auto w-full flex-col items-start justify-between self-stretch bg-white p-[1rem] md:flex md:flex-row md:items-center">
        {/* Search bar */}
        <div className="lg:w-2/3">
          <Search />
        </div>

        <div className="mt-4 flex h-auto flex-col items-center justify-center gap-[1.5rem] md:mt-0 md:flex-row md:justify-end lg:w-1/3">
          <div>
            <p className="text-Medium-Body-Large text-primary-10">Blog</p>
          </div>

          <div className="relative h-fit w-fit">
            <img
              src="/images/bell.svg"
              alt="Notifications"
              className="h-[1.5rem] w-[1.55563rem]"
            />
            <span className="absolute -right-[7px] -top-[4px] flex h-[0.9375rem] w-[0.97225rem] flex-shrink-0 flex-col items-center justify-center rounded-[6.25rem] bg-accent-60 p-[0.625rem] text-center text-Medium-Body-Small text-white">
              0
            </span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex w-full flex-col items-center justify-between gap-[1rem] self-stretch md:flex-row">
        <DashboardCard
          bg="bg-[#DDE7C7]"
          title="Active Jobs"
          number="45"
          percent="+13%"
          icon="/images/dashboardsuitcase.svg"
          numberColor="text-[#466804]"
          percentColor="text-[#007128]"
          iconColor="bg-primary-40"
        />
        <DashboardCard
          bg="bg-[#D7E6E6]"
          title="Pending Approvals"
          number="500k"
          percent="+22%"
          icon="/images/trade.png"
          numberColor="text-[#3B6768]"
          percentColor="text-[#007128]"
          iconColor="bg-secondary-50"
        />
        <DashboardCard
          bg="bg-[#FFD8B9]"
          title="Ongoing Projects"
          number="5"
          percent="+5%"
          icon="/images/warning.png"
          numberColor="text-[#CA5200]"
          percentColor="text-[#007128]"
          iconColor="bg-accent-30"
        />
        <DashboardCard
          bg="bg-[#C6ECCF]"
          title="Disputed Payments"
          number="0"
          percent="0%"
          icon="/images/danger.png"
          numberColor="text-[#008C3C]"
          percentColor="text-[#E52A25]"
          iconColor="bg-success-30"
        />
      </div>

      {/*  Stats component here */}

      <div className="flex w-full flex-col gap-[1rem]">
        <div className="flex w-full items-center justify-between">
          <h3 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">
            Recent Applications
          </h3>
          <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
            View All
          </p>
        </div>
        {/* applications */}
        <div className="flex flex-col gap-[1rem]">
          <Applications />
          <Applications />
          <Applications />
          <Applications />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

const Applications = () => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-col gap-[0.25rem]">
        <h3 className="text-Semi-bold-Title-Small text-neutral-20 md:text-Semi-bold-Title-Medium">
          Site Engineer
        </h3>
        <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
          Buildpro Solutions
        </p>
      </div>

      <div className="flex items-center gap-[0.5rem]">
        <button className="w-[5.625rem] rounded-[6.25rem] bg-primary-40 px-[1.5rem] py-[0.375rem] text-white md:w-[7.8125rem]">
          Accept
        </button>
        <button className="w-[5.625rem] rounded-[6.25rem] border border-error-50 bg-white px-[1.5rem] py-[0.375rem] text-error-50 md:w-[7.8125rem]">
          Reject
        </button>
      </div>
    </div>
  );
};
