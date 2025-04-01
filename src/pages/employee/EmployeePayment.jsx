import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import Button from "../../components/Button";
import { DashboardCard } from "../employer/DashboardCard";
import { Info, Check } from "lucide-react";
import { WithdrawalSettings } from "../../components/employee/withdrawal-settings";
import { useState } from "react";
import EmployeePaymentModal from "../../components/employee/request-payment-modal";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";

const Payment = () => {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const payments = [
    {
      id: "1",
      role: "Carpenter",
      employee: "Kaye Henry",
      jobTitle: "Residential Housing Development",
      status: "Ongoing",
      payment: "N300,000",
    },
    {
      id: "2",
      role: "Structural Engineer",
      employee: "Adam Smith",
      jobTitle: "Commercial Office Construction",
      status: "Paid",
      payment: "N500,000",
    },
    {
      id: "3",
      role: "Structural Engineer",
      employee: "Adam Smith",
      jobTitle: "Commercial Office Construction",
      status: "Completed",
      payment: "N500,000",
    },
    {
      id: "4",
      role: "Structural Engineer",
      employee: "Adam Smith",
      jobTitle: "Commercial Office Construction",
      status: "Completed",
      payment: "N500,000",
    },
  ];
  const handleReviewPayment = (payment) => {
    setSelectedPayment(payment);
    setShowModal(true);
  };

  const handleApprovePayment = () => {
    // Add your payment approval logic here
    console.log("Approving payment for:", selectedPayment);
    setShowModal(false);
  };
  return (
    <div className="w-full">
      <div className="flex h-auto w-full flex-col items-start justify-between self-stretch bg-white p-[1rem] md:flex-row">
        {/* Search bar */}
        <EmployeeUpperLayout />

        <div className="mt-4 flex h-auto flex-col items-center justify-center gap-[1.5rem] md:mt-0 md:flex-row lg:w-1/3">
          <Button className="flex gap-[0.62rem] border border-primary-40 bg-white text-primary-40">
            <img src="/images/plus.svg" alt="Plus icon" />
            Post a Job
          </Button>

          <div>
            <p className="text-Medium-Body-Large text-primary-10">Blog</p>
          </div>

          <div className="relative h-fit w-fit">
            <img
              src="/images/bell.svg"
              alt="Notifications"
              className="h-[1.5rem] w-[1.55563rem]"
            />
            <span className="absolute -right-[7px] -top-[4px] flex h-[0.9375rem] w-[0.97225rem] flex-shrink-0 flex-col items-center justify-center rounded-[6.25rem] bg-accent-60 p-[0.625rem] text-center text-Medium-Body-Small text-white">
              0
            </span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex w-full flex-col items-center justify-between gap-[1rem] self-stretch md:flex-row">
        <DashboardCard
          bg="bg-[#DDE7C7]"
          title="Escrow Balance"
          number="2,000,000"
          percent="3%"
          icon="/images/dollar.png"
          numberColor="text-[#466804]"
          percentColor="text-[#007128]"
          iconColor="bg-primary-40"
        />
        <DashboardCard
          bg="bg-[#D7E6E6]"
          title="Pending Approvals"
          number="500k"
          percent="+22%"
          icon="/images/trade.png"
          numberColor="text-[#3B6768]"
          percentColor="text-[#007128]"
          iconColor="bg-secondary-50"
        />
        <DashboardCard
          bg="bg-[#FFD8B9]"
          title="Ongoing Projects"
          number="5"
          percent="+5%"
          icon="/images/warning.png"
          numberColor="text-[#CA5200]"
          percentColor="text-[#007128]"
          iconColor="bg-accent-30"
        />
        <DashboardCard
          bg="bg-[#C6ECCF]"
          title="Disputed Payments"
          number="0"
          percent="0%"
          icon="/images/danger.png"
          numberColor="text-[#008C3C]"
          percentColor="text-[#E52A25]"
          iconColor="bg-success-30"
        />
      </div>
      <section className="mt-4 flex w-full flex-col justify-center rounded-2xl bg-neutral-95 p-2 md:p-4">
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
                {payments.map((payment) => (
                  <div
                    key={payment.id}
                    className="rounded-xl bg-white p-6 shadow-lg"
                  >
                    <div className="flex items-start justify-between">
                      <div className="text-Regular-Body-Large">
                        <h2 className="mb-2 text-Medium-Title-Large text-primary-10">
                          {payment.role}
                        </h2>
                        <p className="mb-1 text-Regular-Body-Large text-neutral-20">
                          {payment.employee}
                        </p>
                        <p className="mb-1 text-neutral-40">
                          <span className="text-neutral-10">Job Title:</span>{" "}
                          {payment.jobTitle}
                        </p>
                        <p className="mb-1">
                          <span className="text-neutral-10">Status:</span>{" "}
                          <span
                            className={`${payment.status === "Ongoing" ? "text-error-60" : payment.status === "Completed" ? "text-accent-60" : "text-success-40"} `}
                          >
                            {payment.status}
                          </span>
                        </p>
                        <p className="text-neutral-40">
                          <span className="text-neutral-10">Payment:</span>{" "}
                          {payment.payment}
                        </p>
                      </div>
                      <div
                        className={`rounded-full p-3 ${payment.status === "Ongoing" ? "bg-accent-95" : "bg-success-90"} flex items-center justify-center`}
                      >
                        {payment.status === "Ongoing" ? (
                          <Info className="h-5 w-5 text-[#343330]" />
                        ) : (
                          <Check className="h-5 w-5 text-[#343330]" />
                        )}
                      </div>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <button
                        onClick={() =>
                          payment.status === "Completed" &&
                          handleReviewPayment(payment)
                        }
                        className={`rounded-full px-4 py-2 text-Medium-Body-Small text-primary-100 ${payment.status === "Ongoing" ? "bg-neutral-80" : payment.status === "Paid" ? "bg-secondary-40" : "bg-primary-40"}`}
                      >
                        {payment.status === "Ongoing"
                          ? "Request Payment"
                          : payment.status === "Paid"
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
          onApprove={handleApprovePayment}
        />
      )}
    </div>
  );
};

export default Payment;
