import { useState } from "react";
import { formatAmount, formatDate } from "../utils/date-formatter";
import { Button } from "./employer/payment-history/button";
import Loading from "./Loading";
import EmptyState from "./EmptyState";


const PaymentTransactionLogTable = ({ data, isLoading }) => {
      const [searchQuery, setSearchQuery] = useState("");
      if (isLoading) {
        return (
          <div className="grid min-h-screen w-full place-items-center">
            <Loading />
          </div>
        );
      }

  if(data.length === 0) return <EmptyState />
  const filteredLogs = data?.filter((tx) => {
    const query = searchQuery.toLowerCase();
    return (
      (tx.job?.title?.toLowerCase() || "").includes(query) ||
      (tx.user?.name?.toLowerCase() || "").includes(query) ||
      (tx.user?.company_name?.toLowerCase() || "").includes(query) ||
      (tx.job?.salary?.toString().toLowerCase() || "").includes(query)
    );
  });
  return (
    <div className="rounded-xl bg-white px-6 py-4">
      <div className="mb-4 flex flex-col justify-between gap-4 md:flex-row md:items-center">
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
           {filteredLogs.length > 0 ? (
            filteredLogs.map((tx) => (
            <tr key={tx.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm text-neutral-40">{tx.id}</td>
              <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">{tx.job.title}</td>
              <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">{tx.user.name} {tx.user.last_name}</td>
              <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">{tx.user.company_name || "N/A"}</td>
              <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">
                {formatAmount(tx.job.salary)}
              </td>
              <td className="hidden px-4 py-3 text-sm md:table-cell">
                <span
                  className={
                    tx.payment_complete === true
                      ? "text-success-40"
                      : "text-accent-60"
                  }
                >
                  {tx.payment_complete === true ? "Paid" : "Pending"}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-neutral-40">{formatDate(tx.created_at)}</td>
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
    </div>
  );
};

export default PaymentTransactionLogTable;
