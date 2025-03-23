import Search from "../../components/Search";
import Button from "../../components/Button";
import { DashboardCard } from "./EmployerDashboard";

const Payment = () => {
  return (
    <div>
      <div className="flex h-auto w-full flex-row items-start justify-between self-stretch bg-white p-[1rem]">
        {/* Search bar */}
        <div className="w-2/3">
          <Search />
        </div>

        <div className="flex h-auto w-1/3 flex-row items-center justify-center gap-[1.5rem]">
          <Button className="flex gap-[0.62rem] border border-primary-40 bg-white text-primary-40">
            <img src="/images/plus.svg" alt="Plus icon" />
            Post a Job
          </Button>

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
      <div className="w-full grid grid-cols-4 gap-20">
        <DashboardCard
          bg="bg-[#DDE7C7]"
          title="Escrow Balance"
          number="2,000,000"
          percent="3%"
          icon="/images/userIcon.svg"
          numberColor="text-[#466804]"
          percentColor="text-[#007128]"
        />
        <DashboardCard
          bg="bg-[#D7E6E6]"
          title="Pending Approvals"
          number="500k"
          percent="+22%"
          icon="/images/eyeIcon.svg"
          numberColor="text-[#3B6768]"
          percentColor="text-[#007128]"
        />
        <DashboardCard
          bg="bg-[#FFD8B9]"
          title="Ongoing Projects"
          number="5"
          percent="+5%"
          icon="/images/fileIcon.svg"
          numberColor="text-[#CA5200]"
          percentColor="text-[#007128]"
        />
        <DashboardCard
          bg="bg-[#C6ECCF]"
          title="Disputed Payments"
          number="0"
          percent="0%"
          icon="/images/user-plus.svg"
          numberColor="text-[#008C3C]"
          percentColor="text-[#E52A25]"
        />
      </div>
    </div>
  );
};

export default Payment;
