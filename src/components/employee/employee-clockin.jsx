"use client";
import { useState } from "react";
import { Clock3 } from "lucide-react";
import EmployeeEmptyClockInAuditLog from "./employee-empty-clockin";

const clockInHistory = [];

export default function EmployeeClockIn() {
  const [isOnSite, setIsOnSite] = useState(true);

  return (
    <div className="mt-10 w-full space-y-6 rounded-lg bg-secondary-95 p-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Clock3 className="h-5 w-5 text-primary-40" />
          <h1 className="text-Semi-bold-Headline-Medium">Clock-In</h1>
        </div>
        <p className="text-Regular-Body-Large text-neutral-40">
          Manage and track your attendance for this job here
        </p>
      </div>
      <div className="rounded-lg bg-secondary-100 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-Medium-Title-Medium text-primary-40">
              Current Status
            </h3>
            <p className="text-sm">
              I am now {isOnSite ? "on-site" : "off-site"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`text-sm font-medium ${!isOnSite ? "text-red-600" : "text-gray-500"}`}
            >
              Off-Site
            </span>
            <label className="relative inline-flex cursor-pointer items-center">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={isOnSite}
                onChange={(e) => setIsOnSite(e.target.checked)}
              />
              <div className="peer h-6 w-10 rounded-full bg-gray-300 transition-all peer-checked:bg-primary-40 peer-focus:outline-none"></div>
              <div className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-full"></div>
            </label>
          </div>
        </div>
      </div>
      {clockInHistory.length == 0 ? (
        <EmployeeEmptyClockInAuditLog />
      ) : (
        <>
          <div className="rounded-lg bg-white shadow-sm">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-Medium-Title-Medium text-neutral-20">
                My Clock-In History
              </h2>
              <button className="text-Regular-Body-Large text-primary-40">
                View All
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-primary-98">
                  <tr>
                    <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40">
                      Location
                    </th>
                    <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40">
                      Clock-In Time
                    </th>
                    <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40">
                      Approval Time
                    </th>
                    <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {clockInHistory.map((entry, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {entry.date}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {entry.location}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {entry.clockInTime}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {entry.approvalTime}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                            entry.status === "On-Site"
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
          </div>
        </>
      )}
    </div>
  );
}
