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
        <div className="mx-auto h-auto w-full rounded-2xl bg-white p-4 shadow-md md:px-10 md:py-8">
            <div className="min-w-0">
                {/* Figma 4982:10723 — 16px card radius; 4982:10728 — 8px control radius */}
                <div className="mb-6 flex min-w-0 flex-col gap-4 md:mb-8 md:flex-row md:items-center md:justify-between">
                    <h1 className="min-w-0 shrink-0 font-inter text-Medium-Title-Large text-neutral-20">
                        My payment history
                    </h1>

                    <div className="grid w-full min-w-0 grid-cols-2 gap-2 md:flex md:w-auto md:flex-nowrap md:items-center md:gap-4">
                        <div className="relative min-w-0">
                            <button
                                type="button"
                                onClick={() => {
                                    setIsDateDropdownOpen(!isDateDropdownOpen)
                                    setIsStatusDropdownOpen(false)
                                }}
                                className="flex h-[42px] w-full min-w-0 items-center justify-between gap-2 rounded-lg border border-neutral-90 bg-white px-2.5 py-2 text-left text-Regular-Body-Large text-neutral-30 hover:bg-neutral-98 focus:outline-none focus:ring-2 focus:ring-primary-40/30 md:w-auto md:min-w-[7rem]"
                            >
                                <span className="truncate">{dateFilter === "all" ? "Date" : dateFilter}</span>
                                <ChevronDown className="h-4 w-4 shrink-0" aria-hidden />
                            </button>

                            {isDateDropdownOpen && (
                                <div className="absolute left-0 top-full z-10 mt-1 min-w-full rounded-lg border border-neutral-90 bg-white shadow-lg md:left-auto md:right-0">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setDateFilter("all")
                                            setIsDateDropdownOpen(false)
                                        }}
                                        className="block w-full px-4 py-2 text-left text-neutral-30 hover:bg-neutral-98"
                                    >
                                        All Dates
                                    </button>
                                    {uniqueDates.map((date) => (
                                        <button
                                            key={date}
                                            type="button"
                                            onClick={() => {
                                                setDateFilter(date)
                                                setIsDateDropdownOpen(false)
                                            }}
                                            className="block w-full px-4 py-2 text-left text-neutral-30 hover:bg-neutral-98"
                                        >
                                            {date}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>


                        <div className="relative min-w-0">
                            <button
                                type="button"
                                onClick={() => {
                                    setIsStatusDropdownOpen(!isStatusDropdownOpen)
                                    setIsDateDropdownOpen(false)
                                }}
                                className="flex h-[42px] w-full min-w-0 items-center justify-between gap-2 rounded-lg border border-neutral-90 bg-white px-2.5 py-2 text-left text-Regular-Body-Large text-neutral-30 hover:bg-neutral-98 focus:outline-none focus:ring-2 focus:ring-primary-40/30 md:w-auto md:min-w-[7rem]"
                            >
                                <span className="truncate">{statusFilter === "all" ? "Status" : statusFilter}</span>
                                <ChevronDown className="h-4 w-4 shrink-0" aria-hidden />
                            </button>

                            {isStatusDropdownOpen && (
                                <div className="absolute right-0 top-full z-10 mt-1 min-w-full rounded-lg border border-neutral-90 bg-white shadow-lg md:min-w-[120px]">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setStatusFilter("all")
                                            setIsStatusDropdownOpen(false)
                                        }}
                                        className="block w-full px-4 py-2 text-left text-neutral-30 hover:bg-neutral-98"
                                    >
                                        All Status
                                    </button>
                                    {uniqueStatuses.map((status) => (
                                        <button
                                            key={status}
                                            type="button"
                                            onClick={() => {
                                                setStatusFilter(status)
                                                setIsStatusDropdownOpen(false)
                                            }}
                                            className="block w-full px-4 py-2 text-left text-neutral-30 hover:bg-neutral-98"
                                        >
                                            {status}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <button
                            type="button"
                            onClick={handleExport}
                            className="col-span-2 flex h-[42px] w-full items-center justify-center rounded-lg border border-neutral-90 bg-white px-2.5 py-2 text-Regular-Body-Large text-neutral-30 hover:bg-neutral-98 focus:outline-none focus:ring-2 focus:ring-primary-40/30 md:col-span-1 md:w-auto md:min-w-[6.75rem]"
                        >
                            Export
                        </button>
                    </div>
                </div>

                <div className="overflow-hidden rounded-lg bg-white shadow-sm">
                    <div className="-mx-1 overflow-x-auto overscroll-x-contain px-1 md:mx-0 md:px-0">
                        <table className="w-full min-w-[36rem] md:min-w-full">
                            <thead className="bg-primary-98">
                                <tr>
                                    <th className="px-3 py-2 text-left text-Semi-bold-Title-Medium text-neutral-40 md:px-6 md:py-4">
                                        Job Title
                                    </th>
                                    <th className="px-3 py-2 text-left text-Semi-bold-Title-Medium text-neutral-40 md:px-6 md:py-4">
                                        Date
                                    </th>
                                    <th className="px-3 py-2 text-left text-Semi-bold-Title-Medium text-neutral-40 md:px-6 md:py-4">
                                        Amount (₦)
                                    </th>
                                    <th className="px-3 py-2 text-left text-Semi-bold-Title-Medium text-neutral-40 md:px-6 md:py-4">
                                        Status
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-90">
                                {filteredData.length > 0 ? (
                                    filteredData.map((record) => (
                                        <tr key={record.id} className="hover:bg-neutral-98">
                                            <td className="px-3 py-2 text-Medium-Body-Large text-neutral-40 md:px-6 md:py-4">
                                                {record.jobTitle}
                                            </td>
                                            <td className="whitespace-nowrap px-3 py-2 text-Regular-Body-Large text-neutral-40 md:px-6 md:py-4">
                                                {record.date}
                                            </td>
                                            <td className="whitespace-nowrap px-3 py-2 text-Regular-Body-Large text-neutral-40 md:px-6 md:py-4">
                                                {formatAmount(record.amount)}
                                            </td>
                                            <td className="px-3 py-2 md:px-6 md:py-4">
                                                <span
                                                    className={`text-Regular-Body-Large ${getStatusColor(record.status)}`}
                                                >
                                                    {record.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-6 py-8 text-center text-neutral-40"
                                        >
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
