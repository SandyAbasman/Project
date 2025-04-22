import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
  Rectangle,
} from "recharts";
import { useGetDashboardGraphQuery } from "../../redux/adminSlice";
import { ArrowUp } from "lucide-react";
import Loading from "../../components/Loading";

const DashboardBarChart = ({ percent }) => {
  const { data: dashboardGraphData, isLoading } = useGetDashboardGraphQuery();

  if (isLoading)
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  // if (error) return <p>Error loading chart data.</p>;

  return (
    <div className="mb-20 h-[250px] w-full p-4">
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
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          margin={{
            left: -30,
          }}
          data={dashboardGraphData}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="jobs" fill="#466804" name="Posted Jobs" />
          <Bar dataKey="applications" fill="#9BB665" name="Applications" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DashboardBarChart;
