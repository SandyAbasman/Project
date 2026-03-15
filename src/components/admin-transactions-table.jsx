import { useEffect, useState } from "react";
import { formatAmount } from "../utils/date-formatter";
import { Button } from "./employer/payment-history/button";
import PaginationBtn from "./Button";

const PAGE_SIZE = 10;

const transactionLogs = [
  {
    id: "TX-000011",
    job: "Architect",
    talent: "Michael Adebayo",
    employer: "Premium Homes Ltd",
    amount: "100000",
    status: "Paid",
    date: "5/18/2025",
  },
  {
    id: "TX-000010",
    job: "Interior Designer",
    talent: "Grace Okoro",
    employer: "Luxury Interior",
    amount: "250000",
    status: "Paid",
    date: "5/18/2025",
  },
  {
    id: "TX-00009",
    job: "Supervisor",
    talent: "David Okafor",
    employer: "Build Solutions",
    amount: "500000",
    status: "Paid",
    date: "5/18/2025",
  },
  {
    id: "TX-00008",
    job: "Plumber",
    talent: "John Okoye",
    employer: "BuildPro Ltd",
    amount: "150000",
    status: "Pending",
    date: "5/18/2025",
  },
];

const PaymentTransactionLogTable = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(0);

  const filteredLogs = transactionLogs.filter((tx) => {
    const query = searchQuery.toLowerCase();
    return (
      tx.id.toLowerCase().includes(query) ||
      tx.job.toLowerCase().includes(query) ||
      tx.talent.toLowerCase().includes(query) ||
      tx.employer.toLowerCase().includes(query) ||
      tx.status.toLowerCase().includes(query) ||
      tx.date.toLowerCase().includes(query)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / PAGE_SIZE));
  const paginatedLogs = filteredLogs.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const showPagination = filteredLogs.length > 0;

  useEffect(() => {
    setPage(0);
  }, [searchQuery]);

  return (
    <div className="rounded-xl bg-white px-6 py-4">
      <div className="mb-4 mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h4 className="text-Medium-Title-Medium text-neutral-20">
            Payment Transaction Log
          </h4>
          <p className="text-sm text-neutral-40">
            Complete transaction history for all payments
          </p>
        </div>
        <div className="flex items-center gap-8 overflow-x-auto">
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e)=>setSearchQuery(e.target.value)}
            className="rounded-md border border-neutral-30 px-3 py-1.5 text-sm focus:outline-none"
          />
          <Button className="!rounded-full">
            Export
          </Button>
        </div>
      </div>
<div className="w-full overflow-x-auto">
       <table className="min-w-full">
        <thead className="w-full border-b border-gray-200 bg-primary-98">
          <tr>
            <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">
              Transaction ID
            </th>
            <th className="hidden px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40 md:table-cell">
              Job Title
            </th>
            <th className="hidden px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40 md:table-cell">
              Talent
            </th>
            <th className="hidden px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40 md:table-cell">
              Employer
            </th>
            <th className="hidden px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40 md:table-cell">
              Amount (₦)
            </th>
            <th className="hidden px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40 md:table-cell">
              Status
            </th>
            <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">
              Date Paid
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
           {paginatedLogs.length > 0 ? (
            paginatedLogs.map((tx) => (
            <tr key={tx.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm text-neutral-40">{tx.id}</td>
              <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">{tx.job}</td>
              <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">{tx.talent}</td>
              <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">{tx.employer}</td>
              <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">
                {formatAmount(tx.amount)}
              </td>
              <td className="hidden px-4 py-3 text-sm md:table-cell">
                <span
                  className={
                    tx.status === "Paid"
                      ? "text-success-40"
                      : "text-accent-60"
                  }
                >
                  {tx.status}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-neutral-40">{tx.date}</td>
            </tr>
          ))
          ) : (
            <tr>
              <td
                colSpan={7}
                className="px-4 py-6 text-center text-sm text-neutral-40"
              >
                No matching transactions found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      </div>
      {showPagination && (
        <div className="mt-4 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
          <PaginationBtn
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:opacity-50"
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
            className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:opacity-50"
          >
            Next
          </PaginationBtn>
        </div>
      )}
    </div>
  );
};

export default PaymentTransactionLogTable;
