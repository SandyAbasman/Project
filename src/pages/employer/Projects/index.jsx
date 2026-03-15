import { useState, useEffect } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { Clock3 } from "lucide-react";
import Button from "../../../components/Button";
import Loading from "../../../components/Loading";
import Upperlayout from "../../../components/Upperlayout";
import ClockInAuditLog from "../../../components/clock-in-audit-log";
import { useGetProjectMutation } from "../../../redux/profileSlice";
import { TAB_LABELS, TAB_CLASSES, STATUS_VALUES } from "./constants";
import ProjectList from "./ProjectList";
import ViewProject from "./ViewProject";
import UpdateProject from "./UpdateProject";

const PROJECTS_PAGE_SIZE = 10;

const Project = () => {
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [isClockInModalActive, setIsClockInModalActive] = useState(false);
  const [mode, setMode] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("ongoing");
  const [projectsPage, setProjectsPage] = useState(0);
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

  if (isLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Loading />
      </div>
    );
  }

  return (
    <div className="mb-8 flex h-auto w-full flex-col items-start gap-4 bg-inherit md:gap-6 md:px-[2rem]">
      <Upperlayout />

      <div className="flex w-full items-center justify-between">
        <div className="flex w-full flex-col gap-[0.5rem] md:w-full">
          <h2 className="text-Semi-bold-Title-Large text-primary-10 md:text-Semi-bold-Title-Large">
            My Projects
          </h2>
          <p className="text-nowrap text-Regular-Body-Small text-neutral-40 md:text-nowrap md:text-Regular-Body-Large">
            Here is a log of all your project updates
          </p>
        </div>
        <Button
          onClick={() => setIsClockInModalActive(true)}
          className="flex items-center gap-2 text-Medium-Body-Large"
        >
          <Clock3 className="h-4 w-4" /> Audit clock-In
        </Button>
      </div>

      <Tabs
        defaultIndex={0}
        className="w-full"
        onSelect={(index) =>
          setSelectedStatus(STATUS_VALUES[index] ?? "ongoing")
        }
      >
        <TabList className="flex w-full flex-row gap-3 md:gap-4">
          {TAB_LABELS.map((tab) => (
            <Tab
              key={tab}
              onClick={() => setIsClockInModalActive(false)}
              selectedClassName={TAB_CLASSES.selected}
              className={TAB_CLASSES.base}
            >
              {tab}
            </Tab>
          ))}
        </TabList>
        {isClockInModalActive ? (
          <ClockInAuditLog projectId={selectedProjectId} />
        ) : (
          STATUS_VALUES.map((_, idx) => (
            <TabPanel key={idx}>
              <div className="mt-4 w-full">
                {mode === "view" ? (
                  <ViewProject
                    projectId={selectedProjectId}
                    onClose={() => setMode(null)}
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
                      <div className="mt-6 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                        <Button
                          type="button"
                          disabled={projectsPage === 0}
                          onClick={() => setProjectsPage((p) => Math.max(0, p - 1))}
                          className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:opacity-50"
                        >
                          Previous
                        </Button>
                        <span className="font-inter text-Regular-Body-Small text-neutral-40">
                          Page {projectsPage + 1} of {totalPages}
                        </span>
                        <Button
                          type="button"
                          disabled={projectsPage >= totalPages - 1}
                          onClick={() => setProjectsPage((p) => Math.min(totalPages - 1, p + 1))}
                          className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:opacity-50"
                        >
                          Next
                        </Button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </TabPanel>
          ))
        )}
      </Tabs>
    </div>
  );
};

export default Project;
