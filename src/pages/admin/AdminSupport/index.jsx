import { useState, useEffect, useCallback } from "react";
import Button from "../../../components/Button";
import AdminUpperLayout from "../../../components/AdminUpperLayout";
import PageTitle from "../../../components/PageTitle";
import { toast } from "react-toastify";
import { useGetSupportMutation } from "../../../redux/profileSlice";
import { useGetExportMutation } from "../../../redux/adminSlice";
import FilterComponent from "./FilterComponent";
import SupportCard from "./SupportCard";
import Loading from "../../../components/Loading";
import { AdminEmptyState } from "../../../components/admin-empty-state";

const SUPPORT_PAGE_SIZE = 10;

const AdminSupport = () => {
  const [tickets, setTickets] = useState([]);
  const [page, setPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const [getSupports, { isLoading: supportsLoading }] = useGetSupportMutation();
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
        category:
          selectedCategory !== "All Categories"
            ? selectedCategory.toLowerCase()
            : undefined,
      };

      const response = await getSupports(params).unwrap();
      const list = Array.isArray(response) ? response : response?.results ?? response?.data ?? [];
      setTickets(list);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    }
  }, [
    searchQuery,
    selectedCategory,
    selectedStatus,
    getSupports,
  ]);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  useEffect(() => {
    setPage(0);
  }, [searchQuery, selectedCategory, selectedStatus]);

  const totalPages = Math.max(1, Math.ceil(tickets.length / SUPPORT_PAGE_SIZE));
  const paginatedTickets = tickets.slice(
    page * SUPPORT_PAGE_SIZE,
    (page + 1) * SUPPORT_PAGE_SIZE,
  );
  const showPagination = tickets.length > 0;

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
    <div className="flex w-full flex-col items-start gap-4 bg-inherit p-4 pb-8 md:gap-6 md:p-6 md:py-[0.5rem] md:pb-10">
      <AdminUpperLayout />
      <PageTitle
        className="w-full"
        tittle="Support Management"
        titleClassName="text-Semi-bold-Headline-Large"
      >
        <Button className="flex" onClick={handleExport} disabled={isExporting}>
          {isExporting ? "Exporting..." : "Export Tickets"}
        </Button>
      </PageTitle>

      <FilterComponent
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
      />

      <div className="flex w-full flex-col gap-4">
        {supportsLoading ? (
          <div className="grid min-h-[12rem] w-full place-items-center rounded-2xl bg-white py-12">
            <Loading />
          </div>
        ) : tickets.length === 0 ? (
          <AdminEmptyState
            hideTitle
            description="No support tickets to display. Tickets will appear here when users contact support."
          />
        ) : (
          paginatedTickets.map((ticket) => (
            <SupportCard
              key={ticket.id}
              ticket={ticket}
              fetchTickets={fetchTickets}
            />
          ))
        )}
      </div>
      {showPagination && (
        <div className="mt-4 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
          <Button
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            variant="outline"
          >
            Previous
          </Button>
          <span className="font-inter text-Regular-Body-Small text-neutral-40">
            Page {page + 1} of {totalPages}
          </span>
          <Button
            type="button"
            disabled={page >= totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            variant="outline"
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
};

export default AdminSupport;
