import { useEffect, useState, useCallback } from "react";
import Button from "../../components/Button";
import { ChevronDown, Mail, Phone, TriangleAlert } from "lucide-react";
import {
  useGetEmployersMutation,
  useGetExportMutation,
  useUpdateUsersMutation,
} from "../../redux/adminSlice";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import Loading from "../../components/Loading";
import { toast } from "react-toastify";

const EMPLOYERS_PAGE_SIZE = 10;

function Employers() {
  const [page, setPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const [isExporting, setIsExporting] = useState(false);
  const [deleteEmployerId, setDeleteEmployerId] = useState(null);
  const [getExport] = useGetExportMutation();

  const [getEmployers, { data: employersResponse, isLoading }] =
    useGetEmployersMutation();
  const [updateUsers] = useUpdateUsersMutation();

  const employers = Array.isArray(employersResponse)
    ? employersResponse
    : (employersResponse?.results ?? employersResponse?.data ?? []);
  const totalCount =
    typeof employersResponse?.count === "number"
      ? employersResponse.count
      : typeof employersResponse?.total === "number"
        ? employersResponse.total
        : null;
  const totalPages =
    totalCount != null
      ? Math.max(1, Math.ceil(totalCount / EMPLOYERS_PAGE_SIZE))
      : null;
  const hasNext =
    totalPages != null ? page < totalPages - 1 : (employers?.length ?? 0) >= EMPLOYERS_PAGE_SIZE;
  const hasPrev = page > 0;
  const showPagination = (employers?.length ?? 0) > 0 && (hasNext || hasPrev);

  const fetchEmployers = useCallback(async () => {
    try {
      const body = {
        page,
        text: searchQuery,
        role: null,
        user_class: "employer",
      };
      await getEmployers(body).unwrap();
    } catch (error) {
      console.error("Error fetching employers:", error);
    }
  }, [page, searchQuery, getEmployers]);

  useEffect(() => {
    setPage(0);
  }, [searchQuery]);

  useEffect(() => {
    fetchEmployers();
  }, [fetchEmployers]);

  const handleDeactivate = async (employer) => {
    try {
      await updateUsers({
        user_id: employer.id,
        delete: false,
        deactivate: true,
      }).unwrap();
      await fetchEmployers();
    } catch (error) {
      console.error("Error deactivating employer:", error);
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const response = await getExport({ type: "employer" }).unwrap();

      const url = response;
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "applications.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success("Data exported successfully!");
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Failed to export data");
    } finally {
      setIsExporting(false);
    }
  };

  const handleActivate = async (employer) => {
    try {
      await updateUsers({
        user_id: employer.id,
        delete: false,
        deactivate: false,
      }).unwrap();
      await fetchEmployers();
    } catch (error) {
      console.error("Error activating employer:", error);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteEmployerId) return;
    try {
      await updateUsers({
        user_id: deleteEmployerId,
        delete: true,
        deactivate: false,
      }).unwrap();
      await fetchEmployers();
    } catch (error) {
      console.error("Error deleting employer:", error);
    } finally {
      setDeleteEmployerId(null);
    }
  };

  const filteredEmployers = employers?.filter((employer) => {
    const fullName = `${employer.name} ${employer.last_name}`.toLowerCase();
    const matchesSearch =
      fullName.includes(searchQuery.toLowerCase()) ||
      employer.name.toLowerCase().includes(searchQuery.toLowerCase());

    const statusMatch =
      selectedStatus === "All Statuses" ||
      (selectedStatus === "active" && !employer.disabled) ||
      (selectedStatus === "inactive" && employer.disabled);

    return matchesSearch && statusMatch;
  });

  if (isLoading)
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  return (
    <div className="flex h-full w-full flex-col items-start gap-4 bg-inherit md:gap-6 md:p-6">
      <AdminUpperLayout />
      {/* Header Section */}
      <div className="flex h-auto w-full flex-row items-center justify-start md:items-center md:justify-between">
        <div className="item-start flex w-full flex-shrink-0 flex-col gap-[0.5rem] md:w-full md:gap-[0.6875rem]">
          <div className="flex w-full items-start justify-between">
            <h2 className="text-Semi-bold-Title-Small text-primary-10 md:text-Semi-bold-Title-Large">
              Employer Management
            </h2>
            <Button
              className="flex"
              onClick={handleExport}
              disabled={isExporting}
            >
              {isExporting ? "Exporting..." : "Export Data"}
            </Button>
          </div>
          <p className="w-[80%] text-wrap text-Regular-Body-Small text-neutral-40 md:w-fit md:text-nowrap md:text-Regular-Body-Large">
            Manage all the employers on Uwa here
          </p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="w-full p-4">
        <div className="flex w-full flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:w-[70%]">
            <input
              type="text"
              placeholder="Search Employers"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded border border-neutral-90 bg-white p-2 pr-10"
            />
            <img
              src="/images/search.svg"
              className="absolute right-3 top-3 h-5 w-5 cursor-pointer"
              alt="Search"
            />
          </div>
          <div className="flex w-full gap-4 md:w-[30%]">
            <DropDown
              options={["All Statuses", "active", "inactive"]}
              selected={selectedStatus}
              setSelected={setSelectedStatus}
            />
          </div>
        </div>
      </div>

      {/* Employer Cards */}
      <div className="flex w-full flex-col gap-4">
        {filteredEmployers?.map((employer) => (
          <EmployerCard
            key={employer.id}
            employer={employer}
            onActivate={() => handleActivate(employer)}
            onDeactivate={() => handleDeactivate(employer)}
            onDelete={() => setDeleteEmployerId(employer.id)}
          />
        ))}
      </div>
      {showPagination && (
        <div className="mt-4 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
          <Button
            type="button"
            disabled={!hasPrev}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:opacity-50"
          >
            Previous
          </Button>
          <span className="font-inter text-Regular-Body-Small text-neutral-40">
            Page {page + 1}
            {totalPages != null ? ` of ${totalPages}` : ""}
          </span>
          <Button
            type="button"
            disabled={!hasNext}
            onClick={() => setPage((p) => p + 1)}
            className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:opacity-50"
          >
            Next
          </Button>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteEmployerId && (
        <DeleteOverlay
          onCancel={() => setDeleteEmployerId(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
}

const DropDown = ({ options, selected, setSelected }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-full">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded border border-neutral-90 bg-white px-2 py-2.5 text-Medium-Body-Medium text-neutral-60"
      >
        {selected}
        <ChevronDown className="h-5 w-5" />
      </button>
      {open && (
        <ul className="absolute left-0 z-10 mt-1 w-full border border-neutral-90 bg-white shadow-lg">
          {options.map((option) => (
            <li
              key={option}
              className="cursor-pointer p-2 text-Regular-Body-Medium text-neutral-40 hover:bg-primary-40 hover:text-white"
              onClick={() => {
                setSelected(option);
                setOpen(false);
              }}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const EmployerCard = ({ employer, onActivate, onDeactivate, onDelete }) => {
  const status = employer.disabled ? "Inactive" : "Active";
  const fullName = `${employer.name} ${employer.last_name || ""}`.trim();

  return (
    <div className="flex w-full flex-col gap-4 rounded-xl bg-white p-4 shadow-md">
      <div className="flex flex-row items-start justify-between gap-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
          <img
            src={employer.photo || "/no_photo.jpg"}
            alt={fullName}
            className="hidden h-12 w-12 rounded-full xl:block"
          />
          <div className="flex flex-col gap-1">
            <h3 className="text-Semi-bold-Title-Medium text-primary-10">
              {fullName}
            </h3>
            <div className="flex flex-col gap-2 xl:flex-row xl:gap-4">
              <p className="flex flex-row items-center gap-2 text-Medium-Title-Small text-neutral-60">
                <span className="flex items-center gap-1 text-nowrap">
                  <Mail className="h-4 w-4" /> <span> {employer.email}</span>
                </span>
                {employer.email_verified && (
                  <span className="flex-row text-success-30">
                    <span className="hidden xl:inline-block">
                      {" "}
                      Email verified
                    </span>{" "}
                    <span>✓ </span>
                  </span>
                )}
              </p>
              <p className="flex items-center gap-2 text-Medium-Title-Small text-neutral-60">
                <Phone className="h-4 w-4" />
                {employer.phone}
                {employer.phone_verified && (
                  <span className="text-success-30"> Phone verified ✓ </span>
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-nowrap items-center gap-1 xl:gap-2">
          <span
            className={`rounded-full px-3 py-1 text-Regular-Body-Small md:text-Regular-Body-Medium ${
              status === "Active"
                ? "bg-[#E5F7E9] text-success-30"
                : "bg-neutral-50 text-neutral-60"
            }`}
          >
            {status}
          </span>
        </div>
      </div>

      <div className="flex w-full flex-row items-center justify-between gap-2 xl:justify-end">
        {employer.disabled ? (
          <button
            onClick={onActivate}
            className="rounded-full border border-neutral-50 px-4 py-2 text-Medium-Body-Small text-neutral-70 hover:bg-neutral-50 md:text-Medium-Body-Large"
          >
            Activate
          </button>
        ) : (
          <button
            onClick={onDeactivate}
            className="rounded-full border border-neutral-50 px-4 py-2 text-Medium-Body-Small hover:bg-neutral-50 md:text-Medium-Body-Large"
          >
            Deactivate
          </button>
        )}
        <button
          onClick={onDelete}
          className="rounded-full border border-error-50 px-4 py-2 text-Medium-Body-Small text-error-50 hover:bg-error-50/10 md:text-Medium-Body-Large"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

const DeleteOverlay = ({ onCancel, onConfirm }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/40 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-xl bg-white p-6">
        <div className="flex items-start gap-4">
          <TriangleAlert className="h-8 w-8 text-error-50" />
          <div className="flex flex-col gap-2">
            <h3 className="text-Semi-bold-Title-Large text-neutral-40">
              Delete Employer
            </h3>
            <p className="text-Regular-Body-Large text-neutral-40">
              Are you sure you want to delete this employer?
            </p>
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-2 md:flex-row md:justify-end">
          <button
            onClick={onCancel}
            className="rounded-full border border-neutral-40 px-6 py-2 hover:bg-neutral-50 md:w-auto"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="hover:bg-error-600 rounded-full border border-error-50 bg-error-50 px-6 py-2 text-white md:w-auto"
          >
            Delete Employer
          </button>
        </div>
      </div>
    </div>
  );
};

export default Employers;
