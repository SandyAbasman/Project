import PaymentModal from "../payment-modal";
import { useEffect, useState } from "react";
import Upperlayout from "../../../components/Upperlayout";
import {
  useGetEmployerDashboardQuery,
  useGetJobsPaymentRequestsQuery,
  useGetUserJobsMutation,
} from "../../../redux/employerSlice";
import Loading from "../../../components/Loading";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { TAB_LABELS } from "./constants";
import PaymentDashboardCards from "./PaymentDashboardCards";
import JobPaymentRequestsTab from "./JobPaymentRequestsTab";
import TalentPaymentRequestsTab from "./TalentPaymentRequestsTab";
import TransactionHistoryTab from "./TransactionHistoryTab";
import BulkLabourTab from "./BulkLabourTab";

const tabClass =
  "px-10 cursor-pointer rounded-full border border-primary-40 bg-primary-100 w-[300rem] xl:py-3 text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-95 hover:text-primary-40 focus:outline-none";
const tabSelectedClass = "!bg-primary-40 !text-white !border-primary-40";

const Payment = () => {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const { data: dashboardData, isLoading } = useGetEmployerDashboardQuery();
  const [getUserJobs, { data: paymentRequests, isLoading: isPaymentLoading }] =
    useGetUserJobsMutation();
  const { data: paymentHistoryData } = useGetJobsPaymentRequestsQuery();

  useEffect(() => {
    getUserJobs({ page: 0, paid: false });
  }, []);

  if (isLoading || isPaymentLoading)
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );

  const handleReviewPayment = (payment) => {
    setSelectedPayment(payment);
    setShowModal(true);
  };

  return (
    <div className="w-full 2xl:px-[2rem]">
      <Upperlayout />
      <PaymentDashboardCards dashboardData={dashboardData} />
      <section className="mt-4 flex w-full flex-col justify-center rounded-2xl bg-neutral-95 py-8 px-4 2xl:px-[1.5rem] md:py-[3rem]">
        <div>
          <Tabs defaultIndex={0}>
            <TabList className="mb-8 flex items-center overflow-x-auto gap-10">
              <Tab
                className={`${tabClass} hover:text-primary-40`}
                selectedClassName={tabSelectedClass}
              >
                {TAB_LABELS.JOB_PAYMENT_REQUESTS}
              </Tab>
              <Tab
                className={`${tabClass} hover:bg-primary-40 hover:text-white`}
                selectedClassName="!bg-primary-40 !text-white"
              >
                {TAB_LABELS.TALENT_PAYMENT_REQUESTS}
              </Tab>
              <Tab
                className={`${tabClass} hover:bg-primary-40 hover:text-white`}
                selectedClassName="!bg-primary-40 !text-white"
              >
                {TAB_LABELS.TRANSACTION_HISTORY}
              </Tab>
              <Tab
                className={`${tabClass} hover:bg-primary-40 hover:text-white`}
                selectedClassName="!bg-primary-40 !text-white"
              >
                {TAB_LABELS.BULK_LABOUR}
              </Tab>
            </TabList>
            <TabPanel>
              <JobPaymentRequestsTab
                paymentRequests={paymentRequests}
                onReviewPayment={handleReviewPayment}
              />
            </TabPanel>
            <TabPanel>
              <TalentPaymentRequestsTab
                paymentRequests={paymentRequests}
                onReviewPayment={handleReviewPayment}
              />
            </TabPanel>
            <TabPanel>
              <TransactionHistoryTab paymentHistoryData={paymentHistoryData} />
            </TabPanel>
            <TabPanel>
              <BulkLabourTab />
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

export default Payment;
