"use client"

import { ChevronDown } from "lucide-react"
import { useState, useMemo } from "react"
import UpcomingStyleEmptyState from "./UpcomingStyleEmptyState"
 


const mockData = [
    { id: 1, jobTitle: "Site Engineer", date: "May 20, 2025", amount: 100000, status: "Pending" },
    { id: 2, jobTitle: "Site Engineer", date: "May 20, 2025", amount: 250000, status: "Paid" },
    { id: 3, jobTitle: "Site Engineer", date: "May 20, 2025", amount: 100000, status: "Pending" },
    { id: 4, jobTitle: "Site Engineer", date: "May 20, 2025", amount: 100000, status: "Pending" },
    { id: 5, jobTitle: "Frontend Developer", date: "May 15, 2025", amount: 150000, status: "Paid" },
    { id: 6, jobTitle: "Backend Developer", date: "May 10, 2025", amount: 200000, status: "Pending" },
]

export default function PaymentHistory() {
    const [dateFilter, setDateFilter] = useState("all")
    const [statusFilter, setStatusFilter] = useState("all")
    const [isDateDropdownOpen, setIsDateDropdownOpen] = useState(false)
    const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false)

    // Get unique dates and statuses for filter options
    const uniqueDates = useMemo(() => {
        const dates = [...new Set(mockData.map((record) => record.date))]
        return dates.sort()
    }, [])

    const uniqueStatuses = useMemo(() => {
        return [...new Set(mockData.map((record) => record.status))]
    }, [])

    // Filter data based on selected filters
    const filteredData = useMemo(() => {
        return mockData.filter((record) => {
            const dateMatch = dateFilter === "all" || record.date === dateFilter
            const statusMatch = statusFilter === "all" || record.status === statusFilter
            return dateMatch && statusMatch
        })
    }, [dateFilter, statusFilter])

    const handleExport = () => {
        // Convert filtered data to CSV
        const headers = ["Job Title", "Date", "Amount (₦)", "Status"]
        const csvContent = [
            headers.join(","),
            ...filteredData.map((record) =>
                [record.jobTitle, record.date, record.amount.toLocaleString(), record.status].join(","),
            ),
        ].join("\n")

        // Create and download CSV file
        const blob = new Blob([csvContent], { type: "text/csv" })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = "payment-history.csv"
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        window.URL.revokeObjectURL(url)
    }

    const formatAmount = (amount) => {
        return amount.toLocaleString()
    }

    const getStatusColor = (status) => {
        return status === "Paid" ? "text-success-40" : "text-accent-60"
    }

    if (mockData.length === 0) {
        return (
            <UpcomingStyleEmptyState
                boxed
                title="No Payment History Yet"
                description="You have no payment history yet. When you do, it will appear here."
            />
        )
    }

    return (
        <div className="mx-auto h-auto w-full rounded-lg bg-white px-8 md:px-10 shadow-md py-8">
            <div>
               
                <div className="flex items-center justify-between mb-8">
                    <h1 className="font-inter text-Medium-Title-Large text-neutral-20">My payment history</h1>

                    <div className="flex items-center gap-4">

                        <div className="relative">
                            <button
                                onClick={() => {
                                    setIsDateDropdownOpen(!isDateDropdownOpen)
                                    setIsStatusDropdownOpen(false)
                                }}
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
                                onClick={() => {
                                    setIsStatusDropdownOpen(!isStatusDropdownOpen)
                                    setIsDateDropdownOpen(false)
                                }}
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
                            onClick={handleExport}
                            className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-neutral-30 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                                {filteredData.length > 0 ? (
                                    filteredData.map((record) => (
                                        <tr key={record.id} className="hover:bg-gray-50">
                                            <td className="py-4 px-6 text-Medium-Body-Large text-neutral-40">{record.jobTitle}</td>
                                            <td className="py-4 px-6 text-neutral-40">{record.date}</td>
                                            <td className="py-4 px-6 text-neutral-40">{formatAmount(record.amount)}</td>
                                            <td className="py-4 px-6">
                                                <span className={`text-Regular-Body-Large ${getStatusColor(record.status)}`}>{record.status}</span>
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
                    Showing {filteredData.length} of {mockData.length} records
                </div>
            </div>
        </div>
    )
}
