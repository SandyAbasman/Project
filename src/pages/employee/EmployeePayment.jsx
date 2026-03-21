import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { DashboardCard } from "../employer/DashboardCard";
import { Check, CircleAlert } from "lucide-react";
import { WithdrawalAccountTabContent } from "../../components/employee/withdrawal-settings";
import { useState } from "react";
import Button from "../../components/Button";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import Loading from "../../components/Loading";
import {
  useGetEmployeeJobsQuery,
  useGetEmployeePaymentDashboardQuery,
} from "../../redux/employeeSlice";
import { formatToNaira } from "../../utils/date-formatter";

import { X } from "lucide-react";
import { useRequestPaymentMutation } from "../../redux/employeeSlice";
import { toast } from "react-toastify";
import PaymentHistory from "../../components/employee/payment-history";
import UpcomingStyleEmptyState from "../../components/employee/UpcomingStyleEmptyState";
import PageTitle from "../../components/PageTitle";

const EMPLOYEE_JOBS_PAGE_SIZE = 10;

const PAYMENT_TAB_CLASS =
  "shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-solid border-primary-40 bg-primary-100 px-6 py-3 text-center text-Medium-Body-Large tracking-[0.5px] text-primary-40 transition-colors duration-200 hover:!bg-primary-40 hover:!text-white focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2";

const PAYMENT_TAB_SELECTED_CLASS =
  "!border-primary-40 !bg-primary-40 !text-white transition-colors duration-200 hover:!bg-primary-30 hover:!text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2";

const Payment = () => {
  const [jobsPage, setJobsPage] = useState(0);
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [responseData, setResponseData] = useState([]);
  const { data: paymentDashboardData, isLoading } =
    useGetEmployeePaymentDashboardQuery();
  const { data: employeeJobs, isLoading: employeeLoading } =
    useGetEmployeeJobsQuery();

  const [requestPayment] = useRequestPaymentMutation();
  // const [proof, setProof] = useState("");

  const handlePaymentRequest = async (jobId) => {
    try {
      const response = await requestPayment({
        job_id: jobId,
        status: "approved",
      }).unwrap();
      console.log("Payment request response:", response);
      setResponseData(response ?? []);
      if (response) {
        toast.success("Payment request submitted successfully!");
      } else {
        toast.error("Failed to submit payment request. Please try again.");
      }
    } catch (error) {
      console.error("Error requesting payment:", error);
      toast.error(
        error.detail || "Failed to submit payment request. Please try again.",
      );
    } finally {
      setShowModal(false);
    }
  };

  if (isLoading || employeeLoading)
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );

  const handleReviewPayment = (payment) => {
    setSelectedPayment(payment);
    setShowModal(true);
  };

  const jobsList = Array.isArray(employeeJobs) ? employeeJobs : [];
  const sortedJobs = [...jobsList].sort((a, b) => {
    const aCompleted = a.status === "completed";
    const bCompleted = b.status === "completed";
    if (aCompleted && !bCompleted) return -1;
    if (!aCompleted && bCompleted) return 1;
    return 0;
  });
  const jobsTotalPages = Math.max(1, Math.ceil(sortedJobs.length / EMPLOYEE_JOBS_PAGE_SIZE));
  const paginatedJobs = sortedJobs.slice(
    jobsPage * EMPLOYEE_JOBS_PAGE_SIZE,
    (jobsPage + 1) * EMPLOYEE_JOBS_PAGE_SIZE,
  );
  const showJobsPagination = sortedJobs.length > 0 && jobsTotalPages > 1;

  return (
    <div className="mx-auto w-full md:flex md:flex-col md:gap-[1.5rem]">
      <EmployeeUpperLayout />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          bg="bg-[#DDE7C7]"
          title="Total Earnings"
          number={formatToNaira(paymentDashboardData?.total_earnings)}
          percent={`+${paymentDashboardData?.total_earnings_change}%`}
          icon="/images/dollar.png"
          numberColor="text-[#466804]"
          percentColor="text-[#007128]"
          iconColor="bg-primary-40"
        />
        <DashboardCard
          bg="bg-[#D7E6E6]"
          title="Pending Payments"
          number={formatToNaira(paymentDashboardData.pending_payments)}
          percent={`${paymentDashboardData.pending_payments_change >= 0 ? "+" : "-"}${paymentDashboardData.pending_payments_change}%`}
          icon="/images/trade.png"
          numberColor="text-[#3B6768]"
          percentColor="text-[#007128]"
          iconColor="bg-secondary-50"
        />
        <DashboardCard
          bg="bg-[#8DD7A3]"
          title="Available Balance"
          number={formatToNaira(paymentDashboardData.available_balance)}
          percent={`${paymentDashboardData.available_balance_change > 0 ? "+" : "-"}${paymentDashboardData.available_balance_change}%`}
          icon="/images/dashboardStar.svg"
          numberColor="text-[#003B12]"
          iconColor="bg-primary-40"
          percentColor={
            paymentDashboardData.available_balance_change > 0
              ? "text-[#007128]"
              : "text-[#E52A25]"
          }
        />

        <DashboardCard
          bg="bg-[#C6ECCF]"
          title="Completed Projects"
          number={paymentDashboardData.completed_projects}
          percent={`${paymentDashboardData.completed_projects_change >= 0 ? "+" : "-"}${paymentDashboardData.completed_projects_change}%`}
          icon="/images/HiredCheck.png"
          numberColor="text-[#008C3C]"
          percentColor={
            paymentDashboardData.completed_projects_change > 0
              ? "text-[#007128]"
              : "text-[#E52A25]"
          }
          iconColor="bg-success-30"
        />
      </div>
      <section className="mt-4 flex h-auto w-full flex-col justify-center rounded-2xl bg-neutral-95 p-4 md:px-[2rem] md:pt-[2rem] md:pb-[4rem]">
        {/* <div className="mb-6">
          <h1 className="text-Semi-bold-Headline-Medium text-primary-10">
            Manage Payments
          </h1>
          <p className="mt-1 text-Regular-Body-Large text-neutral-40">
            Request for payments on completed projects
          </p>
        </div> */}

        <div>
          <Tabs selectedIndex={activeTabIndex} onSelect={setActiveTabIndex}>
            <TabList className="mb-8 flex w-full min-w-0 flex-row flex-nowrap items-center gap-2 overflow-x-auto pb-2 sm:gap-3">
              <Tab
                className={PAYMENT_TAB_CLASS}
                selectedClassName={PAYMENT_TAB_SELECTED_CLASS}
              >
                Job in progress
              </Tab>
              <Tab
                className={PAYMENT_TAB_CLASS}
                selectedClassName={PAYMENT_TAB_SELECTED_CLASS}
              >
                Payment Request
              </Tab>
              <Tab
                className={PAYMENT_TAB_CLASS}
                selectedClassName={PAYMENT_TAB_SELECTED_CLASS}
              >
                Payment History
              </Tab>
              <Tab
                className={PAYMENT_TAB_CLASS}
                selectedClassName={PAYMENT_TAB_SELECTED_CLASS}
              >
                Withdrawal Account
              </Tab>
            </TabList>
            <TabPanel>
              {jobsList.length > 0 ? (
                <>
                  <div className="grid gap-[2rem] md:grid-cols-2">
                  {paginatedJobs.map((payment) => (
                      <div
                        key={payment.id}
                        className="rounded-xl bg-white p-6 text-left shadow"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1 text-left text-Regular-Body-Large">
                            <p className="mb-4 font-inter text-Medium-Title-Medium capitalize text-primary-10">
                              {payment?.user?.company_name}
                            </p>
                            <p className="mb-1 text-neutral-40">
                              <span className="text-neutral-10">Job Title:</span>{" "}
                              <span className="text-neutral-20">{payment?.title}</span>
                            </p>
                            <p className="mb-1">
                              <span className="text-neutral-10">Status:</span>{" "}
                              <span
                                className={`${payment?.status === "Ongoing" ? "text-error-60" : payment?.status === "active" ? "text-accent-60" : "text-success-40"} capitalize`}
                              >
                                {payment?.status === "active"
                                  ? "Ongoing"
                                  : "completed"}
                              </span>
                            </p>
                            <p className="my-1 text-neutral-40">
                              <span className="text-neutral-10">Payment:</span>{" "}
                              {formatToNaira(payment.salary)}
                            </p>
                            {payment?.payment_request && (
                              <div className="flex flex-col gap-1">
                                <p className="text-neutral-40">
                                  <span className="text-neutral-10">
                                    Employer Status:{" "}
                                  </span>
                                  <span
                                    className={`${payment?.payment_request?.employer_review === "rejected" ? "text-error-60" : payment?.payment_request?.employer_review === "pending" ? "text-accent-60" : "text-success-40"} capitalize`}
                                  >
                                    {payment?.payment_request?.employer_review}
                                  </span>
                                </p>
                                <p className="text-neutral-40">
                                  <span className="text-neutral-10">
                                    Admin Status:{" "}
                                  </span>
                                  <span
                                    className={`${payment?.payment_request?.admin_review === "rejected" ? "text-error-60" : payment?.payment_request?.admin_review === "pending" ? "text-accent-60" : "text-success-40"} capitalize`}
                                  >
                                    {payment?.payment_request?.admin_review}
                                  </span>
                                </p>
                              </div>
                            )}
                          </div>
                          <div
                            className={`flex shrink-0 items-center justify-center gap-1 rounded-[100px] px-2 py-1 ${payment?.status === "active" ? "bg-accent-95" : "bg-success-90"}`}
                          >
                            {payment?.status === "active" ? (
                              <>
                                <CircleAlert
                                  className="size-5 shrink-0 text-accent-20"
                                  aria-hidden
                                />
                                <span className="whitespace-nowrap font-inter text-Regular-Body-Small tracking-[0.4px] text-accent-20">
                                  Ongoing
                                </span>
                              </>
                            ) : (
                              <div className="flex items-center justify-center gap-2 px-1 py-1">
                                <Check className="h-5 w-5 text-[#343330]" />
                                <p>Job Completed</p>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="mt-4 flex self-stretch">
                          <button
                            type="button"
                            disabled={
                              payment?.status === "active" ||
                              payment.payment_request
                            }
                            onClick={() =>
                              payment?.status !== "active" &&
                              handleReviewPayment(payment)
                            }
                            className={`flex w-full items-center justify-center gap-[0.625rem] self-stretch rounded-[6.25rem] px-[1.5rem] py-[0.375rem] font-inter text-Medium-Body-Small ${payment?.status === "active" || payment.payment_request ? "cursor-not-allowed bg-neutral-80 text-white" : payment?.status === "completed" ? "bg-primary-40 text-white" : "bg-neutral-80 text-white"}`}
                          >
                            {!payment.payment_request ? (
                              <span>
                                {payment?.status === "completed"
                                  ? "Request Payment"
                                  : payment?.status === "active"
                                    ? "Request Payment"
                                    : ""}
                              </span>
                            ) : (
                              "Payment Requested"
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  {showJobsPagination && (
                    <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                      <Button
                        type="button"
                        disabled={jobsPage === 0}
                        onClick={() => setJobsPage((p) => Math.max(0, p - 1))}
                        variant="outline"
                      >
                        Previous
                      </Button>
                      <span className="font-inter text-Regular-Body-Small text-neutral-40">
                        Page {jobsPage + 1} of {jobsTotalPages}
                      </span>
                      <Button
                        type="button"
                        disabled={jobsPage >= jobsTotalPages - 1}
                        onClick={() => setJobsPage((p) => Math.min(jobsTotalPages - 1, p + 1))}
                        variant="outline"
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <UpcomingStyleEmptyState
                  boxed
                  title="No Jobs in Progress"
                  description="You have no job in progress yet. When you do, it will appear here."
                />
              )}
            </TabPanel>
            <TabPanel>
              <UpcomingStyleEmptyState
                boxed
                title="No Payment Requests Yet"
                description="You have no payment history yet. When you do, it will appear here."
              />
            </TabPanel>
            <TabPanel>
              <PageTitle
                className="md:!px-0 !mb-[2rem]"
                titleBlockClassName="md:!w-full md:!max-w-full"
                titleClassName="!text-Semi-bold-Headline-Medium !text-primary-10"
                subTitleClassName="!text-Regular-Body-Large md:!whitespace-normal"
                tittle="Payment History"
                subTitle="Log of every payment you've earned from jobs."
              />
              <PaymentHistory />
            </TabPanel>
            <TabPanel>
              <WithdrawalAccountTabContent />
            </TabPanel>

          </Tabs>
        </div>
      </section>
      {showModal && (
        <EmployeePaymentModal
          payment={selectedPayment}
          onClose={() => setShowModal(false)}
          handlePaymentRequest={handlePaymentRequest}
        />
      )}
    </div>
  );
};

export default Payment;

const EmployeePaymentModal = ({ payment, onClose, handlePaymentRequest }) => {
  if (!payment) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black bg-opacity-50"
        onClick={onClose}
      ></div>

      <div className="fixed left-1/2 top-1/2 z-50 mx-auto w-11/12 max-w-lg -translate-x-1/2 -translate-y-1/2 lg:max-w-[800px] lg:pl-[12rem]">
        <div className="rounded-xl bg-primary-20 p-4 md:p-6">
          <div className="mb-6 flex w-full items-start justify-between border-b border-b-[#B3B3B3]">
            <h1 className="mb-4 text-Semi-bold-Title-Medium text-primary-100 md:text-Semi-bold-Headline-Small">
              Review Payment Request
            </h1>
            <button onClick={onClose}>
              <X className="text-primary-100" />
            </button>
          </div>

          <div className="mb-6">
            <p className="mb-1 text-Regular-Body-Small text-neutral-90 md:text-Regular-Body-Large">
              <span className="text-neutral-98">Job Title:</span>{" "}
              <span className="text-primary-100">{payment?.title}</span>
            </p>
            <p className="mb-1 text-Regular-Body-Small text-neutral-90 md:text-Regular-Body-Large">
              <span className="text-neutral-98">Status:</span>{" "}
              <span
                className={
                  payment?.status === "active"
                    ? "text-accent-70"
                    : "text-success-50"
                }
              >
                {payment?.status === "active" ? "Ongoing" : payment?.status}
              </span>
            </p>
            <p className="text-Regular-Body-Small text-neutral-90 md:text-Regular-Body-Large">
              <span className="text-neutral-98">Payment:</span>{" "}
              {formatToNaira(payment.salary)}
            </p>
          </div>

          {/* <div className="mb-6">
                        <h3 className="text-Medium-Body-Small md:text-Medium-Body-Large mb-1 text-primary-100">Proof of Work (URL or Description)</h3>
                        <textarea
                            name="proof"
                            id="proof"
                            rows={4}
                            value={proof}
                            onChange={(e) => setProof(e.target.value)}
                            className="w-full rounded-lg bg-transparent border border-primary-70 text-primary-100 p-2 focus:outline-none focus:border-primary-40 focus:ring-1 focus:ring-primary-40"
                        ></textarea>
                    </div> */}

          <div className="flex justify-center md:justify-end">
            <button
              className="rounded-full bg-primary-40 px-6 py-2 text-Medium-Body-Small text-primary-100"
              onClick={() => handlePaymentRequest(payment?.id)}
            >
              Submit Payment Request
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
