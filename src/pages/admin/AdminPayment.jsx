import { useMemo } from "react";
import { Tabs, TabList, TabPanel, Tab } from "react-tabs";
import Loading from "../../components/Loading";
import { useGetPaymentRequestsQuery } from "../../redux/employerSlice";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import AdminPendingPayoutsTable from "../../components/admin-pending-payouts-table";
import AdminCompletedPayoutsTable from "../../components/admin-completed-payouts";
import PaymentTransactionLogTable from "../../components/admin-transactions-table";
import PageTitle from "../../components/PageTitle";
import {
  normalizePaymentRequestsList,
  filterPendingPayouts,
  filterCompletedPayouts,
  mapToAdminPayoutRow,
  mapToTransactionRow,
} from "./adminPaymentData";

const AdminPayment = () => {
  const { data, isLoading, isError, refetch } = useGetPaymentRequestsQuery();

  const list = useMemo(() => normalizePaymentRequestsList(data), [data]);
  const pendingItems = useMemo(
    () => filterPendingPayouts(list).map((p, i) => mapToAdminPayoutRow(p, i)),
    [list],
  );
  const completedItems = useMemo(
    () =>
      filterCompletedPayouts(list).map((p, i) => mapToAdminPayoutRow(p, i)),
    [list],
  );
  const transactionItems = useMemo(
    () => list.map((p, i) => mapToTransactionRow(p, i)),
    [list],
  );

  if (isLoading)
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );

  if (isError)
    return (
      <div className="flex w-full flex-col items-start gap-4 bg-inherit p-4 md:p-6">
        <AdminUpperLayout />
        <div className="w-full rounded-2xl border border-neutral-90 bg-white p-8 text-center">
          <p className="text-Regular-Body-Large text-neutral-40">
            Could not load payment requests.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 rounded-lg bg-primary-40 px-4 py-2 text-Medium-Body-Medium text-white hover:bg-primary-30"
          >
            Try again
          </button>
        </div>
      </div>
    );
  return (
    <div className="flex w-full flex-col items-start gap-4 bg-inherit p-4 pb-8 md:gap-6 md:p-6 md:py-[0.5rem] md:pb-10">
      <AdminUpperLayout />
      <section className="w-full rounded-2xl bg-inherit">
        <PageTitle
          className="w-full"
          tittle="Payment Management"
          subTitle="Manage talent payouts and track payment history"
          titleClassName="text-Semi-bold-Headline-Medium"
          subTitleClassName="text-Regular-Body-Large"
        />

        <div className="mt-4 md:mt-6">
          <Tabs defaultIndex={0}>
            <TabList className="mb-8 flex w-full flex-nowrap items-center gap-4 overflow-x-auto pb-2 md:gap-4">
              <Tab
                className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-primary-40 bg-primary-100 px-6 py-3 text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none"
                selectedClassName="!bg-primary-40 !text-white !border-primary-40"
              >
                Pending Payouts
              </Tab>
              <Tab
                className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-primary-40 bg-primary-100 px-6 py-3 text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none"
                selectedClassName="!bg-primary-40 !text-white"
              >
                Completed Payouts
              </Tab>
              <Tab
                className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-primary-40 bg-primary-100 px-6 py-3 text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none"
                selectedClassName="!bg-primary-40 !text-white"
              >
                All Transactions
              </Tab>
            </TabList>

            <TabPanel
              className="hidden rounded-2xl bg-neutral-95 p-4 md:p-5"
              selectedClassName="!block rounded-2xl bg-neutral-95 p-4 md:p-5"
            >
              <AdminPendingPayoutsTable items={pendingItems} />
            </TabPanel>

            <TabPanel
              className="mt-7 hidden rounded-2xl bg-neutral-95 p-4 md:p-5"
              selectedClassName="!block mt-7 rounded-2xl bg-neutral-95 p-4 md:p-5"
            >
              <AdminCompletedPayoutsTable items={completedItems} />
            </TabPanel>
            <TabPanel
              className="mt-7 hidden rounded-2xl bg-neutral-95 p-4 md:p-5"
              selectedClassName="!block mt-7 rounded-2xl bg-neutral-95 p-4 md:p-5"
            >
              <PaymentTransactionLogTable items={transactionItems} />
            </TabPanel>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default AdminPayment;
