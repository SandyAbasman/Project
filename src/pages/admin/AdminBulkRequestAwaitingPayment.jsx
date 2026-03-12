import { useState } from "react";
import { Link, useParams, useLocation } from "react-router";
import { ArrowLeft, Calendar, Check, Eye, FileText, X } from "lucide-react";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import Button from "../../components/Button";
import { Modal } from "../../components/employer/payment-history/modal";
import { ViewInvoiceModal } from "../../components/employer/ViewInvoiceModal";

/**
 * Admin Payment Management for a bulk labor request. Design: Figma 5356:52814
 * View Invoice opens Figma 5356:52828 (invoice modal).
 */
export function AdminBulkRequestAwaitingPayment() {
  const { requestId } = useParams();
  const { state } = useLocation();
  const request = state?.request ?? null;

  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [reminderMessage, setReminderMessage] = useState("");

  const id = requestId ?? request?.id ?? "B-0019";
  const employer = request?.employer ?? "ABC Ltd";
  const rolesLabel = request?.rolesRequested?.split(/[(\n]/)[0]?.trim() ?? "Plumber";

  // Dummy payment tracking data (no API yet)
  const totalAmount = 200000;
  const amountPaid = 100000;
  const outstanding = totalAmount - amountPaid;
  const paymentHistory = [
    { amount: 50000, method: "Card Payment", date: "7/7/2025" },
    { amount: 50000, method: "Bank Transfer", date: "7/7/2025" },
  ];

  const invoiceForModal = {
    billTo: employer,
    requestId: id,
    submittedDate: "2025-07-02",
    dueDate: "2025-07-09",
    paymentTerms: "Net 7 days",
    status: "Awaiting Payment",
    services: [{ role: rolesLabel, talents: 5, duration: "3 months", amount: 250000 }],
    adminResponse: "We have 5 plumbers available for your request.",
    available: 5,
    requested: 5,
    subtotal: 250000,
    total: 250000,
  };

  return (
    <div className="flex h-full w-full flex-col items-start gap-4 bg-inherit md:gap-6 md:p-6">
      <AdminUpperLayout />

      <div className="w-full space-y-6">
        {/* Page Header – Payment Management */}
        <div className="flex w-full flex-col gap-2">
          <div className="flex w-full items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="text-Semi-bold-Headline-Medium leading-9 text-primary-10">
                Payment Management
              </h1>
              <p className="text-Regular-Body-Large text-neutral-40">
                Manage invoices and payment history for this bulk request. All bulk order payments
                are tracked here separately from regular job payments.
              </p>
            </div>
            <Link
              to="/admin/bulk-labor-requests"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[100px] border border-primary-40 bg-white px-6 py-3 text-Medium-Body-Large font-medium tracking-[0.5px] text-primary-40 hover:bg-primary-100"
            >
              <ArrowLeft size={20} className="shrink-0" aria-hidden />
              Back to Dashboard
            </Link>
          </div>
        </div>

        {/* Bulk Request Overview Card */}
        <div className="w-full overflow-hidden rounded-2xl border border-neutral-90 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-90 bg-secondary-40 px-4 py-4">
            <h2
              className="font-semibold leading-6 tracking-[0.00938rem] text-white"
              style={{ fontFamily: "Inter", fontSize: "var(--Title-Medium-Size, 1rem)" }}
            >
              Payment Management
            </h2>
            <button
              type="button"
              onClick={() => setShowInvoiceModal(true)}
              className="inline-flex h-11 w-[22.875rem] max-w-full items-center justify-center gap-2.5 rounded-[6.25rem] border border-secondary-40 bg-primary-100 px-6 py-2 text-Medium-Body-Large font-medium text-secondary-40 hover:bg-secondary-98"
            >
              <Eye size={20} className="shrink-0" />
              View Invoice
            </button>
          </div>
          <div className="flex w-full flex-col gap-8 p-6">
            <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Invoice Amount</span>
                <span className="text-Medium-Title-Medium text-neutral-20">₦250,000</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Request ID</span>
                <span className="text-Medium-Title-Medium text-neutral-20">{id}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Small text-neutral-40">Status</span>
                <span className="inline-flex w-fit rounded-full bg-accent-30/20 px-3 py-1 text-Medium-Body-Large font-medium text-accent-30">
                  Awaiting Payment
                </span>
              </div>
            </div>
            <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Job Role</span>
                <span className="text-Medium-Title-Medium text-neutral-20">{rolesLabel}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Employer</span>
                <span className="text-Medium-Title-Medium text-neutral-20">{employer}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Total Roles</span>
                <span className="text-Medium-Title-Medium text-neutral-20">1</span>
              </div>
            </div>
            <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Date Submitted</span>
                <span className="text-Medium-Title-Medium text-neutral-20">2025-07-02</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Location</span>
                <span className="text-Medium-Title-Medium text-neutral-20">Lekki, Lagos</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Start Date</span>
                <span className="text-Medium-Title-Medium text-neutral-20">June 26th, 2025</span>
              </div>
            </div>
            <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Total Requested</span>
                <span className="text-Medium-Title-Medium text-secondary-40">5 Plumbers</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Available</span>
                <span className="text-Medium-Title-Medium text-success-40">5 Plumbers</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Shortfall</span>
                <span className="text-Medium-Title-Medium text-error-50">0</span>
              </div>
            </div>
            <div className="rounded-lg border border-neutral-90 bg-primary-100 p-4">
              <h3 className="mb-2 text-Semi-bold-Title-Medium text-neutral-20">
                Special Requirements
              </h3>
              <p className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
                All workers must have prior experience working on high-rise construction sites and
                must possess valid safety certification. Workers are required to bring their own
                personal protective equipment (PPE), including helmets, safety boots, and
                reflective vests. Preference will be given to candidates who can start within 48
                hours and are familiar with using scaffolding equipment.
              </p>
            </div>
          </div>
        </div>

        {/* Payment Tracking Card */}
        <div className="overflow-hidden rounded-2xl border border-neutral-90 bg-white">
          <div className="bg-secondary-40 px-4 py-4">
            <h2 className="text-Semi-bold-Title-Medium text-white">
              Payment Tracking - B-6417
            </h2>
          </div>
          <div className="flex flex-col gap-6 p-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Total Amount</span>
                <span className="text-Medium-Title-Medium text-neutral-20">
                  ₦{totalAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Amount Paid</span>
                <span className="text-Medium-Title-Medium text-success-40">
                  ₦{amountPaid.toLocaleString()}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Outstanding</span>
                <span className="text-Medium-Title-Medium text-error-50">
                  ₦{outstanding.toLocaleString()}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Small text-neutral-40">Status</span>
                <span className="text-Medium-Title-Medium font-medium text-error-50">
                  Part Payment
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-Regular-Body-Small text-neutral-40">Payment Progress</span>
              <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-90">
                <div
                  className="h-full rounded-full bg-success-40"
                  style={{ width: `${(amountPaid / totalAmount) * 100}%` }}
                />
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-Semi-bold-Title-Medium text-neutral-20">Payment History</span>
              <ul className="flex flex-col gap-2">
                {paymentHistory.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-between gap-4 rounded-lg border border-neutral-90 bg-secondary-95 px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-success-40">
                        <Check size={16} className="text-white" strokeWidth={3} aria-hidden />
                      </div>
                      <span className="text-Regular-Body-Large text-neutral-40">
                        <span className="font-medium text-neutral-20">
                          ₦{item.amount.toLocaleString()}
                        </span>{" "}
                        Paid via {item.method}
                      </span>
                    </div>
                    <span className="text-Regular-Body-Large text-neutral-40">{item.date}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Button
              type="button"
              onClick={() => setShowReminderModal(true)}
              className="w-full rounded-[100px] bg-primary-40 py-3 text-Medium-Body-Large font-medium text-white hover:bg-primary-50"
            >
              Send a Payment Reminder to Employer
            </Button>
          </div>
        </div>

        {/* Payment History Timeline Card – Figma 5356:52892 */}
        <div className="overflow-hidden rounded-2xl    bg-secondary-98">
          <div className=" px-4 py-4">
            <h2 className="text-Semi-bold-Title-Medium text-neutral-20">Payment History</h2>
          </div>
          <div className="flex flex-col gap-4 p-4">
            <div className="flex items-start gap-4 rounded-lg border-l-4 border-secondary-40 bg-secondary-95 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-40">
                <FileText size={20} className="text-white" aria-hidden />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Medium-Title-Medium text-neutral-20">Invoice Sent</span>
                <span className="text-Regular-Body-Large text-neutral-40">2025-06-26</span>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-lg border-l-4 border-accent-60 bg-accent-98 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-60">
                <Calendar size={20} className="text-white" aria-hidden />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Medium-Title-Medium text-neutral-20">Payment Pending</span>
                <span className="text-Regular-Body-Large text-accent-30">
                  Awaiting payment from employer
                </span>
              </div>
            </div>
            <p className="w-full rounded-lg  text-Regular-Body-Small text-secondary-50">
             <span className="text-black font-medium py-2">Note:</span>  Employer will be notified automatically when payment is marked as paid. All
              bulk order payments are tracked separately from regular job payments.
            </p>
          </div>
        </div>
      </div>

      <ViewInvoiceModal
        isOpen={showInvoiceModal}
        onClose={() => setShowInvoiceModal(false)}
        invoice={invoiceForModal}
      />

      <Modal
        isOpen={showReminderModal}
        onClose={() => {
          setShowReminderModal(false);
          setReminderMessage("");
        }}
        size="4xl"
        panelClassName="overflow-hidden rounded-2xl bg-white "
        contentClassName="p-0 sm:p-0"
      >
        <div className="flex w-full min-w-full  flex-col">
          {/* Dark teal header – full width, touches edges */}
          <div className="relative w-full bg-secondary-40 px-6 py-5 sm:px-8 sm:py-6">
            <div className="pr-10">
              <h2 className="text-Semi-bold-Headline-Small text-white sm:text-Semi-bold-Headline-Medium">
                Send Payment Reminder
              </h2>
              <p className="mt-1 text-Regular-Body-Large text-white">
                Send a payment reminder to the employer for their outstanding balance
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowReminderModal(false);
                setReminderMessage("");
              }}
              className="absolute right-4 top-4 rounded-md p-1.5 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
              aria-label="Close"
            >
              <X size={24} aria-hidden />
            </button>
          </div>
          {/* White body – full width, touches modal edges */}
          <div className="flex w-full flex-col gap-6 py-[1.5rem] px-[1.5rem]">
            {/* Row 1: Employer | Bulk Request ID | Status */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Small text-neutral-60">Employer</span>
                <span className="text-Medium-Body-Medium text-neutral-20">{employer}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Small text-neutral-60">Bulk Request ID:</span>
                <span className="text-Medium-Title-Medium font-semibold text-neutral-20">{id}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Small text-neutral-60">Status</span>
                <span className="text-Regular-Body-Small text-error-70">Outstanding Balance</span>
              </div>
            </div>
            {/* Row 2: Invoice Total | Amount Paid | Outstanding Balance */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Small text-neutral-60">Invoice Total</span>
                <span className="text-Medium-Body-Medium text-neutral-20">₦{totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Small text-neutral-60">Amount Paid</span>
                <span className="text-Medium-Title-Medium text-success-50">₦{amountPaid.toLocaleString()}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Small text-neutral-60">Outstanding Balance</span>
                <span className="text-Regular-Body-Small text-error-70">₦{outstanding.toLocaleString()}</span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="reminder-message" className="text-Medium-Body-Large text-neutral-20">
                Reminder Message:
              </label>
              <textarea
                id="reminder-message"
                rows={5}
                value={reminderMessage}
                onChange={(e) => setReminderMessage(e.target.value)}
                placeholder="Write a custom reminder here for the employer"
                className="w-full resize-y rounded-lg border border-neutral-90 bg-white px-4 py-3 text-Regular-Body-Large text-neutral-20 placeholder:text-Regular-Body-Large placeholder:text-neutral-60 outline-none focus:border-primary-40"
              />
            </div>
            <Button
              type="button"
              onClick={() => {
                setShowReminderModal(false);
                setReminderMessage("");
              }}
              className="w-full rounded-[100px] bg-primary-50 py-3 text-Medium-Body-Large font-medium text-white hover:bg-primary-60"
            >
              Send Reminder
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default AdminBulkRequestAwaitingPayment;
