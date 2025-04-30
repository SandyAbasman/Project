import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { useState, useEffect } from "react";
import { Calendar, X, Briefcase, MapPin, Trash2 } from "lucide-react";
import { useGetProjectByIdQuery } from "../../redux/profileSlice";
import {
  useDeleteProjectMutation,
  useGetAdminProjectMutation,
  useGetExportMutation,
} from "../../redux/adminSlice";
import Loading from "../../components/Loading";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import { toast } from "react-toastify";
import Button from "../../components/Button";

const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    window.addEventListener("resize", listener);
    return () => window.removeEventListener("resize", listener);
  }, [matches, query]);

  return matches;
};

const ProjectManagement = () => {
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [mode, setMode] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("ongoing");
  const [isExporting, setIsExporting] = useState(false);

  const [getProjects, { data: projects = [], isLoading }] =
    useGetAdminProjectMutation();
  const [deleteProject] = useDeleteProjectMutation();
  const [getExport] = useGetExportMutation();

  useEffect(() => {
    getProjects({ text: "", status: selectedStatus });
  }, [selectedStatus, getProjects]);

  const handleDeleteProject = async (projectId) => {
    try {
      await deleteProject(projectId).unwrap();
      // Refresh projects after successful deletion
      const res = await getProjects({ text: "", status: selectedStatus });
      console.log(res);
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
    <div className="flex h-full w-full flex-col items-start gap-4 bg-inherit p-4 md:gap-6 md:p-6 md:py-[0.5rem]">
      <AdminUpperLayout />
      {/* <PageTitle tittle="My Projects" /> */}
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
        onSelect={(index) =>
          setSelectedStatus(index === 0 ? "ongoing" : "completed")
        }
      >
        <TabList className="flex w-full flex-row gap-3 md:gap-4">
          {["Ongoing Projects", "Completed Projects"].map((tab) => (
            <Tab
              key={tab}
              selectedClassName="rounded-full bg-[#466804] text-white"
              className="flex items-center justify-center rounded-full border border-primary-40 px-4 py-2 text-sm text-primary-40 hover:cursor-pointer"
            >
              {tab}
            </Tab>
          ))}
        </TabList>

        {["ongoing", "completed"].map((_, idx) => (
          <TabPanel key={idx}>
            <div className="mt-4 w-full">
              {mode === "view" ? (
                <ViewProject
                  projectId={selectedProjectId}
                  onClose={() => setMode(null)}
                />
              ) : mode === "update" ? null : (
                <ProjectList
                  projects={projects}
                  isLoading={isLoading}
                  onView={(id) => {
                    setSelectedProjectId(id);
                    setMode("view");
                  }}
                  onDelete={handleDeleteProject}
                />
              )}
            </div>
          </TabPanel>
        ))}
      </Tabs>
    </div>
  );
};

const ProjectList = ({ projects, isLoading, onView, onDelete }) => {
  if (isLoading)
    return (
      <div className="flex h-auto w-full justify-center">
        <Loading />
      </div>
    );

  return (
    <div className="mt-4 flex flex-col gap-4">
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2">
          {projects
            .filter((n) => n.job?.user)
            .map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onView={onView}
                onDelete={onDelete}
              />
            ))}
        </div>
      ) : (
        <div className="flex h-auto w-full justify-center">
          <p>No project available</p>
        </div>
      )}
    </div>
  );
};

const ProjectCard = ({ project, onView, onDelete }) => {
  const imageUrl =
    project.updates[0]?.media[0]?.url || "/images/projectImage.svg";
  const startDate = new Date(project.created_at).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  return (
    <div className="flex transform flex-col items-start overflow-hidden rounded-xl shadow-lg transition-transform hover:scale-105 md:h-auto md:w-[28.75rem]">
      <div className="relative w-full">
        <img
          src={imageUrl}
          alt={project?.job?.title}
          className="h-[17.75rem] w-full object-cover"
          onClick={() => onView(project.id)}
        />
      </div>

      <div className="flex w-full flex-col gap-[1rem] p-[1rem]">
        <div className="flex w-full items-center justify-between">
          <h3 className="text-wrap text-Semi-bold-Title-Small font-semibold text-gray-800">
            {project?.job?.title}
          </h3>
          <div
            className={`rounded-full px-3 py-1 text-xs text-white ${project.status === "completed" ? "bg-green-500" : "bg-yellow-500"}`}
          >
            {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
          </div>
        </div>

        <div className="flex w-full flex-col gap-[0.5rem] text-Regular-Body-Medium text-neutral-40">
          <p className="flex items-center gap-[0.2rem]">
            <Briefcase className="size-[1rem]" />{" "}
            {project?.job?.user?.company_name}
          </p>
          <p className="flex items-center gap-[0.2rem]">
            <MapPin className="size-[1rem]" /> {project?.job?.location}
          </p>
          <p className="flex items-center gap-[0.2rem]">
            <Calendar className="size-[1rem]" />{" "}
            {new Date(project.created_at).toLocaleDateString()}
          </p>
        </div>
        <div className="flex justify-between text-sm text-gray-500">
          <span>Started {startDate}</span>

          <div className="flex items-center gap-[1rem]">
            <button
              className="flex w-[8.875rem] items-center justify-center gap-1 rounded-full bg-primary-40 px-3 py-1 text-sm text-white"
              onClick={() => onView(project.id)}
            >
              View Details
            </button>
            <button
              onClick={() => onDelete(project.id)}
              className="flex items-center justify-center gap-1 rounded-full bg-primary-40 px-4 py-1 text-xs text-white"
            >
              <Trash2 className="size-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ViewProject = ({ projectId, onClose }) => {
  const { data: project, isLoading } = useGetProjectByIdQuery(projectId);
  const isMobile = useMediaQuery("(max-width: 768px)");

  if (isLoading)
    return <div className="text-center">Loading project details...</div>;
  if (!project) return <div className="text-center">Project not found</div>;

  return (
    <div className="flex h-auto w-full flex-shrink-0 flex-col gap-[2rem] self-stretch rounded-[0.5rem] bg-[#fafafa] md:p-[1.5rem]">
      <div className="flex flex-col gap-[0.5rem] self-stretch">
        <h2 className="text-Medium-Headline-Medium text-black">
          Project History
        </h2>
        <p className="text-Medium-Headline-Small text-[#817B7B]">
          Log of all your project updates
        </p>
      </div>

      <div className="flex flex-col items-center gap-[2rem] self-stretch rounded-[1.5rem] bg-white md:px-[1rem]">
        <div className="flex flex-col items-center gap-[1.5rem] self-stretch p-[1.5rem]">
          <div
            onClick={onClose}
            className="flex w-full cursor-pointer justify-end"
          >
            <X className="text-neutral-40" />
          </div>
          <div className="flex items-center justify-between self-stretch">
            <h2 className="text-Regular-Headline-Medium text-black">
              {project.job.title}
            </h2>
            <div
              className={`rounded-full px-3 py-1 text-xs text-white ${project.status === "completed" ? "bg-green-500" : "bg-yellow-500"}`}
            >
              {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
            </div>
          </div>
          <div className="flex w-full flex-col gap-[0.5rem] text-Regular-Body-Medium text-neutral-40">
            <p className="flex items-center gap-[0.2rem]">
              <Briefcase className="size-[1rem]" />{" "}
              {project.job.user.company_name}
            </p>
            <p className="flex items-center gap-[0.2rem]">
              <MapPin className="size-[1rem]" /> {project.job.location}
            </p>
            <p className="flex items-center gap-[0.2rem]">
              <Calendar className="size-[1rem]" />{" "}
              {new Date(project.created_at).toLocaleDateString()}
            </p>
          </div>
        </div>

        {project.updates.map((update, index) => {
          const count = update.media.length;
          return (
            <div
              key={update.id}
              className="flex w-full flex-col items-start gap-[2rem] rounded-[1rem] border p-[1rem]"
            >
              {isMobile ? (
                <div className="scrollbar-hide flex w-full gap-4 overflow-x-auto pb-4">
                  {update.media.map((m) => (
                    <img
                      key={m.id}
                      src={m.url || "images/projectImage.svg"}
                      alt="Project update"
                      className="h-48 min-w-[85vw] flex-shrink-0 rounded-xl object-cover"
                    />
                  ))}
                </div>
              ) : (
                <div className="flex w-full items-start gap-[0.5rem]">
                  <div className="flex flex-col items-center justify-start gap-[0.2rem]">
                    <div className="h-[1rem] w-[1rem] rounded-[6.25rem] bg-[#008000]"></div>
                    {index !== project.updates.length - 1 && (
                      <div className="h-[28.6875rem] w-[0.0625rem] bg-[#CBCED2]" />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-[1.125rem]">
                    <div className="flex items-center justify-between">
                      <h2 className="text-Regular-Body-Medium text-[#79818B]">
                        {new Date(update.created_at).toLocaleDateString()}
                      </h2>
                      <div
                        className={`rounded-full px-3 py-1 text-xs text-white ${project.status === "completed" ? "bg-green-500" : "bg-yellow-500"}`}
                      >
                        {project.status.charAt(0).toUpperCase() +
                          project.status.slice(1)}
                      </div>
                    </div>
                    <p className="text-Regular-Body-Large text-neutral-40">
                      {update.description}
                    </p>

                    {count === 1 && (
                      <img
                        src={update.media[0].url || "images/projectImage.svg"}
                        alt="Project update"
                        className="h-[20.375rem] w-full rounded-[1rem] object-cover"
                      />
                    )}
                    {count === 2 && (
                      <div className="grid grid-cols-2 gap-4">
                        {update.media.map((m) => (
                          <img
                            key={m.id}
                            src={m.url || "images/projectImage.svg"}
                            alt="Project update"
                            className="h-[20.375rem] w-full rounded-[1rem] object-cover"
                          />
                        ))}
                      </div>
                    )}
                    {count >= 3 && (
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <img
                          src={update.media[0].url || "images/projectImage.svg"}
                          alt="Project update main"
                          className="h-[20.375rem] w-full rounded-[1rem] object-cover"
                        />
                        <div className="flex flex-col gap-4">
                          <img
                            src={
                              update.media[1].url || "images/projectImage.svg"
                            }
                            alt="Project update"
                            className="h-[9.6875rem] w-full rounded-[1rem] object-cover"
                          />
                          <img
                            src={
                              update.media[2].url || "images/projectImage.svg"
                            }
                            alt="Project update"
                            className="h-[9.6875rem] w-full rounded-[1rem] object-cover"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectManagement;
