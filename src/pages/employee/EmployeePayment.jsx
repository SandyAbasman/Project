import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { DashboardCard } from "../employer/DashboardCard";
import { Info, Check } from "lucide-react";
import { WithdrawalSettings } from "../../components/employee/withdrawal-settings";
import { useState } from "react";
import EmployeePaymentModal from "../../components/employee/request-payment-modal";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import Loading from "../../components/Loading";
import {
  useGetEmployeeJobsQuery,
  useGetEmployeePaymentDashboardQuery,
} from "../../redux/employeeSlice";
import { formatToNaira } from "../../utils/date-formatter";

const Payment = () => {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const { data: paymentDashboardData, isLoading } =
    useGetEmployeePaymentDashboardQuery();
  const { data: employeeJobs } = useGetEmployeeJobsQuery();

  console.log(employeeJobs);

  if (isLoading)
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
    <div className="mx-auto w-[100%] md:px-[1rem]">
      {/* <div className="flex h-auto w-full flex-col items-start justify-between self-stretch bg-white p-[1rem] md:flex-row"></div> */}
      <EmployeeUpperLayout />
      <div className="mt-4 flex w-full flex-col items-center justify-between gap-[1rem] self-stretch md:flex-row">
        <DashboardCard
          bg="bg-[#DDE7C7]"
          title="Total Earnings"
          number={paymentDashboardData.total_earnings}
          percent={`+${paymentDashboardData.total_earnings_change}%`}
          icon="/images/dollar.png"
          numberColor="text-[#466804]"
          percentColor="text-[#007128]"
          iconColor="bg-primary-40"
        />
        <DashboardCard
          bg="bg-[#D7E6E6]"
          title="Pending Payments"
          number={paymentDashboardData.pending_payments}
          percent={`+${paymentDashboardData.pending_payments_change}%`}
          icon="/images/trade.png"
          numberColor="text-[#3B6768]"
          percentColor="text-[#007128]"
          iconColor="bg-secondary-50"
        />
        <DashboardCard
          bg="bg-[#FFD8B9]"
          title="Ongoing Projects"
          number={paymentDashboardData.ongoing_projects}
          percent={`+${paymentDashboardData.ongoing_projects_change}%`}
          icon="/images/warning.png"
          numberColor="text-[#CA5200]"
          percentColor="text-[#007128]"
          iconColor="bg-accent-30"
        />
        <DashboardCard
          bg="bg-[#C6ECCF]"
          title="Completed Projects"
          number={paymentDashboardData.completed_projects}
          percent={`+${paymentDashboardData.completed_projects_change}%`}
          icon="/images/danger.png"
          numberColor="text-[#008C3C]"
          percentColor="text-[#E52A25]"
          iconColor="bg-success-30"
        />
      </div>
      <section className="mt-4 flex w-full flex-col justify-center rounded-2xl bg-neutral-95 p-2 md:p-4 md:px-[2rem]">
        <div className="mb-6">
          <h1 className="text-Semi-bold-Headline-Medium text-primary-10">
            Manage Payments
          </h1>
          <p className="mt-1 text-Regular-Body-Large text-neutral-40">
            Request for payments on completed projects
          </p>
        </div>

        <div>
          <Tabs defaultIndex={0}>
            <TabList className="mb-8 flex flex-col gap-4 md:flex-row">
              <Tab
                className="flex-1 cursor-pointer rounded-full border border-primary-40 bg-primary-100 px-6 py-3 text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-95 hover:text-primary-40 focus:outline-none"
                selectedClassName="!bg-primary-40 !text-white !border-primary-40"
              >
                My Jobs
              </Tab>
              <Tab
                className="flex-1 cursor-pointer rounded-full border border-primary-40 bg-primary-100 px-6 py-3 text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none"
                selectedClassName="!bg-primary-40 !text-white"
              >
                Funds Withdrawal Settings
              </Tab>
            </TabList>
            <TabPanel>
              <div className="grid gap-[2rem] space-y-4 md:grid-cols-2">
                {employeeJobs?.map((payment) => (
                  <div
                    key={payment.id}
                    className="rounded-xl bg-white p-6 shadow-lg"
                  >
                    <div className="flex items-start justify-between">
                      <div className="text-Regular-Body-Large">
                        {/* <h2 className="mb-2 text-Medium-Title-Large text-primary-10">
                          {payment.user.role}
                        </h2> */}
                        <p className="mb-1 text-Regular-Body-Large text-neutral-20">
                          {payment?.user?.company_name}
                        </p>
                        <p className="mb-1 text-neutral-40">
                          <span className="text-neutral-10">Job Title:</span>{" "}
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
                        <p className="text-neutral-40">
                          <span className="text-neutral-10">Payment:</span>{" "}
                          {formatToNaira(payment.salary)}
                        </p>
                        <p className="text-neutral-40">
                          <span className="text-neutral-10">
                            Employer Status:
                          </span>{" "}
                          Approved
                        </p>
                        <p className="text-neutral-40">
                          <span className="text-neutral-10">Admin Status:</span>{" "}
                          {payment.admin_review}
                        </p>
                      </div>
                      <div
                        className={`rounded-full p-3 ${payment?.status === "active" ? "bg-accent-95" : "bg-success-90"} flex items-center justify-center`}
                      >
                        {payment?.status === "active" ? (
                          <Info className="h-5 w-5 text-[#343330]" />
                        ) : (
                          <Check className="h-5 w-5 text-[#343330]" />
                        )}
                      </div>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <button
                        disabled={payment?.status === "active"}
                        onClick={() =>
                          payment?.status !== "active" &&
                          handleReviewPayment(payment)
                        }
                        className={`rounded-full px-4 py-2 text-Medium-Body-Small text-primary-100 ${payment?.status === "active" ? "bg-neutral-80" : payment?.status === "completed" ? "bg-secondary-40" : "bg-primary-40"}`}
                      >
                        {payment?.status === "active"
                          ? "Request Payment"
                          : payment?.status === "completed"
                            ? "Payment Approved"
                            : "Review Payment"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </TabPanel>
            <TabPanel>
              <WithdrawalSettings />
            </TabPanel>
          </Tabs>
        </div>
      </section>
      {showModal && (
        <EmployeePaymentModal
          payment={selectedPayment}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default Payment;
