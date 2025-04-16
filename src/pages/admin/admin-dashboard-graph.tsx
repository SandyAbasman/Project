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

    if (isLoading) return <div className="min-h-screen grid place-items-center w-full">
        <Loading />
    </div>
    // if (error) return <p>Error loading chart data.</p>;

    return (
        <div className="w-full h-[400px] p-4 mb-20">
            <div className="space-y-2 mb-6">

                <h2 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">Job and Applications Overview</h2>
                <p className="text-Regular-Body-Medium text-neutral-40 flex items-center gap-1">

                    <span className="text-success-40"><ArrowUp className="inline" /> {" "} {percent}</span> vs last week
                </p>
            </div>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart margin={{
                    left: -30,
                }} data={dashboardGraphData}>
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
