import { Tabs, TabList, TabPanel, Tab } from "react-tabs";
import Loading from "../../components/Loading";
import { useGetJobsPaymentRequestsQuery } from "../../redux/employerSlice";
import PaymentModal from "../employer/payment-modal";
import { useState } from "react";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import AdminPendingPayoutsTable from "../../components/admin-pending-payouts-table";
import AdminCompletedPayoutsTable from "../../components/admin-completed-payouts";
import PaymentTransactionLogTable from "../../components/admin-transactions-table";

const AdminPayment = () => {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const { data: payments, isLoading } = useGetJobsPaymentRequestsQuery();


  console.log(payments);

  if (isLoading)
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  return (
    <div className="md:mx-auto md:w-[95%]">
      <AdminUpperLayout />
      <section className="mt-4 w-full rounded-2xl bg-inherit md:p-4">
        <div className="mb-6">
          <h1 className="text-Semi-bold-Headline-Medium text-primary-10">
            Payment Management
          </h1>
          <p className="mt-1 text-Semi-bold-Body-Large text-neutral-40">
            Manage talent payouts and track payment history
          </p>
        </div>

        <div>
          <Tabs defaultIndex={0}>
            <TabList className="mb-8 flex items-center gap-10 overflow-x-auto">
              <Tab
                className="w-[300rem] cursor-pointer rounded-full border border-primary-40 bg-primary-100 px-10 py-3 text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-95 hover:text-primary-40 focus:outline-none"
                selectedClassName="!bg-primary-40 !text-white !border-primary-40"
              >
                Pending payouts
              </Tab>
              <Tab
                className="w-[300rem] cursor-pointer rounded-full border border-primary-40 bg-primary-100 px-10 py-3 text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none"
                selectedClassName="!bg-primary-40 !text-white"
              >
                Completed Payouts
              </Tab>
              <Tab
                className="w-[300rem] cursor-pointer rounded-full border border-primary-40 bg-primary-100 px-10 py-3 text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none"
                selectedClassName="!bg-primary-40 !text-white"
              >
                All Transactions
              </Tab>
            </TabList>

            <TabPanel>
              <div className="bg-neutral-95 p-5 rounded-lg">
              <AdminPendingPayoutsTable />
              </div>
            </TabPanel>

            <TabPanel>
              <div className="bg-neutral-95 p-5 rounded-lg">
              <AdminCompletedPayoutsTable />
              </div>
            </TabPanel>
            <TabPanel>
              <div className="bg-neutral-95 p-5 rounded-lg">
              <PaymentTransactionLogTable />
              </div>
            </TabPanel>
          </Tabs>
        </div>
      </section>
      {showModal && (
        <PaymentModal
          payment={selectedPayment}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default AdminPayment;
