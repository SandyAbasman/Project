import { useState, useEffect, useCallback } from "react";
import { ChevronDown, TriangleAlert } from "lucide-react";
import {
  useDeleteProjectMutation,
  useGetAdminProjectMutation,
  useGetExportMutation,
} from "../../../redux/adminSlice";
import AdminUpperLayout from "../../../components/AdminUpperLayout";
import PageTitle from "../../../components/PageTitle";
import { toast } from "react-toastify";
import Button from "../../../components/Button";
import { STATUS_FILTER_LABELS } from "./constants";
import ProjectList from "./ProjectList";
import ViewProject from "./ViewProject";
import { normalizeProjectStatus } from "./projectUtils";

const PROJECTS_PAGE_SIZE = 10;

const normalizeListResponse = (res) =>
  Array.isArray(res) ? res : (res?.results ?? res?.data ?? []);

const ProjectManagement = () => {
  const [projectsPage, setProjectsPage] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [mode, setMode] = useState(null);
  const [pendingDeleteProjectId, setPendingDeleteProjectId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedStatusUi, setSelectedStatusUi] = useState("All Statuses");
  const [projects, setProjects] = useState([]);
  const [listLoading, setListLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const [getProjects] = useGetAdminProjectMutation();
  const [deleteProject] = useDeleteProjectMutation();
  const [getExport] = useGetExportMutation();

  const statusFilteredProjects = projects.filter((p) => {
    const ns = normalizeProjectStatus(p);
    if (selectedStatusUi === "All Statuses") return true;
    if (selectedStatusUi === "Ongoing") return ns === "ongoing";
    if (selectedStatusUi === "Completed") return ns === "completed";
    return true;
  });

  const totalPages = Math.max(
    1,
    Math.ceil(statusFilteredProjects.length / PROJECTS_PAGE_SIZE),
  );
  const paginatedProjects = statusFilteredProjects.slice(
    projectsPage * PROJECTS_PAGE_SIZE,
    (projectsPage + 1) * PROJECTS_PAGE_SIZE,
  );
  const showPagination = statusFilteredProjects.length > 0;

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchQuery.trim()), 300);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const fetchProjects = useCallback(async () => {
    setListLoading(true);
    try {
      const text = debouncedSearch;
      const [ongoingRes, completedRes] = await Promise.all([
        getProjects({ text, status: "ongoing", page: 0 }).unwrap(),
        getProjects({ text, status: "completed", page: 0 }).unwrap(),
      ]);
      const merged = [
        ...normalizeListResponse(ongoingRes),
        ...normalizeListResponse(completedRes),
      ];
      const byId = new Map(merged.map((item) => [item.id, item]));
      setProjects([...byId.values()]);
    } catch (err) {
      console.error("Failed to load projects:", err);
      setProjects([]);
    } finally {
      setListLoading(false);
    }
  }, [getProjects, debouncedSearch]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  useEffect(() => {
    setProjectsPage(0);
  }, [selectedStatusUi, debouncedSearch]);

  const handleDeleteProject = async (projectId) => {
    try {
      await deleteProject(projectId).unwrap();
      await fetchProjects();
    } catch (err) {
      console.error("Failed to delete project:", err);
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const response = await getExport({ type: "project" }).unwrap();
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

  return (
    <div className="flex w-full max-w-full flex-col items-start gap-4 bg-inherit p-4 pb-8 md:gap-6 md:p-6 md:py-[0.5rem] md:pb-10">
      <AdminUpperLayout />
      <PageTitle
        className="w-full"
        tittle="Project Management"
        subTitle="Manage all the projects on Uwa here"
      >
        <Button className="flex shrink-0" onClick={handleExport} disabled={isExporting}>
          {isExporting ? "Exporting..." : "Export Data"}
        </Button>
      </PageTitle>

      <section className="flex w-full flex-col gap-4 rounded-2xl bg-white p-4">
        <div className="flex w-full flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex h-[3.875rem] w-full max-w-[31.25rem] items-center justify-between gap-2 rounded-lg border border-neutral-60 bg-white p-2.5">
            <input
              type="search"
              placeholder="Search Projects"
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
          <div className="flex w-full max-w-[31.25rem] md:w-[31.25rem] md:flex-shrink-0">
            <StatusFilterDropDown
              options={STATUS_FILTER_LABELS}
              selected={selectedStatusUi}
              setSelected={(v) => {
                setSelectedStatusUi(v);
                if (mode != null) {
                  setMode(null);
                  setSelectedProjectId(null);
                }
              }}
            />
          </div>
        </div>
      </section>

      <div className="mt-0 w-full">
        {mode === "view" ? (
          <ViewProject
            projectId={selectedProjectId}
            onClose={() => setMode(null)}
          />
        ) : (
          <>
            <ProjectList
              projects={paginatedProjects}
              isLoading={listLoading}
              onView={(id) => {
                setSelectedProjectId(id);
                setMode("view");
              }}
              onDelete={(id) => setPendingDeleteProjectId(id)}
            />
            {showPagination && (
              <div className="mt-4 flex w-full flex-nowrap items-center justify-between gap-2 border-t border-neutral-90 pt-4 max-md:pt-3 md:justify-end">
                <Button
                  type="button"
                  disabled={projectsPage === 0}
                  onClick={() => setProjectsPage((p) => Math.max(0, p - 1))}
                  variant="outline"
                  className="shrink-0 !px-2.5 !py-1 !text-xs md:!px-4 md:!py-2 md:!text-Medium-Body-Small"
                >
                  Previous
                </Button>
                <span className="shrink-0 whitespace-nowrap px-1 text-center font-inter text-xs text-neutral-40 md:px-2 md:text-Regular-Body-Small">
                  Page {projectsPage + 1} of {totalPages}
                </span>
                <Button
                  type="button"
                  disabled={projectsPage >= totalPages - 1}
                  onClick={() =>
                    setProjectsPage((p) => Math.min(totalPages - 1, p + 1))
                  }
                  variant="outline"
                  className="shrink-0 !px-2.5 !py-1 !text-xs md:!px-4 md:!py-2 md:!text-Medium-Body-Small"
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      {pendingDeleteProjectId && (
        <DeleteProjectOverlay
          onCancel={() => setPendingDeleteProjectId(null)}
          onConfirm={async () => {
            await handleDeleteProject(pendingDeleteProjectId);
            setPendingDeleteProjectId(null);
          }}
        />
      )}
    </div>
  );
};

const StatusFilterDropDown = ({ options, selected, setSelected }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex h-[3.875rem] w-full items-center justify-between rounded-lg border border-neutral-60 bg-white p-2.5 text-Medium-Body-Medium capitalize text-neutral-60"
      >
        {selected}
        <ChevronDown className="h-5 w-5 shrink-0" aria-hidden />
      </button>
      {open && (
        <ul className="absolute left-0 z-10 mt-1 max-h-60 w-full overflow-y-auto border border-neutral-90 bg-white shadow-lg">
          {options.map((option) => (
            <li
              key={option}
              className="cursor-pointer p-2 text-Regular-Body-Medium capitalize text-neutral-40 hover:bg-primary-40 hover:text-white"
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

const DeleteProjectOverlay = ({ onCancel, onConfirm }) => {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#00000080] px-4">
      <div className="flex w-full max-w-[28rem] flex-col items-end justify-center gap-4 rounded-2xl bg-white p-6">
        <div className="flex w-full items-start gap-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
            <TriangleAlert className="h-8 w-8 text-error-50" strokeWidth={1.8} />
          </div>
          <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
            <p className="text-Semi-bold-Title-Large text-neutral-40">
              Delete Project
            </p>
            <p className="text-Regular-Body-Large text-neutral-40">
              Are you sure you want to delete this project?
            </p>
          </div>
        </div>

        <div className="ml-auto flex items-start gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex h-8 w-[10.1875rem] items-center justify-center rounded-[6.25rem] border border-neutral-40 px-6 py-1.5 text-Medium-Body-Small text-neutral-40 transition-colors hover:bg-neutral-95"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex h-8 w-[9.125rem] items-center justify-center rounded-[6.25rem] bg-error-50 px-6 py-1.5 text-Medium-Body-Small text-white transition-opacity hover:opacity-95"
          >
            Delete Project
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectManagement;
