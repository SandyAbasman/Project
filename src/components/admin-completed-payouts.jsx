import { formatAmount, formatDate    } from "../utils/date-formatter"
import { Button } from "./employer/payment-history/button"

const AdminCompletedPayoutsTable = ({ data }) => {
  return (
    <div className="bg-white rounded-xl px-6 py-4">
                   <div className="">
                    <div className="flex justify-between items-center mb-4">
                        <div className="space-y-2">

                        <h4 className="text-Medium-Title-Medium text-neutral-20">Completed Payouts</h4>
                        <p className="text-neutral-40 text-Regular-Body-Large">View previously disbursed salaries</p>
                        </div>
                        <Button className="!rounded-full">Export</Button>
                    </div>
                    <div className="w-full overflow-x-auto">
                       <table className="min-w-full">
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
                               {data.map((payment) => (
                                   <tr key={payment.id} className="hover:bg-gray-50">
                                       <td className="px-6 py-4 text-sm text-neutral-50">{payment.user.name} {payment.user.last_name}</td>
                                       <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">{payment.job.title}</td>
                                       <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">{payment.user.company_name || "N/A"}</td>
                                       <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">
                                          {formatAmount(payment.job.salary)}
                                       </td>
                                       <td className="hidden px-6 py-4 text-sm text-neutral-40 md:table-cell">{payment.payment_complete === true ? "Paid" : "Pending"}</td>
                                       <td className="px-6 py-4 text-sm text-neutral-40">{formatDate(payment.created_at)}</td>
                                       
                                   </tr>
                               ))}
                           </tbody>
                       </table>
                       </div>
                   </div>
               </div>
  )
}

export default AdminCompletedPayoutsTable