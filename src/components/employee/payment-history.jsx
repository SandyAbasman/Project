"use client"

import { ChevronDown } from "lucide-react"
import { useState, useMemo } from "react"
import { formatToNaira, formatDate } from "../../utils/date-formatter"
 

export default function PaymentHistory({ paymentRequests }) {
    const [dateFilter, setDateFilter] = useState("all")
    const [statusFilter, setStatusFilter] = useState("all")
    const [isDateDropdownOpen, setIsDateDropdownOpen] = useState(false)
    const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false)

    // Get unique dates and statuses for filtering
    const uniqueDates = useMemo(() => {
        if (!paymentRequests) return []
        const dates = [...new Set(paymentRequests.map(payment => formatDate(payment.created_at)))]
        return dates
    }, [paymentRequests])

    const uniqueStatuses = useMemo(() => {
        if (!paymentRequests) return []
        const statuses = [...new Set(paymentRequests.map(payment => 
            payment.payment_complete === true ? "Paid" : "Pending"
        ))]
        return statuses
    }, [paymentRequests])

    // Filter payments based on selected filters
    const filteredPayments = useMemo(() => {
        if (!paymentRequests) return []
        
        return paymentRequests.filter(payment => {
            const paymentStatus = payment.payment_complete === true ? "Paid" : "Pending"
            const paymentDate = formatDate(payment.created_at)
            
            const statusMatch = statusFilter === "all" || paymentStatus === statusFilter
            const dateMatch = dateFilter === "all" || paymentDate === dateFilter
            
            return statusMatch && dateMatch
        })
    }, [paymentRequests, statusFilter, dateFilter])

    const getStatusColor = (status) => {
        return status === "Paid" ? "text-success-40" : "text-accent-60"
    }

    const handleExport = () => {
        // Export functionality can be implemented here
        console.log("Export functionality")
    }

    return (
        <div className="mx-auto h-auto w-full rounded-lg bg-white px-8 md:px-10 shadow-md py-8">
            <div>
               
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-Medium-Title-Medium text-neutral-20">My payment history</h1>

                    <div className="flex items-center gap-4">

                        <div className="relative">
                            <button
                                onClick={() => setIsDateDropdownOpen(!isDateDropdownOpen)}
                                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-neutral-30 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <span>{dateFilter === "all" ? "Date" : dateFilter}</span>
                                <ChevronDown className="w-4 h-4" />
                            </button>

                            {isDateDropdownOpen && (
                                <div className="absolute top-full mt-1 right-0 bg-white border border-gray-300 rounded-lg shadow-lg z-10 min-w-[150px]">
                                    <button
                                        onClick={() => {
                                            setDateFilter("all")
                                            setIsDateDropdownOpen(false)
                                        }}
                                        className="block w-full text-left px-4 py-2 hover:bg-gray-50 text-neutral-30"
                                    >
                                        All Dates
                                    </button>
                                    {uniqueDates.map((date) => (
                                        <button
                                            key={date}
                                            onClick={() => {
                                                setDateFilter(date)
                                                setIsDateDropdownOpen(false)
                                            }}
                                            className="block w-full text-left px-4 py-2 hover:bg-gray-50 text-neutral-30"
                                        >
                                            {date}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>


                        <div className="relative">
                            <button
                                onClick={() => setIsStatusDropdownOpen(!isStatusDropdownOpen)}
                                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-neutral-30 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <span>{statusFilter === "all" ? "Status" : statusFilter}</span>
                                <ChevronDown className="w-4 h-4" />
                            </button>

                            {isStatusDropdownOpen && (
                                <div className="absolute top-full mt-1 right-0 bg-white border border-gray-300 rounded-lg shadow-lg z-10 min-w-[120px]">
                                    <button
                                        onClick={() => {
                                            setStatusFilter("all")
                                            setIsStatusDropdownOpen(false)
                                        }}
                                        className="block w-full text-left px-4 py-2 hover:bg-gray-50 text-neutral-30"
                                    >
                                        All Status
                                    </button>
                                    {uniqueStatuses.map((status) => (
                                        <button
                                            key={status}
                                            onClick={() => {
                                                setStatusFilter(status)
                                                setIsStatusDropdownOpen(false)
                                            }}
                                            className="block w-full text-left px-4 py-2 hover:bg-gray-50 text-neutral-30"
                                        >
                                            {status}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                       
                        <button        
                            className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-neutral-30 hover:bg-gray-50 focus:outline-none focus:ring-2"
                        >
                            Export
                        </button>
                    </div>
                </div>


                <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-primary-98">
                                <tr>
                                    <th className="text-left py-4 px-6 text-Semi-bold-Title-Medium text-neutral-40">Job Title</th>
                                    <th className="text-left py-4 px-6 text-Semi-bold-Title-Medium text-neutral-40">Date</th>
                                    <th className="text-left py-4 px-6 text-Semi-bold-Title-Medium text-neutral-40">Amount (₦)</th>
                                    <th className="text-left py-4 px-6 text-Semi-bold-Title-Medium text-neutral-40">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {filteredPayments.length > 0 ? (
                                    filteredPayments.map((payment) => (
                                        <tr key={payment.id} className="hover:bg-gray-50">
                                            <td className="py-4 px-6 text-Medium-Body-Large text-neutral-40">{payment.job.title}</td>
                                            <td className="py-4 px-6 text-neutral-40">{formatDate(payment.created_at)}</td>
                                            <td className="py-4 px-6 text-neutral-40">{formatToNaira(payment.job.salary)}</td>
                                            <td className="py-4 px-6">
                                                <span className={`text-Regular-Body-Large ${getStatusColor(payment.payment_complete === true ? "Paid" : "Pending")}`}>{payment.payment_complete === true ? "Paid" : "Pending"}</span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                            <td colSpan={4} className="py-8 px-6 text-center text-neutral-40">
                                            No payment records found for the selected filters.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            
                <div className="mt-4 text-sm text-neutral-40">
                    Showing {filteredPayments?.length} of {paymentRequests?.length} records
                </div>
            </div>
        </div>
    )
}
