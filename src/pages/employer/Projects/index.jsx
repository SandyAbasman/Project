import { useState, useEffect } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { Clock3 } from "lucide-react";
import Button from "../../../components/Button";
import Upperlayout from "../../../components/Upperlayout";
import PageTitle from "../../../components/PageTitle";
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

  const selectedTabIndex = Math.max(0, STATUS_VALUES.indexOf(selectedStatus));

  const handleTabSelect = (index) => {
    setSelectedStatus(STATUS_VALUES[index] ?? "ongoing");
    if (mode != null) {
      setMode(null);
      setSelectedProjectId(null);
    }
  };

  return (
    <div className="mb-8 flex h-auto w-full flex-col items-start gap-4 bg-inherit md:gap-6">
      <Upperlayout />

      <div className="flex w-full flex-col gap-8 md:gap-6">
        <PageTitle
          className="max-md:px-3"
          tittle="My Projects"
          titleClassName="max-md:text-Semi-bold-Title-Medium"
        >
          <Button
            type="button"
            variant="outline"
            onClick={() => setIsClockInModalActive(true)}
            className="flex gap-1.5 self-start !rounded-[6.25rem] !border-primary-40 !bg-primary-100 !px-3 !py-1.5 !text-xs !text-primary-40 transition-colors duration-200 hover:!cursor-pointer hover:!border-primary-40 hover:!bg-primary-40 hover:!text-white md:self-center md:!gap-2 md:!px-[0.7rem] md:!py-[0.4rem] md:!text-base"
          >
            <Clock3
              className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4"
              aria-hidden
            />
            Audit clock-In
          </Button>
        </PageTitle>

        <Tabs
          selectedIndex={selectedTabIndex}
          className="w-full px-3 md:px-4"
          onSelect={handleTabSelect}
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
              <div className="mt-8 w-full md:mt-12">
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
                      <div className="mt-6 flex w-full flex-nowrap items-center justify-between gap-2 border-t border-neutral-90 pt-4 max-md:pt-3 md:justify-end">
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
          ))
        )}
      </Tabs>
      </div>
    </div>
  );
};

export default Project;
