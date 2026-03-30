import { useState } from "react";
import { formatAmount } from "../utils/date-formatter"
import { Button } from "./employer/payment-history/button"
import PaginationBtn from "./Button";
import { AdminEmptyState } from "./admin-empty-state";

const PAGE_SIZE = 10;

const AdminCompletedPayoutsTable = ({ items = [] }) => {
  const [page, setPage] = useState(0);
  const completedPayouts = items;
  const totalPages = Math.max(1, Math.ceil(completedPayouts.length / PAGE_SIZE));
  const paginatedPayments = completedPayouts.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const showPagination = completedPayouts.length > 0;

  if (completedPayouts.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-4 md:rounded-xl md:px-6 md:py-4">
        <div className="pb-4 pt-2">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h4 className="text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">
                Completed Payouts
              </h4>
              <p className="max-w-[11rem] text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:max-w-none">
                View previously disbursed salaries
              </p>
            </div>
            <Button className="!rounded-full !px-6 !py-3">Export</Button>
          </div>
        </div>
        <AdminEmptyState
          hideTitle
          description="No completed payouts yet. Disbursed payments will be listed here."
        />
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white p-4 md:rounded-xl md:px-6 md:py-4">
      <div className="pb-4 pt-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h4 className="text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">
              Completed Payouts
            </h4>
            <p className="max-w-[11rem] text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:max-w-none">
              View previously disbursed salaries
            </p>
          </div>
          <Button className="!rounded-full !px-6 !py-3">Export</Button>
        </div>
      </div>

      {/* Mobile: Talent + Date paid only (Figma 4982:11552) */}
      <div className="md:hidden">
        <div className="flex flex-col gap-2 rounded-2xl bg-white">
          <div className="flex items-center justify-between bg-primary-98 py-2">
            <div className="w-[9.375rem] px-2.5 py-2.5">
              <span className="whitespace-nowrap text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">
                Talent
              </span>
            </div>
            <div className="w-[8.875rem] px-2.5 py-2.5">
              <span className="whitespace-nowrap text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">
                Date Paid
              </span>
            </div>
          </div>
          {paginatedPayments.map((payment) => (
            <div
              key={payment.id}
              className="flex items-center justify-between border-b border-neutral-90 py-2"
            >
              <div className="w-[9.375rem] px-2.5 py-2.5">
                <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
                  {payment.Talent}
                </span>
              </div>
              <div className="w-[8.875rem] px-2.5 py-2.5">
                <span className="whitespace-nowrap text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
                  {payment.datePaid ?? payment.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: full table */}
      <div className="hidden w-full overflow-x-auto md:block">
        <table className="w-full">
          <thead className="border-b border-gray-200 bg-primary-98">
            <tr>
              <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Talent</th>
              <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Job Title</th>
              <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Employer</th>
              <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Amount (N)</th>
              <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Status</th>
              <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Date Paid</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {paginatedPayments.map((payment) => (
              <tr key={payment.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-neutral-50">{payment.Talent}</td>
                <td className="px-6 py-4 text-sm text-neutral-40">{payment.job}</td>
                <td className="px-6 py-4 text-sm text-neutral-40">{payment.employerName}</td>
                <td className="px-6 py-4 text-sm text-neutral-40">
                  {formatAmount(payment.amount)}
                </td>
                <td className="px-6 py-4 text-sm text-neutral-40">{payment.status}</td>
                <td className="px-6 py-4 text-sm text-neutral-40">
                  {payment.datePaid ?? payment.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showPagination && (
        <div className="mt-4 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
          <PaginationBtn
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            variant="outline"
          >
            Previous
          </PaginationBtn>
          <span className="font-inter text-Regular-Body-Small text-neutral-40">
            Page {page + 1} of {totalPages}
          </span>
          <PaginationBtn
            type="button"
            disabled={page >= totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            variant="outline"
          >
            Next
          </PaginationBtn>
        </div>
      )}
               </div>
  )
}

export default AdminCompletedPayoutsTable