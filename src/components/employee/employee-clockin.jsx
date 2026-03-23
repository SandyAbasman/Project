import { useEffect, useState } from "react";
import { CheckCircle, Clock3, XCircle } from "lucide-react";
import EmployeeEmptyClockInAuditLog from "./employee-empty-clockin";
import {
  useClockInMutation,
  useGetEmployeePresenceMutation,
} from "../../redux/employeeSlice";
import { formatDate, formatNigeriaTime } from "../../utils/date-formatter";

export default function EmployeeClockIn({ project }) {
  const [clockIn, { isLoading, error }] = useClockInMutation();
  const [getJobPresence] = useGetEmployeePresenceMutation();
  const [clockInHistory, setClockInHistory] = useState([]);

  useEffect(() => {
    const fetchPresenceData = async () => {
      try {
        const result = await getJobPresence({
          project_id: project.id,
        }).unwrap();
        setClockInHistory(result || []);
      } catch (err) {
        console.error("Failed to fetch clock-in history", err);
      }
    };

    fetchPresenceData();
  }, [getJobPresence, project.id]);

  const handleToggle = async () => {
    try {
      await clockIn({ project_id: project.id });
      const result = await getJobPresence({ project_id: project.id }).unwrap();
      setClockInHistory(result || []);
    } catch (err) {
      console.error("Clock in/out failed", err);
    }
  };

  const currentStatus = clockInHistory[0]?.status || "offsite";
  const isOnSite = currentStatus === "onsite";

  return (
    <div className="mt-10 w-full space-y-6 rounded-lg bg-secondary-95 px-3 py-6 sm:px-4 md:p-6">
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
            {isOnSite ? (
              <p className="flex items-center gap-[0.62rem] text-success-40">
                <CheckCircle className="h-[1.5rem] w-[1.5rem]" />{" "}
                <span>on-site</span>
              </p>
            ) : (
              <p className="flex items-center gap-[0.62rem] text-error-40">
                <XCircle /> <span>off-site</span>
              </p>
            )}
            <label className="relative inline-flex cursor-pointer items-center">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={isOnSite}
                onChange={handleToggle}
                disabled={isLoading}
              />
              <div className="peer h-6 w-10 rounded-full bg-gray-300 transition-all peer-checked:bg-primary-40 peer-focus:outline-none"></div>
              <div className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-full"></div>
            </label>
          </div>
        </div>
        {error && (
          <p className="mt-2 text-sm text-red-500">
            Something went wrong. Please try again.
          </p>
        )}
      </div>

      {clockInHistory.length === 0 ? (
        <EmployeeEmptyClockInAuditLog />
      ) : (
        <div className="rounded-lg bg-white shadow-sm">
          <div className="flex items-center justify-between border-b px-6 py-4">
            <h2 className="text-Medium-Title-Medium text-neutral-20">
              My Clock-In History
            </h2>
            <button className="text-Regular-Body-Large text-primary-40">
              View All
            </button>
          </div>
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[36rem] divide-y divide-gray-200 md:min-w-full">
              <thead className="bg-primary-98">
                <tr>
                  <th className="px-3 py-3 text-left text-xs font-semibold leading-snug text-neutral-40 sm:px-4 md:px-6 md:text-Semi-bold-Title-Medium">
                    Date
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-semibold leading-tight text-neutral-40 sm:px-4 md:px-6 md:text-Semi-bold-Title-Medium md:leading-snug">
                    <span className="inline-block">
                      <span className="md:hidden">
                        Clock-In
                        <br />
                        Time
                      </span>
                      <span className="hidden md:inline">Clock-In Time</span>
                    </span>
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-semibold leading-tight text-neutral-40 sm:px-4 md:px-6 md:text-Semi-bold-Title-Medium md:leading-snug">
                    <span className="inline-block">
                      <span className="md:hidden">
                        Clock-Out
                        <br />
                        Time
                      </span>
                      <span className="hidden md:inline">Clock-Out Time</span>
                    </span>
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-semibold leading-tight text-neutral-40 sm:px-4 md:px-6 md:text-Semi-bold-Title-Medium md:leading-snug">
                    <span className="inline-block">
                      <span className="md:hidden">
                        Approval
                        <br />
                        Time
                      </span>
                      <span className="hidden md:inline">Approval Time</span>
                    </span>
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-semibold leading-tight text-neutral-40 sm:px-4 md:px-6 md:text-Semi-bold-Title-Medium md:leading-snug">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {clockInHistory.map((entry, index) => (
                  <tr key={index}>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-700 sm:px-4 md:px-6">
                      {formatDate(entry.created_at)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-700 sm:px-4 md:px-6">
                      {formatNigeriaTime(entry.clock_in)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-700 sm:px-4 md:px-6">
                      {entry.status === "offsite"
                        ? formatNigeriaTime(entry.clock_out)
                        : "--"}
                    </td>
                    <td className="min-w-[7rem] px-3 py-4 text-sm text-gray-700 sm:px-4 md:px-6">
                      {entry.approval_status === "approved" ? (
                        formatNigeriaTime(entry.approval_time)
                      ) : (
                        <p className="flex flex-col">
                          <span>{entry.approval_status}</span>
                          <span>
                            ({formatNigeriaTime(entry.approval_time)}){" "}
                          </span>
                        </p>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 sm:px-4 md:px-6">
                      <span
                        className={`inline-flex rounded-full px-2 py-1 text-Regular-Body-Large ${
                          entry.status === "onsite"
                            ? "text-green-800"
                            : "text-red-800"
                        }`}
                      >
                        {entry.status === "onsite" ? "On-site" : "Off-site"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
