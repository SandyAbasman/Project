import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { useState, useEffect } from "react";
import {
  useDeleteProjectMutation,
  useGetAdminProjectMutation,
  useGetExportMutation,
} from "../../../redux/adminSlice";
import AdminUpperLayout from "../../../components/AdminUpperLayout";
import { toast } from "react-toastify";
import Button from "../../../components/Button";
import { TAB_LABELS, STATUS_VALUES } from "./constants";
import ProjectList from "./ProjectList";
import ViewProject from "./ViewProject";

const PROJECTS_PAGE_SIZE = 10;

const ProjectManagement = () => {
  const [projectsPage, setProjectsPage] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [mode, setMode] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("ongoing");
  const [isExporting, setIsExporting] = useState(false);

  const [getProjects, { data: projectsResponse = [], isLoading }] =
    useGetAdminProjectMutation();
  const [deleteProject] = useDeleteProjectMutation();
  const [getExport] = useGetExportMutation();

  const projects = Array.isArray(projectsResponse) ? projectsResponse : (projectsResponse?.results ?? projectsResponse?.data ?? []);
  const totalPages = Math.max(1, Math.ceil(projects.length / PROJECTS_PAGE_SIZE));
  const paginatedProjects = projects.slice(
    projectsPage * PROJECTS_PAGE_SIZE,
    (projectsPage + 1) * PROJECTS_PAGE_SIZE,
  );
  const showPagination = projects.length > 0;

  useEffect(() => {
    getProjects({ text: "", status: selectedStatus });
  }, [selectedStatus, getProjects]);

  useEffect(() => {
    setProjectsPage(0);
  }, [selectedStatus]);

  const handleDeleteProject = async (projectId) => {
    try {
      await deleteProject(projectId).unwrap();
      await getProjects({ text: "", status: selectedStatus });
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

  const handleTabSelect = (index) => {
    setSelectedStatus(STATUS_VALUES[index] ?? "ongoing");
    if (mode != null) {
      setMode(null);
      setSelectedProjectId(null);
    }
  };

  return (
    <div className="flex h-full w-full flex-col items-start gap-4 bg-inherit p-4 md:gap-6 md:p-6 md:py-[0.5rem]">
      <AdminUpperLayout />
      <div className="flex h-auto w-full flex-row items-center justify-start md:items-center md:justify-between">
        <div className="item-start flex w-[60%] flex-shrink-0 flex-col gap-[0.5rem] md:w-fit md:gap-[0.6875rem]">
          <h2 className="text-Semi-bold-Title-Small text-primary-10 md:text-Semi-bold-Title-Large">
            My Projects
          </h2>
          <p className="w-[80%] text-wrap text-Regular-Body-Small text-neutral-40 md:w-fit md:text-nowrap md:text-Regular-Body-Large">
            Manage all the projects on Uwa here
          </p>
        </div>
        <Button className="flex" onClick={handleExport} disabled={isExporting}>
          {isExporting ? "Exporting..." : "Export Data"}
        </Button>
      </div>

      <Tabs
        defaultIndex={0}
        className="w-full"
        onSelect={handleTabSelect}
      >
        <TabList className="flex w-full flex-row gap-3 md:gap-4">
          {TAB_LABELS.map((tab) => (
            <Tab
              key={tab}
              selectedClassName="rounded-full bg-[#466804] text-white"
              className="flex items-center justify-center rounded-full border border-primary-40 px-4 py-2 text-sm text-primary-40 transition-colors duration-200 hover:cursor-pointer hover:bg-primary-40 hover:text-white"
            >
              {tab}
            </Tab>
          ))}
        </TabList>

        {STATUS_VALUES.map((_, idx) => (
          <TabPanel key={idx}>
            <div className="mt-4 w-full">
              {mode === "view" ? (
                <ViewProject
                  projectId={selectedProjectId}
                  onClose={() => setMode(null)}
                />
              ) : mode === "update" ? null : (
                <>
                  <ProjectList
                    projects={paginatedProjects}
                    isLoading={isLoading}
                    onView={(id) => {
                      setSelectedProjectId(id);
                      setMode("view");
                    }}
                    onDelete={handleDeleteProject}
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
                        onClick={() => setProjectsPage((p) => Math.min(totalPages - 1, p + 1))}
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
          </TabPanel>
        ))}
      </Tabs>
    </div>
  );
};

export default ProjectManagement;
