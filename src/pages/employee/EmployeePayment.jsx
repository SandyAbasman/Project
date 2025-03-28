import { Tab, Tabs, TabList, TabPanel } from "react-tabs"
import Search from "../../components/Search";
import Button from "../../components/Button";
import { DashboardCard } from "../employer/DashboardCard";
import { Info, Check } from "lucide-react"
import WithdrawalSettings from "./withdrawal-settings";
import { useState } from "react";
import EmployeePaymentModal from "../../components/employee/request-payment-modal";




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
    ]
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
            <div className="flex h-auto w-full flex-col md:flex-row items-start justify-between self-stretch bg-white p-[1rem]">
                {/* Search bar */}
                <div className="lg:w-2/3">
                    <Search />
                </div>

                <div className="flex h-auto lg:w-1/3 flex-col md:flex-row items-center justify-center gap-[1.5rem] mt-4 md:mt-0">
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
            <div className="flex flex-col w-full md:flex-row items-center justify-between gap-[1rem] self-stretch mt-4">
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
            <section className="bg-neutral-95 rounded-2xl mt-4 p-4 flex justify-center w-full flex-col">
                <div className="mb-6">
                    <h1 className="text-Semi-bold-Headline-Medium text-primary-10">Manage Payments</h1>
                    <p className="text-neutral-40 mt-1 text-Regular-Body-Large">Request for payments on completed projects</p>
                </div>

                <div>
                    <Tabs defaultIndex={0}>
                        <TabList className="flex flex-col md:flex-row gap-4 mb-8">
                            <Tab className="cursor-pointer border-primary-40 border bg-primary-100 text-primary-40 transition-all duration-200 hover:bg-primary-95 hover:text-primary-40 text-Medium-Body-Large py-3 px-6 rounded-full flex-1 focus:outline-none"
                                selectedClassName="!bg-primary-40 !text-white !border-primary-40"
                            >
                                My Jobs
                            </Tab>
                            <Tab className="bg-primary-100 transition-all duration-200 hover:bg-primary-40 hover:text-white text-primary-40 py-3 px-6 rounded-full text-Medium-Body-Large border border-primary-40 flex-1 cursor-pointer focus:outline-none"
                                selectedClassName="!bg-primary-40 !text-white"
                            >
                                Funds Withdrawal Settings

                            </Tab>
                        </TabList>
                        <TabPanel>
                            <div className="space-y-4 grid md:grid-cols-2 gap-[2rem]">
                                {payments.map((payment) => (
                                    <div key={payment.id} className="bg-white p-6 rounded-xl shadow-lg">
                                        <div className="flex justify-between items-start">
                                            <div className="text-Regular-Body-Large">
                                                <h2 className="text-Medium-Title-Large text-primary-10 mb-2">{payment.role}</h2>
                                                <p className="mb-1 text-Regular-Body-Large text-neutral-20">
                                                    {payment.employee}
                                                </p>
                                                <p className="text-neutral-40 mb-1">
                                                    <span className="text-neutral-10">Job Title:</span> {payment.jobTitle}
                                                </p>
                                                <p className="mb-1">
                                                    <span className="text-neutral-10">Status:</span>{" "}
                                                    <span className={`${payment.status === "Ongoing" ? "text-error-60" : payment.status === "Completed" ? 'text-accent-60' : "text-success-40"} `}>
                                                        {payment.status}
                                                    </span>
                                                </p>
                                                <p className="text-neutral-40">
                                                    <span className="text-neutral-10">Payment:</span> {payment.payment}
                                                </p>
                                            </div>
                                            <div className={`rounded-full p-3 ${payment.status === "Ongoing" ? 'bg-accent-95' : 'bg-success-90'} flex items-center justify-center`}>
                                                {payment.status === "Ongoing" ? (
                                                    <Info className="h-5 w-5 text-[#343330]" />
                                                ) : (
                                                    <Check className="h-5 w-5 text-[#343330]" />
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex justify-end mt-4">
                                            <button
                                                onClick={() => payment.status === "Completed" && handleReviewPayment(payment)}
                                                className={`py-2 px-4 rounded-full text-Medium-Body-Small text-primary-100 ${payment.status === "Ongoing" ? "bg-neutral-80" : payment.status === "Paid" ? 'bg-secondary-40' : "bg-primary-40"}`}
                                            >
                                                {payment.status === "Ongoing" ? "Request Payment" : payment.status === "Paid" ? "Payment Approved" : "Review Payment"}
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
                   {
                    showModal &&(
                        <EmployeePaymentModal
                        payment={selectedPayment}
                        onClose={() => setShowModal(false)}
                        onApprove={handleApprovePayment}
                        />
                    )
                   }
        </div>
    );
};

export default Payment;
