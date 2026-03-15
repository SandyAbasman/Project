import { useEffect, useState, useCallback } from "react";
import Button from "../../components/Button";
import { ChevronDown, Mail, Phone, TriangleAlert } from "lucide-react";
import {
  useGetEmployeesMutation,
  useGetExportMutation,
  useUpdateUsersMutation,
} from "../../redux/adminSlice";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import Loading from "../../components/Loading";
import { toast } from "react-toastify";

const EMPLOYEES_PAGE_SIZE = 10;

function Employees() {
  const [page, setPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const [isExporting, setIsExporting] = useState(false);
  const [deleteEmployeeId, setDeleteEmployeeId] = useState(null);
  const [getExport] = useGetExportMutation();

  const [getEmployees, { data: employeesResponse, isLoading }] =
    useGetEmployeesMutation();
  const [updateUsers] = useUpdateUsersMutation();

  const employees = Array.isArray(employeesResponse)
    ? employeesResponse
    : (employeesResponse?.results ?? employeesResponse?.data ?? []);
  const totalCount =
    typeof employeesResponse?.count === "number"
      ? employeesResponse.count
      : typeof employeesResponse?.total === "number"
        ? employeesResponse.total
        : null;
  const totalPages =
    totalCount != null
      ? Math.max(1, Math.ceil(totalCount / EMPLOYEES_PAGE_SIZE))
      : null;
  const hasNext =
    totalPages != null ? page < totalPages - 1 : (employees?.length ?? 0) >= EMPLOYEES_PAGE_SIZE;
  const hasPrev = page > 0;
  const showPagination = (employees?.length ?? 0) > 0 && (hasNext || hasPrev);

  const fetchEmployees = useCallback(async () => {
    try {
      const body = {
        page,
        text: searchQuery,
        role:
          selectedCategory !== "All Categories"
            ? selectedCategory.toLowerCase()
            : undefined,
      };
      await getEmployees(body).unwrap();
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  }, [page, searchQuery, selectedCategory, getEmployees]);

  useEffect(() => {
    setPage(0);
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const response = await getExport({ type: "user" }).unwrap();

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

  // Function to deactivate an employee
  const handleDeactivate = async (employee) => {
    try {
      await updateUsers({
        user_id: employee.id,
        delete: false,
        deactivate: true, // Set to true to deactivate user
      }).unwrap();
      await fetchEmployees(); // Refetch after update
    } catch (error) {
      console.error("Error deactivating user:", error);
    }
  };

  // Function to activate an employee
  const handleActivate = async (employee) => {
    try {
      await updateUsers({
        user_id: employee.id,
        delete: false,
        deactivate: false, // Set to false to activate user
      }).unwrap();
      await fetchEmployees(); // Refetch after update
    } catch (error) {
      console.error("Error activating user:", error);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteEmployeeId) return;
    try {
      await updateUsers({
        user_id: deleteEmployeeId,
        delete: true,
        deactivate: false,
      }).unwrap();
      await fetchEmployees(); // Refetch updated employees list
    } catch (error) {
      console.error("Error deleting user:", error);
    } finally {
      setDeleteEmployeeId(null);
    }
  };

  // Filter employees based on search text, category and status
  const filteredEmployees = employees?.filter((employee) => {
    const fullName = `${employee.name} ${employee.last_name}`.toLowerCase();
    const matchesSearch =
      fullName.includes(searchQuery.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All Categories" ||
      employee.employee_skill_category === selectedCategory;
    const matchesStatus =
      selectedStatus === "All Statuses" ||
      (selectedStatus === "Active" && !employee.disabled) ||
      (selectedStatus === "Inactive" && employee.disabled);
    return matchesSearch && matchesCategory && matchesStatus;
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
              Employee Management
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
            Manage all the employees on Uwa here
          </p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="w-full p-4">
        <div className="flex w-full flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search Employees"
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
          <div className="flex w-full gap-4">
            <DropDown
              options={["All Categories", "skilled", "unskilled"]}
              selected={selectedCategory}
              setSelected={setSelectedCategory}
            />
            <DropDown
              options={["All Statuses", "Active", "Inactive"]}
              selected={selectedStatus}
              setSelected={setSelectedStatus}
            />
          </div>
        </div>
      </div>

      {/* Employee Cards */}
      <div className="flex w-full flex-col gap-4">
        {filteredEmployees?.map((employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
            onActivate={() => handleActivate(employee)}
            onDeactivate={() => handleDeactivate(employee)}
            onDelete={() => setDeleteEmployeeId(employee.id)}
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
      {deleteEmployeeId && (
        <DeleteOverlay
          onCancel={() => setDeleteEmployeeId(null)}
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

const EmployeeCard = ({ employee, onActivate, onDeactivate, onDelete }) => {
  // Determine status text based on employee.disabled.
  const status = employee.disabled ? "Inactive" : "Active";
  const fullName = `${employee.name} ${employee.last_name || ""}`.trim();

  return (
    <div className="flex w-full flex-col gap-4 rounded-xl bg-white p-4 shadow-md">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-4">
          <img
            src={employee.photo || "/no_photo.jpg"}
            alt={fullName}
            className="hidden h-12 w-12 rounded-full sm:block"
          />
          <div className="flex flex-col gap-1">
            <h3 className="text-Semi-bold-Title-Medium text-primary-10">
              {fullName}
            </h3>
            <div className="flex flex-col gap-2 md:flex-row md:gap-4">
              <p className="flex flex-row items-center gap-2 text-Medium-Title-Small text-neutral-60">
                <span className="flex items-center gap-1 text-nowrap">
                  <Mail className="h-4 w-4" /> <span> {employee.email}</span>
                </span>
                {employee.email_verified && (
                  <span className="flex-row text-success-30">
                    <span className="hidden md:inline-block">
                      {" "}
                      Email verified
                    </span>{" "}
                    <span>✓ </span>
                  </span>
                )}
              </p>
              <p className="flex items-center gap-2 text-Medium-Title-Small text-neutral-60">
                <Phone className="h-4 w-4" />
                {employee.phone}
                {employee.phone_verified && (
                  <span className="text-success-30"> Phone verified✓</span>
                )}
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-nowrap items-center gap-1 md:gap-2">
          <span
            className={`rounded-full px-3 py-1 text-Regular-Body-Small md:text-Regular-Body-Medium ${
              status === "Active"
                ? "bg-[#f2f9f4] text-success-30"
                : "bg-neutral-50 text-neutral-60"
            }`}
          >
            {status}
          </span>
          <span className="rounded-full bg-[#f2f9f4] px-3 py-1 text-Regular-Body-Small text-secondary-10 md:text-Regular-Body-Medium">
            {employee.employee_skill_category || "N/A"}
          </span>
        </div>
      </div>
      <div className="flex w-full flex-row items-center justify-between gap-2 md:justify-end">
        {/* Conditionally render Activate or Deactivate button */}
        {employee.disabled ? (
          <button
            onClick={onActivate}
            className="rounded-full border border-neutral-50 px-4 py-2 text-Medium-Body-Small hover:bg-neutral-50 md:text-Medium-Body-Large"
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
              Delete User
            </h3>
            <p className="text-Regular-Body-Large text-neutral-40">
              Are you sure you want to delete this user?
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
            Delete User
          </button>
        </div>
      </div>
    </div>
  );
};

export default Employees;
