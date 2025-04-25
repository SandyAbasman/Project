// import Search from "../../components/Search";

import { DashboardCard } from "./DashboardCard";
import { Info, Check } from "lucide-react";
import PaymentModal from "./payment-modal";
import { useState } from "react";
import AddFundsModal from "./AddFundsModal";
import Upperlayout from "../../components/Upperlayout";
import { useGetEmployerDashboardQuery, useGetPaymentRequestsQuery } from "../../redux/employerSlice";
import Loading from "../../components/Loading";

const Payment = () => {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showAddFundsModal, setShowAddFundsModal] = useState(false);
  const { data: dashboardData, isLoading } = useGetEmployerDashboardQuery();
  const { data: paymentRequests, isLoading: isPaymentLoading } = useGetPaymentRequestsQuery();
  console.log(paymentRequests, "paymentRequests");

  if (isLoading || isPaymentLoading)
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );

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
    <div className="w-full md:px-[2rem]">
      <Upperlayout />
      <div className="mt-4 flex w-full flex-col items-center justify-between gap-[1rem] self-stretch md:flex-row">
        <DashboardCard
          bg="bg-[#DDE7C7]"
          title="Escrow Balance"
          number={dashboardData.balance}
          percent={`+${dashboardData.balance_change}%`}
          icon="/images/dollar.png"
          numberColor="text-[#466804]"
          percentColor="text-[#007128]"
          iconColor="bg-primary-40"
        />
        <DashboardCard
          bg="bg-[#D7E6E6]"
          title="Pending Approvals"
          number={dashboardData.pending_approvals}
          percent={`+${dashboardData.pending_approvals_change}%`}
          icon="/images/trade.png"
          numberColor="text-[#3B6768]"
          percentColor="text-[#007128]"
          iconColor="bg-secondary-50"
        />
        <DashboardCard
          bg="bg-[#FFD8B9]"
          title="Ongoing Projects"
          number={dashboardData.ongoing_projects}
          percent={`+${dashboardData.ongoing_projects_change}%`}
          icon="/images/warning.png"
          numberColor="text-[#CA5200]"
          percentColor="text-[#007128]"
          iconColor="bg-accent-30"
        />
        <DashboardCard
          bg="bg-[#C6ECCF]"
          title="Disputed Payments"
          number={dashboardData.disputed_payments}
          percent={`+${dashboardData.disputed_payments_change}%`}
          icon="/images/danger.png"
          numberColor="text-[#008C3C]"
          percentColor="text-[#E52A25]"
          iconColor="bg-success-30"
        />
      </div>
      <section className="mt-4 flex w-full flex-col justify-center rounded-2xl bg-neutral-95 p-4 md:px-[1rem]">
        <div className="mb-6 md:px-[1rem]">
          <h1 className="text-Semi-bold-Headline-Medium text-primary-10">
            Manage Payments
          </h1>
          <p className="mt-1 text-Regular-Body-Large text-neutral-40">
            Approve payments for employees on completed projects
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:px-[1rem]">
          <button className="flex-1 rounded-full bg-primary-40 px-6 py-3 text-Medium-Body-Large text-white">
            Pending Payment Approvals
          </button>
          <button
            onClick={() => setShowAddFundsModal(true)}
            className="flex-1 rounded-full border border-primary-40 bg-white px-6 py-3 text-Medium-Body-Large text-primary-40"
          >
            Add Funds to your Escrow Wallet
          </button>
        </div>

        <div className="space-y-4 md:px-[1rem]">
          {payments.map((payment) => (
            <div key={payment.id} className="rounded-xl bg-white p-6 shadow-lg">
              <div className="flex items-start justify-between">
                <div className="text-Regular-Body-Large">
                  <h2 className="mb-2 text-Medium-Title-Large text-primary-10">
                    {payment.role}
                  </h2>
                  <p className="mb-1 text-Medium-Body-Large">
                    <span className="text-neutral-20">Employee:</span>{" "}
                    {payment.employee}
                  </p>
                  <p className="mb-1 text-neutral-40">
                    <span className="text-neutral-10">Job Title:</span>{" "}
                    {payment.jobTitle}
                  </p>
                  <p className="mb-1">
                    <span className="text-neutral-10">Status:</span>{" "}
                    <span
                      className={`${payment.status === "Ongoing" ? "text-accent-70" : "text-success-50"} `}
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
                  className={`rounded-full px-4 py-2 text-Medium-Body-Small text-primary-100 ${payment.status === "Ongoing"
                    ? "bg-neutral-80"
                    : "bg-primary-40"
                    }`}
                  onClick={() =>
                    payment.status === "Completed" &&
                    handleReviewPayment(payment)
                  }
                >
                  {payment.status === "Ongoing"
                    ? "Request Payment"
                    : "Review Payment"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      {showModal && (
        <PaymentModal
          payment={selectedPayment}
          onClose={() => setShowModal(false)}
          onApprove={handleApprovePayment}
        />
      )}
      {showAddFundsModal && (
        <AddFundsModal
          onClose={() => setShowAddFundsModal(false)}
          onAddFunds={() => {
            // Handle adding funds
            setShowAddFundsModal(false);
          }}
        />
      )}
    </div>
  );
};

export default Payment;
