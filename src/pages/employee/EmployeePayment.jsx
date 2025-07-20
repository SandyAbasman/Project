import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { DashboardCard } from "../employer/DashboardCard";
import { Info, Check, CheckCircle2 } from "lucide-react";
import { WithdrawalSettings } from "../../components/employee/withdrawal-settings";
import { useState } from "react";

import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import Loading from "../../components/Loading";
import {
  useGetEmployeeJobsQuery,
  useGetEmployeePaymentDashboardQuery,
} from "../../redux/employeeSlice";
import { useGetPaymentRequestsQuery } from "../../redux/employerSlice";
import { formatToNaira } from "../../utils/date-formatter";

import { X } from "lucide-react";
import { useRequestPaymentMutation } from "../../redux/employeeSlice";
import { toast } from "react-toastify";
import EmptyState from "../../components/EmptyState";
import PaymentHistory from "../../components/employee/payment-history";

const Payment = () => {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [responseData, setResponseData] = useState([]);
  const { data: paymentDashboardData, isLoading } =
    useGetEmployeePaymentDashboardQuery();
  const { data: employeeJobs, isLoading: employeeLoading } =
    useGetEmployeeJobsQuery();
    const {data: paymentRequests} = useGetPaymentRequestsQuery();

  console.log("paymentRequests", paymentRequests);

  const [requestPayment] = useRequestPaymentMutation();
  // const [proof, setProof] = useState("");

  const handlePaymentRequest = async (jobId) => {
    try {
      const response = await requestPayment({
        job_id: jobId,
        status: "approved",
      }).unwrap();
      console.log("Payment request response:", response);
      setResponseData(response);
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

  console.log(paymentDashboardData);
  console.log(responseData);

  return (
    <div className="mx-auto w-[100%] md:flex md:flex-col md:gap-[1.5rem] xl:px-[1rem]">
      {/* <div className="flex h-auto w-full flex-col items-start justify-between self-stretch bg-white p-[1rem] xl:flex-row"></div> */}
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
          titleColor="text-[#00230C]"
          number={formatToNaira(paymentDashboardData.available_balance)}
          percent={`${paymentDashboardData.available_balance_change > 0 ? "+" : "-"}${paymentDashboardData.available_balance_change}%`}
          icon="/images/dashboardStar.svg"
          numberColor="text-[#003B12]"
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
          <Tabs defaultIndex={0}>
            <TabList className="mb-8 flex items-center overflow-x-auto gap-10">
              <Tab
                className="px-10 cursor-pointer rounded-full border border-primary-40 bg-primary-100 w-[300rem] xl:py-3 text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-95 hover:text-primary-40 focus:outline-none"
                selectedClassName="!bg-primary-40 !text-white !border-primary-40"
              >
                Job in progress
              </Tab>
              <Tab
                className="px-10 cursor-pointer rounded-full border border-primary-40 bg-primary-100 w-[300rem] xl:py-3 text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none"
                selectedClassName="!bg-primary-40 !text-white"
              >
                Request Payment
              </Tab>
              <Tab
                className="px-10 cursor-pointer rounded-full border border-primary-40 bg-primary-100 w-[300rem] xl:py-3 text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none"
                selectedClassName="!bg-primary-40 !text-white"
              >
                Payment History
              </Tab>
              <Tab
                className="px-10 cursor-pointer rounded-full border border-primary-40 bg-primary-100 w-[300rem] xl:py-3 text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none"
                selectedClassName="!bg-primary-40 !text-white"
              >
                Withdrawal Account
              </Tab>
            </TabList>
            <TabPanel>
              {employeeJobs ? (
                <div className="grid gap-[2rem] md:grid-cols-2">
                  {employeeJobs
                    ?.slice()
                    .sort((a, b) => {
                      const aCompleted = a.status === "completed";
                      const bCompleted = b.status === "completed";

                      // Completed items come first
                      if (aCompleted && !bCompleted) return -1;
                      if (!aCompleted && bCompleted) return 1;

                      // For items with same status, maintain original order
                      return 0;
                    })
                    ?.map((payment) => (
                      <div
                        key={payment.id}
                        className="rounded-xl bg-white p-6 shadow"
                      >
                        <div className="flex items-start justify-between">
                          <div className="text-Regular-Body-Large">
                            <p className="mb-4 text-Semi-bold-Title-Large capitalize text-neutral-20">
                              {payment?.user?.company_name}
                            </p>
                            <p className="mb-1 text-neutral-40">
                              <span className="text-neutral-10">
                                Job Title:
                              </span>{" "}
                              {payment?.title}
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
                                    className={`${payment?.employer_review === "rejected" ? "text-error-60" : payment?.employer_review === "pending" ? "text-accent-60" : "text-success-40"} capitalize`}
                                  >
                                    {payment?.employer_review}
                                  </span>
                                </p>
                                <p className="text-neutral-40">
                                  <span className="text-neutral-10">
                                    Admin Status:{" "}
                                  </span>
                                  <span
                                    className={`${payment?.admin_review === "rejected" ? "text-error-60" : payment?.admin_review === "pending" ? "text-accent-60" : "text-success-40"} capitalize`}
                                  >
                                    {payment?.admin_review}
                                  </span>
                                </p>
                              </div>
                            )}
                          </div>
                          <div
                            className={`rounded-full px-3 py-2 ${payment?.status === "active" ? "bg-accent-95" : "bg-success-90"} flex items-center justify-center`}
                          >
                            {payment?.status === "active" ? (
                              <div className="flex items-center justify-center gap-2">
                                <Info className="h-5 w-5 text-[#343330]" />
                                <p>Ongoing</p>
                              </div>
                            ) : (
                              <div className="flex items-center justify-center gap-2">
                                <Check className="h-5 w-5 text-[#343330]" />
                                <p>Job Completed</p>
                              </div>

                            )}
                          </div>
                        </div>
                        <div className="mt-4 flex">
                          <button
                            disabled={
                              payment?.status === "active" ||
                              payment.payment_request
                            }
                            onClick={() =>
                              payment?.status !== "active" &&
                              handleReviewPayment(payment)
                            }
                            className={`rounded-full w-full px-4 py-3 text-Medium-Body-Small text-primary-100 ${payment?.status === "active" || payment.payment_request ? "bg-neutral-80 text-white" : payment?.status === "completed" ? "bg-primary-40" : "bg-neutral-80"}`}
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
              ) : (
                <div className="h-auto w-full">
                  <EmptyState
                    img="/images/emptyJob.svg"
                    description="No payment available"
                  // subDescription={
                  //   <p>
                  //     Looks like you have not created any support yet. <br /> When
                  //     you do it will appear hear.
                  //   </p>
                  // }
                  />
                </div>
              )}
            </TabPanel>
            <TabPanel>
              <div className="mb-6">
                <h1 className="text-Semi-bold-Headline-Medium text-primary-10">
                Request Payment
                </h1>
                <p className="mt-1 text-Regular-Body-Large text-neutral-40">
                Once a job is completed, request your payment here.
                </p>
              </div>
              {paymentRequests ? (
                <div className="grid gap-[2rem] md:grid-cols-2">
                  {paymentRequests
                    ?.slice()
                    .sort((a, b) => {
                      const aCompleted = a.status === "completed";
                      const bCompleted = b.status === "completed";

                      // Completed items come first
                      if (aCompleted && !bCompleted) return -1;
                      if (!aCompleted && bCompleted) return 1;

                      // For items with same status, maintain original order
                      return 0;
                    })
                    .map((payment) => (
                      <div
                        key={payment.id}
                        className="rounded-xl bg-white p-6 shadow-lg"
                      >
                        <div className="flex flex-col items-start md:flex-row-reverse md:justify-between">
                          <div
                            className={`rounded-full p-2 ${payment?.job?.status === "completed" ? "bg-[#F5FCF7] border-success-90 border text-success-40" : "bg-accent-95 text-accent-20"} hidden items-center justify-center md:flex`}
                          >
                      {payment?.job?.status === "completed" ? (
                            <div className="flex items-center justify-center gap-2">
                              <CheckCircle2 className="h-5 w-5" />
                              <p>Job Completed</p>
                            </div>
                          ) : (
                            <div className="flex items-center justify-center gap-2">
                              <Info className="h-5 w-5" />
                              <p>Pending Approval</p>
                            </div>
                          )}
                          </div>
                          <div className="text-Regular-Body-Large">
                            {/* <h2 className="mb-2 text-Medium-Title-Large text-primary-10">
                    {payment?.user?.company_name}
                  </h2> */}
                            <p className="mb-2 text-Medium-Title-Large text-primary-10">
                              {payment?.job?.user?.company_name}
                            </p>
                            <p className="mb-1 text-neutral-40">
                              <span className="text-neutral-10">Job Title:</span>{" "}
                              {payment?.job?.title}
                            </p>
                          
                            <p className="text-neutral-40">
                              <span className="text-neutral-10">Payment:</span>{" "}
                              <span className="text-primary-40">

                              {formatToNaira(payment?.job?.salary)}
                              </span>
                            </p>
                            {payment?.payment_request && (
                              <>
                                <p className="text-neutral-40">
                                  <span className={`text-neutral-10`}>
                                    {`Employer Status: `}
                                  </span>
                                  <span
                                    className={`${payment?.employer_review === "rejected" ? "text-error-60" : payment?.employer_review === "pending" ? "text-accent-60" : "text-success-40"} capitalize`}
                                  >
                                    {payment?.employer_review}
                                  </span>
                                </p>
                                <p className="text-neutral-40">
                                  <span className="text-neutral-10">
                                    Admin Status:{" "}
                                  </span>

                                  <span
                                    className={`${payment?.admin_review === "rejected" ? "text-error-60" : payment?.admin_review === "pending" ? "text-accent-60" : "text-success-40"} capitalize`}
                                  >
                                    {payment?.admin_review}
                                  </span>
                                </p>
                              </>
                            )}
                          </div>
                        </div>
                        <div className="mt-4 flex justify-center">
                          <button
                            className="rounded-full bg-primary-40 px-4 py-2 text-Medium-Body-Small text-primary-100"
                          >
                            Request Payment
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="h-auto w-full">
                  <EmptyState
                    img="/images/emptyJob.svg"
                    description="No payment available"
                  // subDescription={
                  //   <p>
                  //     Looks like you have not created any support yet. <br /> When
                  //     you do it will appear hear.
                  //   </p>
                  // }
                  />
                </div>
              )}
            </TabPanel>
            <TabPanel>
              <div className="space-y-1 !mb-[2rem]">
                <h1 className="text-Semi-bold-Headline-Medium text-primary-10">Payment History</h1>
                <p className="text-Regular-Body-Large text-neutral-40">Log of every payment you&apos;ve earned from jobs.</p>
              </div>
              <PaymentHistory />
            </TabPanel>
            <TabPanel>
              <div className="space-y-1 !mb-[2rem]">
                <h1 className="text-Semi-bold-Headline-Medium text-primary-10">Withdrawal Account</h1>
                <p className="text-Regular-Body-Large text-neutral-40">This is where your funds that have been paid by your employer will be sent to when you complete a project.</p>
              </div>
              <WithdrawalSettings />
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
              {payment?.title}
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
