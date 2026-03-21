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

const PAYMENT_REQUESTS_PAGE_SIZE = 10;

const tabClass =
  "cursor-pointer whitespace-nowrap rounded-[100px] border border-primary-40 bg-white px-6 py-3 text-center text-Medium-Body-Large font-medium text-primary-40 transition-all duration-200 hover:bg-primary-95 hover:text-primary-40 focus:outline-none";
const tabSelectedClass = "!bg-primary-40 !text-white !border-primary-40";

const Payment = () => {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [jobsPage, setJobsPage] = useState(0);
  const { data: dashboardData, isLoading } = useGetEmployerDashboardQuery();
  const [getUserJobs, { data: paymentRequestsRaw, isLoading: isPaymentLoading }] =
    useGetUserJobsMutation();
  const { data: paymentHistoryData } = useGetJobsPaymentRequestsQuery();

  useEffect(() => {
    getUserJobs({ page: jobsPage, paid: false });
  }, [jobsPage, getUserJobs]);

  const paymentRequestsList = Array.isArray(paymentRequestsRaw)
    ? paymentRequestsRaw
    : Array.isArray(paymentRequestsRaw?.results)
      ? paymentRequestsRaw.results
      : paymentRequestsRaw?.data ?? [];
  const paymentRequestsTotal = paymentRequestsRaw?.count ?? paymentRequestsRaw?.total ?? paymentRequestsList.length;
  const paymentRequestsTotalPages = Math.max(1, Math.ceil(paymentRequestsTotal / PAYMENT_REQUESTS_PAGE_SIZE));
  const showPaymentRequestsPagination = paymentRequestsList.length > 0;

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
      <section className="mt-4 flex w-full flex-col justify-center rounded-2xl bg-neutral-95 p-4 md:px-[2rem] md:py-[3rem] md:pb-[4rem]">
        <div>
          <Tabs defaultIndex={0}>
            <TabList className="mb-8 flex flex-nowrap items-center gap-2 overflow-x-auto pb-2 sm:gap-3">
              <Tab
                className={tabClass}
                selectedClassName={tabSelectedClass}
              >
                {TAB_LABELS.JOB_PAYMENT_REQUESTS}
              </Tab>
              <Tab
                className={tabClass}
                selectedClassName={tabSelectedClass}
              >
                {TAB_LABELS.TALENT_PAYMENT_REQUESTS}
              </Tab>
              <Tab
                className={tabClass}
                selectedClassName={tabSelectedClass}
              >
                {TAB_LABELS.TRANSACTION_HISTORY}
              </Tab>
              <Tab
                className={tabClass}
                selectedClassName={tabSelectedClass}
              >
                {TAB_LABELS.BULK_LABOUR}
              </Tab>
            </TabList>
            <TabPanel>
              <JobPaymentRequestsTab
                paymentRequests={paymentRequestsList}
                onReviewPayment={handleReviewPayment}
                pagination={
                  showPaymentRequestsPagination
                    ? {
                        page: jobsPage,
                        totalPages: paymentRequestsTotalPages,
                        onPrev: () => setJobsPage((p) => Math.max(0, p - 1)),
                        onNext: () => setJobsPage((p) => p + 1),
                        hasPrev: jobsPage > 0,
                        hasNext: jobsPage < paymentRequestsTotalPages - 1,
                      }
                    : null
                }
              />
            </TabPanel>
            <TabPanel>
              <TalentPaymentRequestsTab
                paymentRequests={paymentRequestsList}
                onReviewPayment={handleReviewPayment}
                pagination={
                  showPaymentRequestsPagination
                    ? {
                        page: jobsPage,
                        totalPages: paymentRequestsTotalPages,
                        onPrev: () => setJobsPage((p) => Math.max(0, p - 1)),
                        onNext: () => setJobsPage((p) => p + 1),
                        hasPrev: jobsPage > 0,
                        hasNext: jobsPage < paymentRequestsTotalPages - 1,
                      }
                    : null
                }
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
