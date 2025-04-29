// import Search from "../../components/Search";

import { DashboardCard } from "./DashboardCard";
import { Info, Check } from "lucide-react";
import PaymentModal from "./payment-modal";
import { useState } from "react";
import Upperlayout from "../../components/Upperlayout";
import {
  useGetEmployerDashboardQuery,
  useGetJobsPaymentRequestsQuery,
} from "../../redux/employerSlice";
import Loading from "../../components/Loading";
import { formatToNaira } from "../../utils/date-formatter";

const Payment = () => {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  // const [showAddFundsModal, setShowAddFundsModal] = useState(false);
  const { data: dashboardData, isLoading } = useGetEmployerDashboardQuery();

  const { data: paymentRequests, isLoading: isPaymentLoading } =
    useGetJobsPaymentRequestsQuery();
  // console.log(paymentRequests, "paymentRequests");

  if (isLoading || isPaymentLoading)
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );

  console.log(paymentRequests);

  // //   {
  // //     id: "1",
  // //     role: "Carpenter",
  // //     employee: "Kaye Henry",
  // //     jobTitle: "Residential Housing Development",
  // //     status: "Ongoing",
  // //     payment: "N300,000",
  // //   },
  // //   {
  // //     id: "2",
  // //     role: "Structural Engineer",
  // //     employee: "Adam Smith",
  // //     jobTitle: "Commercial Office Construction",
  // //     status: "Completed",
  // //     payment: "N500,000",
  // //   },
  // // ];
  // const paymentRequests = [
  //   {
  //     id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //     reference: "string",
  //     created_at: "2025-04-28T13:50:15.119Z",
  //     updated_at: "2025-04-28T13:50:15.119Z",
  //     user: {
  //       id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //       reference: "string",
  //       created_at: "2025-04-28T13:50:15.119Z",
  //       updated_at: "2025-04-28T13:50:15.119Z",
  //       photo: "string",
  //       name: "string",
  //       last_name: "string",
  //       company_name: "string",
  //       email: "user@example.com",
  //       phone: "string",
  //       years_of_experience: 0,
  //     },
  //     job: {
  //       title: "string",
  //       location: "string",
  //       type: "full_time",
  //       status: "active",
  //       salary: 0,
  //       description: "string",
  //       responsibilities: "string",
  //       requirements: "string",
  //       qualifications: "string",
  //       compensation: "string",
  //       skills: "string",
  //       id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //       reference: "string",
  //       created_at: "2025-04-28T13:50:15.119Z",
  //       updated_at: "2025-04-28T13:50:15.119Z",
  //       user: {
  //         id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //         reference: "string",
  //         created_at: "2025-04-28T13:50:15.120Z",
  //         updated_at: "2025-04-28T13:50:15.120Z",
  //         photo: "string",
  //         name: "string",
  //         last_name: "string",
  //         company_name: "string",
  //         email: "user@example.com",
  //         phone: "string",
  //         years_of_experience: 0,
  //       },
  //       applicants_count: 0,
  //       shortlisted_count: 0,
  //       saved: false,
  //       payment_complete: true,
  //       candidate_hired: true,
  //     },
  //     employee_proof_of_work: "string",
  //     employer_review: "string",
  //     employer_notes: "string",
  //     admin_review: "string",
  //     admin_notes: "string",
  //   },
  // ];

  const handleReviewPayment = (payment) => {
    setSelectedPayment(payment);
    setShowModal(true);
  };

  // const handleApprovePayment = () => {
  //   // Add your payment approval logic here
  //   console.log("Approving payment for:", selectedPayment);
  //   setShowModal(false);
  // };

  // const handleRejectPayment = () => {
  //   // Add your payment approval logic here
  //   console.log("Approving payment for:", selectedPayment);
  //   setShowModal(false);
  // };

  return (
    <div className="w-full md:px-[2rem]">
      <Upperlayout />
      <div className="mt-4 flex w-full flex-col items-center justify-between gap-[1rem] self-stretch md:flex-row">
        <DashboardCard
          bg="bg-[#DDE7C7]"
          title="Escrow Balance"
          number={formatToNaira(dashboardData.balance)}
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
          title="Completed Projects"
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
        </div>

        <div className="space-y-4 md:px-[1rem]">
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
                <div className="flex items-start justify-between">
                  <div className="text-Regular-Body-Large">
                    {/* <h2 className="mb-2 text-Medium-Title-Large text-primary-10">
                    {payment?.user?.company_name}
                  </h2> */}
                    <p className="mb-1 text-Medium-Body-Large">
                      <span className="text-neutral-20">Employee:</span>{" "}
                      {payment?.user?.company_name}
                    </p>
                    <p className="mb-1 text-neutral-40">
                      <span className="text-neutral-10">Job Title:</span>{" "}
                      {payment?.title}
                    </p>
                    <p className="mb-1">
                      <span className="text-neutral-10"> Job Status:</span>{" "}
                      <span
                        className={`${payment.status === "active" ? "text-accent-70" : "text-success-50"} capitalize`}
                      >
                        {payment.status === "active" ? "Ongoing" : "Completed"}
                      </span>
                    </p>
                    <p className="text-neutral-40">
                      <span className="text-neutral-10">Payment:</span>{" "}
                      {formatToNaira(payment.salary)}
                    </p>
                    {payment?.payment_request && (
                      <>
                        <p className="text-neutral-40">
                          <span className={`text-neutral-10`}>
                            {`Employer Status: `}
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
                      </>
                    )}
                  </div>
                  <div
                    className={`rounded-full p-3 ${payment.status === "active" ? "bg-accent-95" : "bg-success-90"} flex items-center justify-center`}
                  >
                    {payment.status === "active" ? (
                      <Info className="h-5 w-5 text-[#343330]" />
                    ) : (
                      <Check className="h-5 w-5 text-[#343330]" />
                    )}
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    disabled={
                      payment.status === "active" ||
                      payment?.payment_request.employer_review === "approved"
                    }
                    // className={`rounded-full px-4 py-2 text-Medium-Body-Small text-primary-100 ${
                    //   payment.status === "active"
                    //     ? "bg-neutral-80"
                    //     : "bg-primary-40"
                    // }`}
                    className={`rounded-full px-4 py-2 text-Medium-Body-Small text-primary-100 ${payment?.status === "active" || payment?.payment_request.employer_review === "approved" ? "bg-neutral-80" : payment?.status === "completed" ? "bg-primary-40" : ""}`}
                    onClick={() =>
                      payment.status === "completed"
                        ? handleReviewPayment(payment)
                        : null
                    }
                  >
                    {!payment.payment_request ? (
                      <span>
                        {payment?.status === "completed"
                          ? "Request Payment"
                          : payment?.status === "active"
                            ? "Review Payment"
                            : ""}
                      </span>
                    ) : (
                      <span>
                        {" "}
                        {payment?.payment_request?.employer_review === "pending"
                          ? "Review Payment"
                          : payment?.payment_request?.employer_review.toUpperCase()}
                      </span>
                    )}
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
        />
      )}
    </div>
  );
};

export default Payment;
