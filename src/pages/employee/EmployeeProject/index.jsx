import { useState, useEffect } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import EmployeeUpperLayout from "../../../components/EmployeeUpperLayout";
import PageTitle from "../../../components/PageTitle";
import Button from "../../../components/Button";
import { useGetProjectMutation } from "../../../redux/profileSlice";
import { TAB_LABELS, TAB_CLASSES, STATUS_VALUES } from "./constants";
import ProjectList from "./ProjectList";
import ViewProject from "./ViewProject";
import UpdateProject from "./UpdateProject";

const PROJECTS_PAGE_SIZE = 10;

const EmployeeProject = () => {
  const [projectsPage, setProjectsPage] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [mode, setMode] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("ongoing");
  const [getProjects, { data: projects = [], isLoading }] =
    useGetProjectMutation();

  useEffect(() => {
    getProjects({ text: "", status: selectedStatus });
  }, [selectedStatus, getProjects]);

  useEffect(() => {
    setProjectsPage(0);
  }, [selectedStatus]);

  const projectsList = Array.isArray(projects)
    ? projects
    : Array.isArray(projects?.results)
      ? projects.results
      : Array.isArray(projects?.data)
        ? projects.data
        : [];
  const totalPages = Math.max(1, Math.ceil(projectsList.length / PROJECTS_PAGE_SIZE));
  const paginatedProjects = projectsList.slice(
    projectsPage * PROJECTS_PAGE_SIZE,
    (projectsPage + 1) * PROJECTS_PAGE_SIZE,
  );
  const showPagination = projectsList.length > 0;

  const selectedTabIndex = Math.max(0, STATUS_VALUES.indexOf(selectedStatus));

  const handleTabSelect = (index) => {
    setSelectedStatus(STATUS_VALUES[index] ?? "ongoing");
    if (mode != null) {
      setMode(null);
      setSelectedProjectId(null);
    }
  };

  const onUpdateProject = (id) => {
    setSelectedProjectId(id);
    setMode("update");
  };

  return (
    <div className="mb-8 flex h-auto w-full flex-col items-start gap-4 bg-inherit md:gap-6">
      <EmployeeUpperLayout />

      <div className="flex w-full flex-col gap-8 md:gap-6">
        <PageTitle tittle="My Projects">
          {projects?.[0]?.status && (
            <div
              className={`hidden text-nowrap rounded-full px-[1.5rem] py-[0.38rem] text-Medium-Body-Small md:block ${projects?.[0]?.status === "completed" ? "bg-[#E5F7E9]" : "bg-[#E5F7E9] text-success-40"}`}
            >
              {projects?.[0]?.status === "ongoing" ? "In-Progress" : "Completed"}
            </div>
          )}
        </PageTitle>

        <Tabs
          selectedIndex={selectedTabIndex}
          className="w-full"
          onSelect={handleTabSelect}
        >
        <TabList className="flex w-full flex-row gap-3 md:gap-4">
          {TAB_LABELS.map((tab) => (
            <Tab
              key={tab}
              selectedClassName={TAB_CLASSES.selected}
              className={TAB_CLASSES.base}
            >
              {tab}
            </Tab>
          ))}
        </TabList>

        {STATUS_VALUES.map((_, idx) => (
          <TabPanel key={idx}>
            <div className="mt-8 w-full md:mt-12">
              {mode === "view" ? (
                <ViewProject
                  projectId={selectedProjectId}
                  onClose={() => setMode(null)}
                  onUpdateProject={onUpdateProject}
                />
              ) : mode === "update" ? (
                <UpdateProject
                  projectId={selectedProjectId}
                  onClose={() => setMode(null)}
                  onUpdateSuccess={() =>
                    getProjects({ text: "", status: selectedStatus })
                  }
                />
              ) : (
                <>
                  <ProjectList
                    projects={paginatedProjects}
                    isLoading={isLoading}
                    onView={(id) => {
                      setSelectedProjectId(id);
                      setMode("view");
                    }}
                    onUpdate={(id) => {
                      setSelectedProjectId(id);
                      setMode("update");
                    }}
                  />
                  {showPagination && (
                    <div className="mt-6 flex w-full flex-nowrap items-center justify-between gap-2 border-t border-neutral-90 pt-4 max-md:px-3 max-md:pt-3 md:justify-end md:px-0">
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
    </div>
  );
};

export default EmployeeProject;
