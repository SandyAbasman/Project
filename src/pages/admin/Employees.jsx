import { useEffect, useState, useCallback } from "react";
import Button, { ButtonBase } from "../../components/Button";
import { CheckCircle2, ChevronDown, Mail, Phone, TriangleAlert } from "lucide-react";
import {
  useGetEmployeesMutation,
  useGetExportMutation,
  useUpdateUsersMutation,
} from "../../redux/adminSlice";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import PageTitle from "../../components/PageTitle";
import Loading from "../../components/Loading";
import { AdminEmptyState } from "../../components/admin-empty-state";
import { toast } from "react-toastify";

const EMPLOYEES_PAGE_SIZE = 10;

function Employees() {
  const [page, setPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const [isExporting, setIsExporting] = useState(false);
  const [deleteEmployeeId, setDeleteEmployeeId] = useState(null);
  const [deactivateEmployeeId, setDeactivateEmployeeId] = useState(null);
  const [activateEmployeeId, setActivateEmployeeId] = useState(null);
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

  const handleConfirmActivate = async () => {
    if (!activateEmployeeId) return;
    try {
      await updateUsers({
        user_id: activateEmployeeId,
        delete: false,
        deactivate: false,
      }).unwrap();
      await fetchEmployees();
    } catch (error) {
      console.error("Error activating user:", error);
    } finally {
      setActivateEmployeeId(null);
    }
  };

  const handleConfirmDeactivate = async () => {
    if (!deactivateEmployeeId) return;
    try {
      await updateUsers({
        user_id: deactivateEmployeeId,
        delete: false,
        deactivate: true,
      }).unwrap();
      await fetchEmployees();
    } catch (error) {
      console.error("Error deactivating user:", error);
    } finally {
      setDeactivateEmployeeId(null);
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
  const filteredEmployees = (employees ?? []).filter((employee) => {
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

  const employeesEmpty = (employees?.length ?? 0) === 0;
  const filteredEmpty = filteredEmployees.length === 0;

  if (isLoading)
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  return (
    <div className="flex h-full w-full flex-col items-start gap-4 bg-inherit md:gap-6 md:p-6">
      <AdminUpperLayout />
      <PageTitle
        className="w-full"
        tittle="Employee Management"
        subTitle="Manage all the employees on Uwa here"
      >
        <Button className="flex" onClick={handleExport} disabled={isExporting}>
          {isExporting ? "Exporting..." : "Export Data"}
        </Button>
      </PageTitle>

      {/* Filter Section */}
      <section className="flex w-full flex-col gap-4 rounded-2xl bg-white p-4">
        <div className="flex w-full flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex h-[3.875rem] w-full max-w-[31.25rem] items-center justify-between gap-2 rounded-lg border border-neutral-60 bg-white p-2.5">
            <input
              type="text"
              placeholder="Search Employees"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="min-w-0 flex-1 border-0 bg-transparent text-Regular-Body-Large text-neutral-60 outline-none placeholder:text-neutral-60"
            />
            <img
              src="/images/search.svg"
              className="h-5 w-5 shrink-0 cursor-pointer opacity-60"
              alt=""
            />
          </div>
          <div className="flex w-full max-w-[31.25rem] flex-col gap-4 sm:flex-row md:w-[31.25rem] md:flex-shrink-0">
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
      </section>

      {/* Employee Cards */}
      <div className="flex w-full flex-col gap-4">
        {filteredEmpty ? (
          <AdminEmptyState
            hideTitle
            description={
              employeesEmpty
                ? "No employees registered yet."
                : "No employees match your search or filters."
            }
          />
        ) : (
          filteredEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              onActivate={() => setActivateEmployeeId(employee.id)}
              onDeactivate={() => setDeactivateEmployeeId(employee.id)}
              onDelete={() => setDeleteEmployeeId(employee.id)}
            />
          ))
        )}
      </div>
      {showPagination && (
        <div className="mt-4 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
          <Button
            type="button"
            disabled={!hasPrev}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            variant="outline"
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
            variant="outline"
          >
            Next
          </Button>
        </div>
      )}

      {/* Activate Confirmation Modal */}
      {activateEmployeeId && (
        <ActionOverlay
          title="Activate Employee"
          message="Are you sure you want to activate this employee?"
          confirmLabel="Yes, Activate"
          onCancel={() => setActivateEmployeeId(null)}
          onConfirm={handleConfirmActivate}
        />
      )}

      {/* Deactivate Confirmation Modal */}
      {deactivateEmployeeId && (
        <ActionOverlay
          title="Deactivate Employee"
          message="Are you sure you want to deactivate this employee?"
          confirmLabel="Yes, Deactivate"
          onCancel={() => setDeactivateEmployeeId(null)}
          onConfirm={handleConfirmDeactivate}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteEmployeeId && (
        <ActionOverlay
          title="Delete Employee"
          message="Are you sure you want to delete this employee?"
          confirmLabel="Yes, Delete"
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
        type="button"
        onClick={() => setOpen(!open)}
        className="flex h-[3.875rem] w-full items-center justify-between rounded-lg border border-neutral-60 bg-white p-2.5 text-Medium-Body-Medium text-neutral-60"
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
    <div className="flex w-full flex-col gap-4 rounded-xl bg-white px-4 py-6 transition-shadow duration-200 hover:shadow-sm">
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
                  <span className="inline-flex items-center" aria-label="Email verified">
                    <CheckCircle2 className="h-4 w-4 text-success-30" />
                  </span>
                )}
              </p>
              <p className="flex items-center gap-2 text-Medium-Title-Small text-neutral-60">
                <Phone className="h-4 w-4" />
                {employee.phone}
                {employee.phone_verified && (
                  <span className="inline-flex items-center" aria-label="Phone verified">
                    <CheckCircle2 className="h-4 w-4 text-success-30" />
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-nowrap items-center gap-1 md:gap-2">
          {status === "Active" ? (
            <span className="box-border inline-flex h-[1.375rem] min-w-[4.1875rem] w-max shrink-0 items-center justify-center gap-2.5 rounded-[6.25rem] bg-[#E5F7E9] px-2.5 py-1.5 text-Regular-Body-Small text-success-30">
              {status}
            </span>
          ) : (
            <span className="box-border inline-flex h-[1.375rem] min-w-[4.1875rem] w-max shrink-0 items-center justify-center gap-2.5 rounded-[6.25rem] bg-neutral-95 px-2.5 py-1.5 text-Regular-Body-Small text-neutral-20">
              {status}
            </span>
          )}
          <span className="hidden rounded-full bg-[#f2f9f4] px-3 py-1 text-Regular-Body-Small text-secondary-10 md:inline-flex md:text-Regular-Body-Medium">
            {employee.employee_skill_category || "N/A"}
          </span>
        </div>
      </div>
      <div className="flex w-full flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end md:gap-3">
        {employee.disabled ? (
          <ButtonBase
            type="button"
            onClick={onActivate}
            className="box-border inline-flex h-8 w-full shrink-0 items-center justify-center gap-2.5 rounded-[6.25rem] border border-solid border-success-60 bg-white px-2.5 text-Medium-Body-Small text-success-60 hover:bg-success-90 sm:w-[8.875rem]"
          >
            Activate
          </ButtonBase>
        ) : (
          <ButtonBase
            type="button"
            onClick={onDeactivate}
            className="box-border inline-flex h-8 w-full shrink-0 items-center justify-center gap-2.5 rounded-[6.25rem] border border-solid border-neutral-60 bg-white px-5 text-Medium-Body-Large text-neutral-50 hover:bg-neutral-98 sm:w-auto"
          >
            Deactivate
          </ButtonBase>
        )}
        <ButtonBase
          type="button"
          onClick={onDelete}
          className="box-border inline-flex h-8 w-full shrink-0 items-center justify-center gap-2.5 rounded-[6.25rem] border border-solid border-error-50 bg-white px-2.5 text-Medium-Body-Large text-error-50 hover:bg-error-50/10 sm:w-[7.74263rem]"
        >
          Delete
        </ButtonBase>
      </div>
    </div>
  );
};

const ActionOverlay = ({ title, message, confirmLabel, onCancel, onConfirm }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 px-4 py-8">
      <div className="animate-fade-in-up max-h-[calc(100vh-2rem)] w-full max-w-md overflow-y-auto rounded-lg bg-white p-6 shadow-lg">
        <div className="flex flex-col gap-4">
          <div className="flex gap-[1rem]">
            <TriangleAlert className="h-[1.5rem] w-[1.5rem] text-error-50 md:h-[2rem] md:w-[2rem]" />
            <div className="flex flex-col gap-[0.5rem]">
              <h3 className="text-Semi-bold-Title-Medium text-neutral-40 md:text-Semi-bold-Title-Large">
                {title}
              </h3>
              <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
                {message}
              </p>
            </div>
          </div>
          <div className="flex flex-col-reverse gap-2 md:flex-row md:justify-center md:gap-8">
            <button
              type="button"
              onClick={onConfirm}
              className="w-full rounded-[6.25rem] bg-error-50 px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-white hover:bg-error-40 hover:text-white md:w-auto"
            >
              {confirmLabel}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="w-full rounded-[6.25rem] border border-neutral-40 bg-white px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-neutral-40 hover:border-neutral-20 hover:text-neutral-20 md:w-auto"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Employees;
