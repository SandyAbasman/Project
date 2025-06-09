"use client"

import { useState, useMemo } from "react"
import { sampleClockInData, projectOptions, statusOptions } from "../data/sample-data"
import { StatusBadge } from "./status-badge"
import { ActionButtons } from "./actions-buttons"
import { Clock3 } from "lucide-react"

export default function ClockInAuditLog() {
    const [data, setData] = useState(sampleClockInData)
    const [filters, setFilters] = useState({
        project: "All Projects",
        status: "All Statuses",
        search: "",
    })

    const filteredData = useMemo(() => {
        return data.filter((record) => {
            const matchesProject = filters.project === "All Projects" || record.project === filters.project
            const matchesStatus = filters.status === "All Statuses" || record.status === filters.status.toLowerCase()
            const matchesSearch =
                filters.search === "" ||
                record.employee.toLowerCase().includes(filters.search.toLowerCase()) ||
                record.project.toLowerCase().includes(filters.search.toLowerCase())

            return matchesProject && matchesStatus && matchesSearch
        })
    }, [data, filters])

    const handleApprove = () => {
        setData((prev) => prev.map((record) => (record.id === id ? { ...record, status: "approved" } : record)))
    }

    const handleReject = () => {
        setData((prev) => prev.map((record) => (record.id === id ? { ...record, status: "rejected" } : record)))
    }

    return (
        <div className="bg-secondary-95 rounded-xl min-h-screen p-8 mt-8">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-3">
                        <Clock3 className="h-5 w-5 text-PrimaryColor" />
                        <h1 className="text-Semi-bold-Headline-Medium text-neutral-20">Clock-In Audit Log</h1>
                    </div>
                    <p className="text-Regular-Body-Large text-neutral-40">
                        All employee arrival times are captured and logged, regardless of approval status, for comprehensive audit
                        trails.
                    </p>
                </div>

                {/* Filters Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {/* Project Filter */}
                    <div className="relative">
                        <select
                            value={filters.project}
                            onChange={(e) => setFilters((prev) => ({ ...prev, project: e.target.value }))}
                            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 appearance-none"
                        >
                            {projectOptions.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                        <svg
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <polyline points="6,9 12,15 18,9" />
                        </svg>
                    </div>

                    {/* Status Filter */}
                    <div className="relative">
                        <select
                            value={filters.status}
                            onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))}
                            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 appearance-none"
                        >
                            {statusOptions.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                        <svg
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <polyline points="6,9 12,15 18,9" />
                        </svg>
                    </div>

                    {/* Search */}
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search"
                            value={filters.search}
                            onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
                            className="w-full px-4 py-3 pl-10 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        />
                        <svg
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.35-4.35" />
                        </svg>
                    </div>
                </div>

                {/* Table Section */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                    <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                        <h2 className="text-lg font-semibold text-gray-900">Clock-In History</h2>
                        <button className="text-PrimaryColor font-medium">View All</button>
                    </div>

                    {/* Desktop Table */}
                    <div className="hidden lg:block overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-primary-98">
                                <tr>
                                    <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40 uppercase tracking-wider">
                                        Employee
                                    </th>
                                    <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40 uppercase tracking-wider">
                                        Project
                                    </th>
                                    <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40 uppercase tracking-wider">
                                        Location
                                    </th>
                                    <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40 uppercase tracking-wider">
                                        Date
                                    </th>
                                    <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40 uppercase tracking-wider">
                                        Request Time
                                    </th>
                                    <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40 uppercase tracking-wider">
                                        Approval Time
                                    </th>
                                    <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredData.map((record) => (
                                    <tr key={record.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-Medium-Body-Large text-neutral-50">{record.employee}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-50">{record.project}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-50">{record.location}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-50">{record.date}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-50">{record.requestTime}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-50">{record.approvalTime}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-50">
                                            {record.status === "pending" ? (
                                                <ActionButtons
                                                    status={record.status}
                                                    onApprove={() => handleApprove(record.id)}
                                                    onReject={() => handleReject(record.id)}
                                                />
                                            ) : (
                                                <StatusBadge status={record.status} />
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile Cards */}
                    <div className="lg:hidden">
                        {filteredData.map((record) => (
                            <div key={record.id} className="p-6 border-b border-gray-200 last:border-b-0">
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="font-semibold text-gray-900">{record.employee}</h3>
                                    {record.status === "pending" ? (
                                        <ActionButtons
                                            status={record.status}
                                            onApprove={() => handleApprove(record.id)}
                                            onReject={() => handleReject(record.id)}
                                        />
                                    ) : (
                                        <StatusBadge status={record.status} />
                                    )}
                                </div>
                                <div className="space-y-2 text-sm text-gray-600">
                                    <div>
                                        <span className="font-medium">Project:</span> {record.project}
                                    </div>
                                    <div>
                                        <span className="font-medium">Location:</span> {record.location}
                                    </div>
                                    <div>
                                        <span className="font-medium">Date:</span> {record.date}
                                    </div>
                                    <div className="flex flex-col lg:flex-row gap-2 mt-4 lg:mt-0 lg:gap-0 justify-between">
                                        <span>
                                            <span className="font-medium">Request:</span> {record.requestTime}
                                        </span>
                                        <span>
                                            <span className="font-medium">Approval:</span> {record.approvalTime}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredData.length === 0 && (
                        <div className="p-12 text-center text-gray-500">
                            <p>No records found matching your filters.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
