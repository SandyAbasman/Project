import { useState } from "react";
import { formatAmount } from "../utils/date-formatter"
import { Button } from "./employer/payment-history/button"
import PaginationBtn from "./Button";

const PAGE_SIZE = 10;

const initialPayments = [
    {
        id: "1",
        date: "May 21, 2025",
        job: "Residential Housing Development",
        amount: "100,000",
        status: "Paid",
        employerName: "Ayoola Ltd",
        Talent: "Jude Okoye",
    },
    {
        id: "2",
        date: "May 21, 2025",
        job: "Site Supervisor",
        amount: "150,000",
        status: "Paid",
        employerName: "Ayoola Ltd",
        Talent: "Jude Okoye",
    },
    {
        id: "3",
        date: "May 21, 2025",
        job: "Site Engineer",
        amount: "250,000",
        status: "Paid",
        employerName: "Ayoola Ltd",
        Talent: "Jude Okoye",
    },
    {
        id: "4",
        date: "May 21, 2025",
        job: "Supervisor",
        amount: "500,000",
        status: "Paid",
        employerName: "Ayoola Ltd",
        Talent: "Jude Okoye",
    },
    
]
const AdminCompletedPayoutsTable = () => {
  const [page, setPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(initialPayments.length / PAGE_SIZE));
  const paginatedPayments = initialPayments.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const showPagination = initialPayments.length > 0;

  return (
    <div className="bg-white rounded-xl px-6 py-4">
                   <div className="">
                    <div className="flex justify-between items-center mb-4 mt-4">
                        <div className="space-y-2">

                        <h4 className="text-Medium-Title-Medium text-neutral-20">Completed Payouts</h4>
                        <p className="text-neutral-40 text-Regular-Body-Large">View previously disbursed salaries</p>
                        </div>
                        <Button className="!rounded-full">Export</Button>
                    </div>
                       <table className="w-full overflow-x-auto">
                           <thead className="bg-primary-98 border-b border-gray-200">
                               <tr>
                                   <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Talent</th>
                                   <th className="hidden px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40 md:table-cell">Job Title</th>
                                   <th className="hidden px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40 md:table-cell">Employer</th>
                                   <th className="hidden px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40 md:table-cell">Amount (N)</th>
                                   <th className="hidden px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40 md:table-cell">Status</th>
                                   <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Date Paid</th>
                                 
                               </tr>
                           </thead>
                           <tbody className="divide-y divide-gray-200">
                               {paginatedPayments.map((payment) => (
                                   <tr key={payment.id} className="hover:bg-gray-50">
                                       <td className="px-6 py-4 text-sm text-neutral-50">{payment.Talent}</td>
                                       <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">{payment.job}</td>
                                       <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">{payment.employerName}</td>
                                       <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">
                                          {formatAmount(payment.amount)}
                                       </td>
                                       <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">{payment.status}</td>
                                       <td className="px-6 py-4 text-sm text-neutral-40">{payment.date}</td>
                                       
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
  )
}

export default AdminCompletedPayoutsTable