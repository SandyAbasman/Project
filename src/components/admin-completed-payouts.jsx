import { formatAmount } from "../utils/date-formatter"
import { Button } from "./employer/payment-history/button"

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
                               {initialPayments.map((payment) => (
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
                   </div>
               </div>
  )
}

export default AdminCompletedPayoutsTable