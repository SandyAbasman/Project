import { Link } from "react-router";
import { Plus, Users, TriangleAlert } from "lucide-react";
import Upperlayout from "../../components/Upperlayout";
import PageTitle from "../../components/PageTitle";
import Button from "../../components/Button";
import Loading from "../../components/Loading";
import { DashboardCard } from "./DashboardCard";
import { BulkRequestHistoryTable } from "./BulkRequestHistoryTable";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { useGetBulkLabourDashboardQuery } from "../../redux/employerSlice";
import "react-tabs/style/react-tabs.css";

function formatPercent(percentageChange) {
  if (percentageChange == null) return "0%";
  const n = Number(percentageChange);
  if (n > 0) return `+${n}%`;
  if (n < 0) return `${n}%`;
  return "0%";
}

const BulkLaborRequests = () => {
  const { data: dashboardData, isLoading } = useGetBulkLabourDashboardQuery();

  if (isLoading) {
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  }

  const total = dashboardData?.total_requests ?? { value: 0, percentage_change: 0 };
  const pending = dashboardData?.pending_requests ?? { value: 0, percentage_change: 0 };
  const underReview = dashboardData?.under_review ?? { value: 0, percentage_change: 0 };
  const completed = dashboardData?.completed ?? { value: 0, percentage_change: 0 };

  return (
    <div className="relative mb-8 flex h-auto w-full flex-col items-center gap-[1.69rem] bg-inherit">
      <Upperlayout />
      {/* Summary cards – Figma 5441-15146 mobile: gap-y-[22px], cards h-138px p-16; desktop unchanged */}
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <DashboardCard
            bg="bg-[#DDE7C7]"
            title="Total Requests"
            number={total.value}
            percent={formatPercent(total.percentage_change)}
            icon={<Users />}
            numberColor="text-[#466804]"
            iconColor="bg-primary-40"
            percentColor="text-[#007128]"
          />
          <DashboardCard
            bg="bg-[#D7E6E6]"
            title="Pending"
            number={pending.value}
            percent={formatPercent(pending.percentage_change)}
            icon={<TriangleAlert />}
            numberColor="text-[#3B6768]"
            iconColor="bg-secondary-50"
            percentColor="text-[#007128]"
          />
          <DashboardCard
            bg="bg-[#FFD8B9]"
            title="Under Review"
            titleColor="text-[#351300]"
            number={underReview.value}
            percent={formatPercent(underReview.percentage_change)}
            icon="/images/WarningCircle.svg"
            numberColor="text-[#842900]"
            iconColor="bg-accent-30"
            percentColor="text-[#007128]"
          />
          <DashboardCard
            bg="bg-[#C6ECCF]"
            title="Completed"
            number={completed.value}
            percent={formatPercent(completed.percentage_change)}
            icon="/images/check.svg"
            numberColor="text-[#008C3C]"
            iconColor="bg-success-30"
            percentColor="text-[#007128]"
          />
      </div>
      {/* Content - full width */}
      <div className="flex w-full flex-col items-start gap-4 self-stretch px-4 md:px-4 2xl:px-[1.5rem]">
        <PageTitle
          className="w-full md:!px-0"
          tittle="My Requests"
          subTitle="Track and manage your submitted requests"
        >
          <Link
            to="/employer/bulk-labor-requests/create"
            className="hidden shrink-0 md:block md:self-center"
          >
            <Button
              type="button"
              variant="outline"
              className="group flex shrink-0 items-center !gap-1.5 !bg-transparent !px-3 !py-1.5 !text-xs hover:!bg-primary-40 hover:!text-white md:!gap-2 md:!px-[0.7rem] md:!py-[0.4rem] md:!text-base"
            >
              <Plus
                className="h-3.5 w-3.5 shrink-0 transition duration-200 group-hover:brightness-0 group-hover:invert md:h-4 md:w-4"
                aria-hidden
              />
              Create a Bulk Labor Request
            </Button>
          </Link>
        </PageTitle>

        {/* Mobile: Full-width Create button per Figma 5431-12458 */}
        <Link
          to="/employer/bulk-labor-requests/create"
          className="flex w-full md:hidden"
        >
          <Button
            type="button"
            variant="outline"
            className="group flex w-full items-center justify-center !gap-1.5 !bg-transparent !px-3 !py-2.5 !text-xs hover:!bg-primary-40 hover:!text-white md:!gap-2 md:!px-[0.7rem] md:!py-[0.4rem] md:!text-base"
          >
            <Plus
              className="h-3.5 w-3.5 shrink-0 transition duration-200 group-hover:brightness-0 group-hover:invert md:h-4 md:w-4"
              aria-hidden
            />
            Create a Bulk Labor Request
          </Button>
        </Link>

        {/* Tabs section – tab buttons outside content; panels below per Figma 5278-22799; full width to match dashboard cards */}
        <section className="flex w-full -mt-2 flex-col justify-center rounded-2xl pt-2 pb-6 md:mt-0 md:pt-6 md:pb-8 2xl:pt-8 2xl:pb-[2rem]">
          <Tabs defaultIndex={0}>
            <div className="flex flex-row flex-nowrap items-center gap-[10px] overflow-x-auto md:gap-4">
              <TabList className="flex flex-1 flex-row flex-nowrap items-center gap-[10px] overflow-x-auto md:gap-4">
                <Tab
                  className="cursor-pointer whitespace-nowrap rounded-[100px] border border-primary-40 bg-primary-100 px-4 py-2 text-center text-Medium-Body-Medium text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none sm:px-6 sm:py-3 md:text-Medium-Body-Large"
                  selectedClassName="!bg-primary-40 !text-white !border-primary-40"
                >
                  View My Requests
                </Tab>
                <Tab
                  className="cursor-pointer whitespace-nowrap rounded-[100px] border border-primary-40 bg-primary-100 px-4 py-2 text-center text-Medium-Body-Medium text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none sm:px-6 sm:py-3 md:text-Medium-Body-Large"
                  selectedClassName="!border-primary-40 !bg-primary-40 !text-white"
                >
                  Completed Requests
                </Tab>
              </TabList>
            </div>

            <div className="mt-4 w-full self-stretch">
              {/* Tab 1: View My Requests – all requests */}
              <TabPanel>
                <BulkRequestHistoryTable />
              </TabPanel>

              {/* Tab 2: Completed Requests – show only Paid requests */}
              <TabPanel>
                <BulkRequestHistoryTable statusFilter="paid" />
              </TabPanel>
            </div>
          </Tabs>
        </section>
      </div>
    </div>
  );
};

export default BulkLaborRequests;