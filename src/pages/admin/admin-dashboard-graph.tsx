import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useGetDashboardGraphQuery } from "../../redux/adminSlice";
import { ArrowUp } from "lucide-react";
import Loading from "../../components/Loading";
import { AdminEmptyState } from "../../components/admin-empty-state";

const DashboardBarChart = ({ percent }) => {
  const { data: dashboardGraphData, isLoading } = useGetDashboardGraphQuery();

  if (isLoading)
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  // if (error) return <p>Error loading chart data.</p>;

  const chartData = Array.isArray(dashboardGraphData) ? dashboardGraphData : [];
  const chartEmpty = chartData.length === 0;

  return (
    <div className="mb-20 w-full p-4">
      <div className="mb-6 space-y-2">
        <h2 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">
          Job and Applications Overview
        </h2>
        <p className="flex items-center gap-1 text-Regular-Body-Medium text-neutral-40">
          <span className="text-success-40">
            <ArrowUp className="inline" /> {percent}
          </span>{" "}
          vs last week
        </p>
      </div>
      {chartEmpty ? (
        <AdminEmptyState
          hideTitle
          img="/images/emptyJob.svg"
          description="There isn’t enough activity yet to show jobs and applications over time."
        />
      ) : (
        <>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                margin={{
                  left: -30,
                }}
                data={chartData}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="jobs" fill="#466804" name="Posted Jobs" />
                <Bar dataKey="applications" fill="#9BB665" name="Applications" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div
            className="mt-4 flex flex-wrap items-center gap-x-[38px] gap-y-2"
            role="group"
            aria-label="Chart legend"
          >
            <div className="flex items-center gap-2.5">
              <span
                className="inline-block h-[9px] w-[14px] shrink-0 rounded-full bg-[#466804]"
                aria-hidden
              />
              <span className="text-Regular-Body-Small tracking-[0.5px] text-primary-10 opacity-70">
                Posted Jobs
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <span
                className="inline-block h-[9px] w-[14px] shrink-0 rounded-full bg-[#9BB665]"
                aria-hidden
              />
              <span className="text-Regular-Body-Small tracking-[0.5px] text-primary-10 opacity-70">
                Applications
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardBarChart;
