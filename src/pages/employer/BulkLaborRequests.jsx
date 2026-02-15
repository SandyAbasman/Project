import { Link } from "react-router";
import { Plus, Users, TriangleAlert } from "lucide-react";
import Upperlayout from "../../components/Upperlayout";
import Button from "../../components/Button";
import { DashboardCard } from "./DashboardCard";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";

const BulkLaborRequests = () => {
  return (
    <div className="mb-4 flex h-auto w-full flex-col items-start gap-4 bg-inherit md:px-[1rem]">
      <Upperlayout />
      {/* Summary cards - full width per Figma 5278-22168 */}
      <div className="grid w-full grid-cols-1 gap-4 px-2 md:grid-cols-2 md:px-[1rem] lg:grid-cols-4 2xl:px-[1.5rem]">
          <DashboardCard
            bg="bg-[#DDE7C7]"
            title="Total Requests"
            number={4}
            percent="+3%"
            icon={<Users />}
            numberColor="text-[#466804]"
            iconColor="bg-primary-40"
            percentColor="text-[#007128]"
          />
          <DashboardCard
            bg="bg-[#D7E6E6]"
            title="Pending"
            number={1}
            percent="+22%"
            icon={<TriangleAlert />}
            numberColor="text-[#3B6768]"
            iconColor="bg-secondary-50"
            percentColor="text-[#007128]"
          />
          <DashboardCard
            bg="bg-[#FFD8B9]"
            title="Under Review"
            titleColor="text-[#351300]"
            number={5}
            percent="+3%"
            icon="/images/WarningCircle.svg"
            numberColor="text-[#842900]"
            iconColor="bg-accent-30"
            percentColor="text-[#007128]"
          />
          <DashboardCard
            bg="bg-[#C6ECCF]"
            title="Completed"
            number={0}
            percent="0%"
            icon="/images/check.svg"
            numberColor="text-[#008C3C]"
            iconColor="bg-success-30"
            percentColor="text-[#007128]"
          />
      </div>
      {/* Content - full width */}
      <div className="flex w-full flex-col items-start gap-4 self-stretch px-2 md:px-4 2xl:px-[1.5rem]">
        {/* Header - title + subtitle; on desktop Create is right-aligned */}
        <div className="flex w-full flex-col gap-2 md:flex-row md:flex-wrap md:items-start md:justify-between">
          <div className="flex flex-1 flex-col items-start gap-1 self-stretch">
            <h1 className="text-Semi-bold-Headline-Large text-primary-10 md:text-Semi-bold-Headline-Medium">
              Bulk Labor Request
            </h1>
            <p className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
              Request and manage bulk labor for your projects seamlessly.
            </p>
          </div>
          {/* Desktop: Create right-aligned */}
          <Link
            to="/employer/bulk-labor-requests/create"
            className="hidden flex-shrink-0 md:block md:self-start"
          >
            <Button className="flex items-center justify-center gap-[10px] !rounded-[100px] border border-primary-40 !bg-primary-100 !px-6 !py-3 text-Medium-Body-Large font-medium !text-primary-40 transition-colors hover:!bg-primary-95">
              <Plus size={20} />
              Create a Bulk Labor Request
            </Button>
          </Link>
        </div>

        {/* Mobile: Full-width Create button per Figma 5431-12458 */}
        <Link
          to="/employer/bulk-labor-requests/create"
          className="flex w-full md:hidden"
        >
          <Button className="flex w-full items-center justify-center gap-[10px] !rounded-[100px] border border-primary-40 !bg-primary-100 !px-6 !py-3 text-Medium-Body-Medium font-medium !text-primary-40 transition-colors hover:!bg-primary-95">
            <Plus size={20} />
            Create a Bulk Labor Request
          </Button>
        </Link>

        {/* Tabs section */}
        <section className="flex w-full flex-col justify-center rounded-2xl bg-primary-100 px-2 py-6 2xl:px-[1.5rem] md:px-4 md:py-8 2xl:py-[2rem]">
          <Tabs defaultIndex={0}>
            <div className="mb-4 flex flex-row flex-nowrap items-center gap-[10px] overflow-x-auto md:gap-4">
              <TabList className="flex flex-1 flex-row flex-nowrap items-center gap-[10px] overflow-x-auto md:gap-4">
              <Tab
                className="cursor-pointer whitespace-nowrap rounded-[100px] border border-primary-40 bg-primary-100 px-6 py-3 text-center text-Medium-Body-Medium text-primary-40 transition-all duration-200 hover:bg-primary-95 hover:text-primary-40 focus:outline-none md:text-Medium-Body-Large"
                selectedClassName="!bg-primary-40 !text-white !border-primary-40"
              >
                View My Requests
              </Tab>
              <Tab
                className="cursor-pointer whitespace-nowrap rounded-[100px] border border-primary-40 bg-primary-100 px-6 py-3 text-center text-Medium-Body-Medium text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none md:text-Medium-Body-Large"
                selectedClassName="!bg-primary-40 !text-white"
              >
                Completed Requests
              </Tab>
            </TabList>
            </div>

            {/* Tab 1: View My Requests - Empty state */}
            <TabPanel>
              <div className="flex w-full max-w-[410px] min-h-[448px] shrink-0 flex-col items-center justify-center gap-6 rounded-3xl border border-dashed border-neutral-60 bg-primary-100 p-6 md:min-h-0 md:max-w-none md:gap-4 md:rounded-lg md:border-2 md:border-neutral-80 md:px-6 md:py-8">
                <img
                  src="/images/folder-open.svg"
                  alt=""
                  className="h-8 w-8 shrink-0 text-neutral-60"
                />
                <div className="flex flex-col items-center gap-2 text-center">
                  <h2 className="text-Semi-bold-Headline-Small text-primary-10">
                    No Bulk Labor Request Yet
                  </h2>
                  <p className="max-w-md text-Regular-Body-Large text-neutral-40">
                    When you submit a bulk labor request, it will appear here
                    for easy tracking and management.
                  </p>
                </div>
                <Link to="/employer/bulk-labor-requests/create">
                  <Button className="flex items-center justify-center gap-[10px] !rounded-[100px] !bg-primary-40 !px-6 !py-3 text-Medium-Body-Large font-medium text-white hover:!bg-primary-50">
                    <Plus size={20} />
                    Submit Bulk Labor Request
                  </Button>
                </Link>
              </div>
            </TabPanel>

            {/* Tab 2: Completed Requests - Empty state */}
            <TabPanel>
              <div className="flex w-full max-w-[410px] min-h-[448px] shrink-0 flex-col items-center justify-center gap-6 rounded-3xl border border-dashed border-neutral-60 bg-primary-100 p-6 md:min-h-0 md:max-w-none md:gap-4 md:rounded-lg md:border-2 md:border-neutral-80 md:px-6 md:py-8">
                <img
                  src="/images/folder-open.svg"
                  alt=""
                  className="h-8 w-8 shrink-0 text-neutral-60"
                />
                <div className="flex flex-col items-center gap-2 text-center">
                  <h2 className="text-Semi-bold-Headline-Small text-primary-10">
                    No Completed Requests Yet
                  </h2>
                  <p className="max-w-md text-Regular-Body-Large text-neutral-40">
                    Your completed bulk labor requests will appear here.
                  </p>
                </div>
              </div>
            </TabPanel>
          </Tabs>
        </section>
      </div>
    </div>
  );
};

export default BulkLaborRequests;