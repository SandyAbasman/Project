import PaymentModal from "../payment-modal";
import { useState } from "react";
import Upperlayout from "../../../components/Upperlayout";
import {
  useGetEmployerDashboardQuery,
  useGetJobsPaymentRequestsQuery,
} from "../../../redux/employerSlice";
import Loading from "../../../components/Loading";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { TAB_LABELS } from "./constants";
import PaymentDashboardCards from "./PaymentDashboardCards";
import JobPaymentRequestsTab from "./JobPaymentRequestsTab";
import TalentPaymentRequestsTab from "./TalentPaymentRequestsTab";
import TransactionHistoryTab from "./TransactionHistoryTab";
import BulkLabourTab from "./BulkLabourTab";
import EmployerWithdrawalAccountTab from "./EmployerWithdrawalAccountTab";

const PAYMENT_REQUESTS_PAGE_SIZE = 10;

/** Newest first; supports API field names used on job / payment-request payloads. */
function paymentRequestCreatedMs(p) {
  const raw =
    p?.date_created ??
    p?.created_at ??
    p?.payment_request?.date_created ??
    p?.payment_request?.created_at;
  if (raw == null || raw === "") return 0;
  const t = new Date(raw).getTime();
  return Number.isFinite(t) ? t : 0;
}

function sortPaymentRequestsByCreatedDesc(items) {
  return [...items].sort(
    (a, b) => paymentRequestCreatedMs(b) - paymentRequestCreatedMs(a),
  );
}

/** Match employee payment tabs (EmployeePayment.jsx). */
const PAYMENT_TAB_CLASS =
  "shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-solid border-primary-40 bg-primary-100 px-3 py-2 text-center text-Medium-Body-Medium tracking-[0.5px] text-primary-40 outline-none ring-0 transition-colors duration-200 hover:!bg-primary-40 hover:!text-white focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 md:px-4 md:py-2.5 md:text-Medium-Body-Large";

const PAYMENT_TAB_SELECTED_CLASS =
  "!border-primary-40 !bg-primary-40 !text-white outline-none ring-0 transition-colors duration-200 hover:!bg-primary-30 hover:!text-white focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0";

const Payment = () => {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [jobsPage, setJobsPage] = useState(0);
  const { data: dashboardData, isLoading } = useGetEmployerDashboardQuery();
  const { data: paymentRequestsRaw, isLoading: isPaymentLoading } =
    useGetJobsPaymentRequestsQuery({ page: jobsPage });

  const paymentRequestsList = Array.isArray(paymentRequestsRaw)
    ? paymentRequestsRaw
    : Array.isArray(paymentRequestsRaw?.results)
      ? paymentRequestsRaw.results
      : paymentRequestsRaw?.data ?? [];
  const paymentRequestsTotal = paymentRequestsRaw?.count ?? paymentRequestsRaw?.total ?? paymentRequestsList.length;
  const paymentRequestsTotalPages = Math.max(1, Math.ceil(paymentRequestsTotal / PAYMENT_REQUESTS_PAGE_SIZE));
  const showPaymentRequestsPagination = paymentRequestsList.length > 0;
  const paymentRequestsSorted = sortPaymentRequestsByCreatedDesc(paymentRequestsList);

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
      <section className="mt-4 flex w-full flex-col justify-center rounded-2xl bg-neutral-95 p-4 md:px-[1.5rem] md:py-[3rem] md:pb-[4rem]">
        <div>
          <Tabs defaultIndex={0}>
            <TabList className="mb-8 flex w-full min-w-0 flex-row flex-nowrap items-center gap-1 overflow-x-auto pb-2 sm:gap-1.5">
              <Tab
                className={PAYMENT_TAB_CLASS}
                selectedClassName={PAYMENT_TAB_SELECTED_CLASS}
              >
                {TAB_LABELS.JOB_PAYMENT_REQUESTS}
              </Tab>
              <Tab
                className={PAYMENT_TAB_CLASS}
                selectedClassName={PAYMENT_TAB_SELECTED_CLASS}
              >
                {TAB_LABELS.TALENT_PAYMENT_REQUESTS}
              </Tab>
              <Tab
                className={PAYMENT_TAB_CLASS}
                selectedClassName={PAYMENT_TAB_SELECTED_CLASS}
              >
                {TAB_LABELS.TRANSACTION_HISTORY}
              </Tab>
              <Tab
                className={PAYMENT_TAB_CLASS}
                selectedClassName={PAYMENT_TAB_SELECTED_CLASS}
              >
                {TAB_LABELS.BULK_LABOUR}
              </Tab>
              <Tab
                className={PAYMENT_TAB_CLASS}
                selectedClassName={PAYMENT_TAB_SELECTED_CLASS}
              >
                {TAB_LABELS.WITHDRAWAL_ACCOUNT}
              </Tab>
            </TabList>
            <TabPanel>
              <JobPaymentRequestsTab
                paymentRequests={paymentRequestsSorted}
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
                paymentRequests={paymentRequestsSorted}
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
              <TransactionHistoryTab />
            </TabPanel>
            <TabPanel>
              <BulkLabourTab />
            </TabPanel>
            <TabPanel>
              <EmployerWithdrawalAccountTab />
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
