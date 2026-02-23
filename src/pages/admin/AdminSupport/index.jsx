import { useState, useEffect, useCallback } from "react";
import Button from "../../../components/Button";
import AdminUpperLayout from "../../../components/AdminUpperLayout";
import { toast } from "react-toastify";
import { useGetSupportMutation } from "../../../redux/profileSlice";
import { useGetExportMutation } from "../../../redux/adminSlice";
import FilterComponent from "./FilterComponent";
import SupportCard from "./SupportCard";

const AdminSupport = () => {
  const [tickets, setTickets] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const [selectedPriority, setSelectedPriority] = useState("All Priorities");
  const [getSupports] = useGetSupportMutation();
  const [isExporting, setIsExporting] = useState(false);
  const [getExport] = useGetExportMutation();

  const fetchTickets = useCallback(async () => {
    try {
      const params = {
        text: searchQuery,
        status:
          selectedStatus !== "All Statuses"
            ? selectedStatus.toLowerCase()
            : undefined,
        priority:
          selectedPriority !== "All Priorities"
            ? selectedPriority.toLowerCase()
            : undefined,
        category:
          selectedCategory !== "All Categories"
            ? selectedCategory.toLowerCase()
            : undefined,
      };

      const response = await getSupports(params).unwrap();
      setTickets(response);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    }
  }, [
    searchQuery,
    selectedCategory,
    selectedStatus,
    selectedPriority,
    getSupports,
  ]);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const jobResponse = await getExport({ type: "support" }).unwrap();
      const jobLink = document.createElement("a");
      jobLink.href = jobResponse;
      jobLink.setAttribute("download", "support.csv");
      document.body.appendChild(jobLink);
      jobLink.click();
      document.body.removeChild(jobLink);
      window.URL.revokeObjectURL(jobResponse);

      toast.success("Data exported successfully!");
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Failed to export data");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit md:px-4">
      <AdminUpperLayout />

      <div className="flex h-auto w-full flex-row items-center justify-start md:items-center md:justify-between">
        <div className="item-start flex w-full flex-shrink-0 flex-col gap-[0.5rem] md:w-full md:gap-[0.6875rem]">
          <div className="flex w-full items-center justify-between">
            <h2 className="text-Semi-bold-Title-Small text-primary-10 md:text-Semi-bold-Title-Large">
              Support Management
            </h2>
            <Button
              className="flex"
              onClick={handleExport}
              disabled={isExporting}
            >
              {isExporting ? "Exporting..." : "Export Data"}
            </Button>
          </div>
        </div>
      </div>

      <FilterComponent
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
        selectedPriority={selectedPriority}
        setSelectedPriority={setSelectedPriority}
      />

      <div className="flex w-full flex-col gap-[4rem]">
        {tickets.map((ticket) => (
          <SupportCard
            key={ticket.id}
            ticket={ticket}
            fetchTickets={fetchTickets}
          />
        ))}
      </div>
    </div>
  );
};

export default AdminSupport;
