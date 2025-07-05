import { Tabs, TabList, TabPanel, Tab } from "react-tabs";
// import Search from "../../components/Search";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Info,
  Wallet,
} from "lucide-react";

import Loading from "../../components/Loading";
import { useGetJobsPaymentRequestsQuery } from "../../redux/employerSlice";
import { formatDate, formatToNaira } from "../../utils/date-formatter";
import PaymentModal from "../employer/payment-modal";
import { useState } from "react";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import AdminPendingPayoutsTable from "../../components/admin-pending-payouts-table";

const AdminPayment = () => {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const { data: payments, isLoading } = useGetJobsPaymentRequestsQuery();

  const handleReviewPayment = (payment) => {
    setSelectedPayment(payment);
    setShowModal(true);
  };

  console.log(payments);

  if (isLoading)
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  return (
    <div className="md:mx-auto md:w-[95%]">
      {/* Header Section */}
      {/* <div className="flex w-full flex-col gap-4 bg-white p-4 md:flex-row md:items-center md:justify-between">
        <div className="w-full md:w-2/3">
          <Search />
        </div>
        <div className="flex items-center justify-between gap-4 md:justify-end">
          <p className="hidden text-Medium-Body-Large text-primary-10 md:block">
            Blog
          </p>
          <div className="relative">
            <img
              src="/images/bell.svg"
              alt="Notifications"
              className="h-6 w-6"
            />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent-60 text-xs text-white">
              0
            </span>
          </div>
        </div>
      </div> */}
      <AdminUpperLayout />

      {/* Main Content */}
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
              <div className="flex w-full flex-col gap-4 md:gap-[2rem]">
                {payments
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
                      className="flex flex-col-reverse gap-4 rounded-[1rem] border border-[#507F80] bg-secondary-90 p-[1rem] md:flex-row md:items-center"
                    >
                      {/* Payment Details Card */}
                      <div className="flex w-full flex-col gap-4 rounded-xl bg-white p-4 shadow-lg md:w-1/2 md:p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex flex-col gap-1">
                            <p className="line-clamp-1 text-Medium-Title-Large">
                              {payment?.user?.company_name}
                            </p>
                            <p className="text-Semi-bold-Body-Large text-neutral-40">
                              Submitted: {formatDate(payment?.updated_at)}
                              {payment?.payment_request?.user?.current_role && (
                                <span>
                                  •
                                  {payment?.payment_request?.user?.current_role}
                                </span>
                              )}
                            </p>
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

                        <div className="flex flex-col gap-1">
                          <p className="text-Semi-bold-Body-Large">
                            <span className="text-Semi-bold-Body-Large text-neutral-10">
                              Job Title:
                            </span>
                            <span className="text-Regular-Body-Large">
                              {payment.title}
                            </span>
                          </p>
                          <p className="text-Semi-bold-Body-Large">
                            <span className="text-Semi-bold-Body-Large text-neutral-10">
                              Employee:
                            </span>
                            <span className="text-Regular-Body-Large">
                              {payment?.payment_request?.user.name}
                              {payment?.payment_request?.user?.last_name}
                            </span>
                          </p>
                          <p className="text-Semi-bold-Body-Large">
                            <span className="text-Semi-bold-Body-Large text-neutral-10">
                              Job Status:
                            </span>{" "}
                            <span
                              className={`${payment.status === "active" ? "text-accent-70" : "text-success-50"} `}
                            >
                              {payment.status === "active"
                                ? "Ongoing"
                                : "Completed"}
                            </span>
                          </p>
                          <p className="text-neutral-40">
                            <span
                              className={`text-Semi-bold-Body-Large text-neutral-10`}
                            >
                              {`Employer Status: `}
                            </span>
                            <span
                              className={`${payment?.payment_request?.employer_review === "rejected" ? "text-error-60" : payment?.payment_request?.employer_review === "pending" ? "text-accent-60" : "text-success-40"} text-Regular-Body-Large capitalize`}
                            >
                              {payment?.payment_request?.employer_review}
                            </span>
                          </p>
                          <p className="text-neutral-40">
                            <span className="text-Semi-bold-Body-Large text-neutral-10">
                              Admin Status:
                            </span>

                            <span
                              className={`${payment?.payment_request?.admin_review === "rejected" ? "text-error-60" : payment?.payment_request?.admin_review === "pending" ? "text-accent-60" : "text-success-40"} text-Regular-Body-Large capitalize`}
                            >
                              {payment?.payment_request?.admin_review}
                            </span>
                          </p>
                        </div>

                        <div className="mt-2 flex flex-row items-center justify-between gap-4 md:mt-4">
                          <h3 className="text-xs font-bold text-primary-10 md:text-Semi-bold-Title-Large">
                            <span className="md:text-Regular-Title-Large">
                              Amount Due:
                            </span>{" "}
                            {formatToNaira(payment?.salary)}
                          </h3>
                          <button
                            disabled={
                              payment.status === "active" ||
                              payment?.payment_request?.admin_review ===
                                "approved"
                            }
                            className={`w-full rounded-full p-2 text-Medium-Body-Small text-primary-100 lg:w-4/5 ${
                              payment?.status === "active" ||
                              payment?.payment_request?.admin_review ===
                                "approved"
                                ? "cursor-not-allowed bg-primary-70 text-white"
                                : payment?.status === "completed"
                                  ? "bg-primary-40"
                                  : ""
                            }`}
                            onClick={() =>
                              payment.status === "completed"
                                ? handleReviewPayment(payment)
                                : null
                            }
                          >
                            {!payment.payment_request ? (
                              <span>
                                {payment?.status === "completed"
                                  ? "Review Payment"
                                  : payment?.status === "active"
                                    ? "Review Payment"
                                    : ""}
                              </span>
                            ) : (
                              <span>
                                {" "}
                                {payment?.payment_request?.admin_review ===
                                "pending"
                                  ? "Review Payment"
                                  : "Review Payment"}
                              </span>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Account Overview Card */}
                      <div className="flex w-full flex-col gap-4 rounded-xl bg-secondary-40 p-4 md:w-1/2 md:p-6">
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-95 text-secondary-50">
                            <Wallet className="h-5 w-5" />
                          </span>
                          <h2 className="text-Medium-Title-Small text-white md:text-Medium-Title-Large">
                            Account Overview
                          </h2>
                        </div>
                        <div className="flex w-full flex-col gap-4">
                          <div className="flex flex-col gap-2 rounded-lg bg-secondary-90 p-4">
                            <p className="flex items-center justify-center gap-2 text-Medium-Title-Small text-secondary-50">
                              <ArrowDownRight className="h-4 w-4" />
                              <span>Escrow Account</span>
                            </p>
                            <h3 className="text-center text-Medium-Title-Medium">
                              {formatToNaira(payment?.employer_wallet)}
                            </h3>
                          </div>
                          <div className="flex flex-col gap-2 rounded-lg bg-secondary-90 p-4">
                            <p className="flex items-center justify-center gap-2 text-Medium-Title-Small text-secondary-50">
                              <ArrowUpRight className="h-4 w-4" />
                              <span>Pending</span>
                            </p>
                            <h3 className="text-center text-Medium-Title-Medium">
                              {payment?.payment_request?.admin_review ===
                              "approved"
                                ? "₦0.00"
                                : formatToNaira(payment?.salary)}
                            </h3>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </TabPanel>
            <TabPanel className="bg-neutral-95 p-5 rounded-lg">
              <AdminPendingPayoutsTable />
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
