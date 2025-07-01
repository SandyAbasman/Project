// import Search from "../../components/Search";

import { DashboardCard } from "./DashboardCard";
import { Info, CheckCircle2, Check } from "lucide-react";
import PaymentModal from "./payment-modal";
import { useState } from "react";
import Upperlayout from "../../components/Upperlayout";
import {
    useGetEmployerDashboardQuery,
    useGetJobsPaymentRequestsQuery,
} from "../../redux/employerSlice";
import Loading from "../../components/Loading";
import { formatToNaira } from "../../utils/date-formatter";
import EmptyState from "../../components/EmptyState";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import PaymentsTable from "../../components/employer/payment-history/payment-table";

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
        <div className="w-full 2xl:px-[2rem]">
            <Upperlayout />
            {/* <div className="mt-4 flex w-full flex-col items-center justify-between gap-[1rem] self-stretch md:flex-row"> */}
            <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                <DashboardCard
                    bg="bg-[#DDE7C7]"
                    title="Escrow Balance"
                    number={formatToNaira(dashboardData.balance)}
                    percent={`${dashboardData.balance_change >= 0 ? "+" : ""}${dashboardData.balance_change}%`}
                    icon="/images/dollar.png"
                    numberColor="text-[#466804]"
                    iconColor="bg-primary-40"
                    percentColor={
                        dashboardData.balance_change >= 0
                            ? "text-[#007128]"
                            : "text-[#E52A25]"
                    }
                />
                <DashboardCard
                    bg="bg-[#D7E6E6]"
                    title="Pending Approvals"
                    number={dashboardData.pending_approvals}
                    percent={`${dashboardData.pending_approvals_change >= 0 ? "+" : ""}${dashboardData.pending_approvals_change}%`}
                    icon="/images/trade.png"
                    numberColor="text-[#3B6768]"
                    iconColor="bg-secondary-50"
                    percentColor={
                        dashboardData.pending_approvals_change >= 0
                            ? "text-[#007128]"
                            : "text-[#E52A25]"
                    }
                />
                <DashboardCard
                    bg="bg-[#8DD7A3]"
                    title="Ongoing Projects"
                    titleColor="text-[#00230C]"
                    number={dashboardData.ongoing_projects}
                    percent={`${dashboardData.ongoing_projects_change >= 0 ? "+" : ""}${dashboardData.ongoing_projects_change}%`}
                    icon="/images/dashboardStar.svg"
                    numberColor="text-[#003B12]"
                    percentColor={
                        dashboardData?.ongoing_projects_change >= 0
                            ? "text-[#007128]"
                            : "text-[#E52A25]"
                    }
                />

                <DashboardCard
                    bg="bg-[#C6ECCF]"
                    title="Completed Projects"
                    number={dashboardData.disputed_payments}
                    percent={`+${dashboardData.disputed_payments_change}%`}
                    icon="/images/danger.png"
                    numberColor="text-[#008C3C]"
                    iconColor="bg-success-30"
                    percentColor={
                        dashboardData.disputed_payments_change >= 0
                            ? "text-[#007128]"
                            : "text-[#E52A25]"
                    }
                />
            </div>
            <section className="mt-4 flex w-full flex-col justify-center rounded-2xl bg-neutral-95 py-8 px-4 2xl:px-[1.5rem] md:py-[3rem]">
                <div>
                    <Tabs defaultIndex={0}>
                        <TabList className="mb-8 flex items-center overflow-x-auto gap-10">
                            <Tab
                                className="px-10 cursor-pointer rounded-full border border-primary-40 bg-primary-100 w-[300rem] xl:py-3 text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-95 hover:text-primary-40 focus:outline-none"
                                selectedClassName="!bg-primary-40 !text-white !border-primary-40"
                            >
                                Job Payment Requests
                            </Tab>
                            <Tab
                                className="px-10 cursor-pointer rounded-full border border-primary-40 bg-primary-100 w-[300rem] xl:py-3 text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none"
                                selectedClassName="!bg-primary-40 !text-white"
                            >
                                Talent Payment Requests
                            </Tab>
                            <Tab
                                className="px-10 cursor-pointer rounded-full border border-primary-40 bg-primary-100 w-[300rem] xl:py-3 text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none"
                                selectedClassName="!bg-primary-40 !text-white"
                            >
                                Transaction History
                            </Tab>
                            <Tab
                                className="px-10 cursor-pointer rounded-full border border-primary-40 bg-primary-100 w-[300rem] xl:py-3 text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none"
                                selectedClassName="!bg-primary-40 !text-white"
                            >
                                Bulk Labour Requests & Invoices
                            </Tab>
                        </TabList>
                        <TabPanel>
                            <div className="mb-6">
                                <h1 className="text-Semi-bold-Headline-Medium text-primary-10">
                                    Job Payment Requests
                                </h1>
                                <p className="mt-1 text-Regular-Body-Large text-neutral-40">
                                    A suitable candidate has been selected for your job role. Please proceed to make the agreed payment to move forward.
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
                                                className="rounded-xl bg-white p-6 shadow"
                                            >
                                                <div className="flex flex-col items-start md:flex-row-reverse md:justify-between">
                                                    <div
                                                        className={`rounded-full px-3 py-2 ${payment.status === "active" ? "bg-accent-95 text-accent-20" : "bg-[#F5FCF7] border-success-90 border text-success-40"} hidden items-center justify-center md:flex`}
                                                    >
                                                        {payment.status === "active" ? (
                                                            <div className="flex items-center justify-center gap-2">
                                                                <Info className="h-5 w-5" />
                                                                <p>Awaiting Payment</p>
                                                            </div>
                                                        ) : (
                                                            <div className="flex items-center justify-center gap-2">
                                                                <CheckCircle2 className="h-5 w-5" />
                                                                <p>Payment Completed</p>
                                                            </div>
                                                        )}
                                                    </div>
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

                                                        <p className="text-neutral-40">
                                                            <span className="text-neutral-10">Payment:</span>{" "}
                                                            {formatToNaira(payment?.salary)}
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
                                                </div>
                                                <div className="mt-14 flex">
                                                    <button
                                                        disabled={
                                                            payment.payment_request === null ||
                                                            payment.status === "active" ||
                                                            payment?.payment_request?.employer_review === "approved"
                                                        }
                                                        // className={`rounded-full px-4 py-2 text-Medium-Body-Small text-primary-100 ${
                                                        //   payment.status === "active"
                                                        //     ? "bg-neutral-80"
                                                        //     : "bg-primary-40"
                                                        // }`}
                                                        className={`rounded-full !w-full px-4 py-3 text-Medium-Body-Small text-primary-100 ${payment?.status === "active" || payment?.payment_request?.employer_review === "approved" || payment.payment_request === null ? "cursor-not-allowed bg-primary-70 text-white" : payment?.status === "completed" ? "bg-primary-40" : ""}`}
                                                        onClick={() =>
                                                            payment.status === "completed"
                                                                ? handleReviewPayment(payment)
                                                                : null
                                                        }
                                                    >
                                                        {!payment?.payment_request ? (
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
                                                                {payment?.payment_request?.employer_review ===
                                                                    "pending"
                                                                    ? "Review Payment"
                                                                    : "Review Payment"}
                                                            </span>
                                                        )}
                                                    </button>
                                                </div>
                                                <div className="flex gap-2 p-4 text-success-40 text-Regular-Body-Small bg-[#F5FCF7] mt-4 border border-success-90 rounded-lg">
                                                    <CheckCircle2 className="h-4 w-4" />
                                                    <p>Job is now active. The selected candidate will be notified to begin work.</p>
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
                                    Talent Payment Requests
                                </h1>
                                <p className="mt-1 text-Regular-Body-Large text-neutral-40">
                                    Review payment request from your employees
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
                                                        className={`rounded-full p-3 ${payment.status === "active" ? "bg-accent-95" : "bg-success-90"} hidden items-center justify-center md:flex`}
                                                    >
                                                        {payment.status === "active" ? (
                                                            <Info className="h-5 w-5 text-[#343330]" />
                                                        ) : (
                                                            <Check className="h-5 w-5 text-[#343330]" />
                                                        )}
                                                    </div>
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
                                                                {payment.status === "active"
                                                                    ? "Ongoing"
                                                                    : "Completed"}
                                                            </span>
                                                        </p>
                                                        <p className="text-neutral-40">
                                                            <span className="text-neutral-10">Payment:</span>{" "}
                                                            {formatToNaira(payment?.salary)}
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
                                                </div>
                                                <div className="mt-4 flex justify-end">
                                                    <button
                                                        disabled={
                                                            payment.payment_request === null ||
                                                            payment.status === "active" ||
                                                            payment?.payment_request?.employer_review === "approved"
                                                        }
                                                        // className={`rounded-full px-4 py-2 text-Medium-Body-Small text-primary-100 ${
                                                        //   payment.status === "active"
                                                        //     ? "bg-neutral-80"
                                                        //     : "bg-primary-40"
                                                        // }`}
                                                        className={`rounded-full px-4 py-2 text-Medium-Body-Small text-primary-100 ${payment?.status === "active" || payment?.payment_request?.employer_review === "approved" || payment.payment_request === null ? "cursor-not-allowed bg-primary-70 text-white" : payment?.status === "completed" ? "bg-primary-40" : ""}`}
                                                        onClick={() =>
                                                            payment.status === "completed"
                                                                ? handleReviewPayment(payment)
                                                                : null
                                                        }
                                                    >
                                                        {!payment?.payment_request ? (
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
                                                                {payment?.payment_request?.employer_review ===
                                                                    "pending"
                                                                    ? "Review Payment"
                                                                    : "Review Payment"}
                                                            </span>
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
                                    Transaction History
                                </h1>
                                <p className="mt-1 text-Regular-Body-Large text-neutral-40">
                                    View complete log of every job payment you&apos;ve made.
                                </p>

                                <PaymentsTable />
                            </div>
                        </TabPanel>
                        <TabPanel>
                            <div className="mb-6">
                                <h1 className="text-Semi-bold-Headline-Medium text-primary-10">
                                    Bulk Labor Requests & Invoices
                                </h1>
                                <p className="mt-1 text-Regular-Body-Large text-neutral-40">
                                    View complete log of every bulk labor requests and invoices you’ve created.
                                </p>
                            </div>
                        </TabPanel>
                    </Tabs>
                    {/* <button className="flex-1 rounded-full bg-primary-40 px-6 py-3 text-Medium-Body-Large text-white">
            Pending Payment Approvals
          </button> */}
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
