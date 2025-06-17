"use client"
import { useState } from "react"
import { Clock3 } from "lucide-react"
import EmployeeEmptyClockInAuditLog from "./employee-empty-clockin"

const clockInHistory = [

]

export default function EmployeeClockIn() {
    const [isOnSite, setIsOnSite] = useState(true)

    return (
        <div className="rounded-lg mt-10 p-6 space-y-6 bg-secondary-95">
            <div className="space-y-2">
                <div className="flex items-center gap-2">
                    <Clock3 className="h-5 w-5 text-primary-40" />
                    <h1 className="text-Semi-bold-Headline-Medium">Clock-In</h1>
                </div>
                <p className="text-neutral-40 text-Regular-Body-Large">Manage and track your attendance for this job here</p>
            </div>
            <div className="bg-secondary-100 rounded-lg p-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="space-y-1">
                        <h3 className="text-primary-40 text-Medium-Title-Medium">Current Status</h3>
                        <p className="text-sm">I am now {isOnSite ? "on-site" : "off-site"}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className={`text-sm font-medium ${!isOnSite ? "text-red-600" : "text-gray-500"}`}>
                            Off-Site
                        </span>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                className="sr-only peer"
                                checked={isOnSite}
                                onChange={(e) => setIsOnSite(e.target.checked)}
                            />
                            <div className="w-10 h-6 bg-gray-300 rounded-full peer peer-checked:bg-primary-40 peer-focus:outline-none transition-all"></div>
                            <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full shadow-sm peer-checked:translate-x-full transition-transform"></div>
                        </label>
                    </div>
                </div>
            </div>
            {clockInHistory.length == 0 ? (
                <EmployeeEmptyClockInAuditLog />
            ) : (
                <>
                    <div className="bg-white rounded-lg shadow-sm">
                        <div className="flex items-center justify-between border-b px-6 py-4">
                            <h2 className="text-Medium-Title-Medium text-neutral-20">My Clock-In History</h2>
                            <button className="text-Regular-Body-Large text-primary-40">
                                View All

                            </button>
                        </div >
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-primary-98">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-neutral-40 text-Semi-bold-Title-Medium">Date</th>
                                        <th className="px-6 py-3 text-left text-neutral-40 text-Semi-bold-Title-Medium">Location</th>
                                        <th className="px-6 py-3 text-left text-neutral-40 text-Semi-bold-Title-Medium">Clock-In Time</th>
                                        <th className="px-6 py-3 text-left text-neutral-40 text-Semi-bold-Title-Medium">Approval Time</th>
                                        <th className="px-6 py-3 text-left text-neutral-40 text-Semi-bold-Title-Medium">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-100">
                                    {clockInHistory.map((entry, index) => (
                                        <tr key={index}>
                                            <td className="px-6 py-4 text-sm text-gray-700">{entry.date}</td>
                                            <td className="px-6 py-4 text-sm text-gray-700">{entry.location}</td>
                                            <td className="px-6 py-4 text-sm text-gray-700">{entry.clockInTime}</td>
                                            <td className="px-6 py-4 text-sm text-gray-700">{entry.approvalTime}</td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${entry.status === "On-Site"
                                                        ? "bg-green-100 text-green-800"
                                                        : "bg-red-100 text-red-800"
                                                        }`}
                                                >
                                                    {entry.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div >
                </>
            )
            }

        </div >
    )
}
