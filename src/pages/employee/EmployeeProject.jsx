import PageTitle from "../../components/PageTitle";
import { Pen } from "lucide-react";
import Button from "../../components/Button";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { useState, useEffect } from "react";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import {
  Box,
  Calendar,
  LocateFixedIcon,
  X,
  Briefcase,
  MapPin,
} from "lucide-react";
import { TextArea, TextInput } from "../../components/InputField";
import { Form, Formik } from "formik";
import {
  useGetProjectMutation,
  useUpdateProjectMutation,
  useGetProjectByIdQuery,
} from "../../redux/profileSlice";

const EmployeeProject = () => {
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [mode, setMode] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("ongoing");
  const [getProjects, { data: projects = [], isLoading }] =
    useGetProjectMutation();

  useEffect(() => {
    getProjects({ text: "", status: selectedStatus });
  }, [selectedStatus, getProjects]);

  return (
    <div className="flex h-full w-full flex-col items-start gap-4 bg-inherit p-4 md:gap-6 md:p-6">
      <EmployeeUpperLayout />

      <PageTitle
        title="My Projects"
        subTitle="Showcase your projects to attract the right clients"
      />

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
              className="flex items-center justify-center text-nowrap rounded-full border border-primary-40 px-[0.3rem] py-2 text-Medium-Body-Small text-primary-40 hover:cursor-pointer md:px-4 md:text-Medium-Body-Large"
            >
              {tab}
            </Tab>
          ))}
        </TabList>

        <TabPanel>
          <div className="mt-4">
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
              <OngoingProjects
                projects={projects}
                isLoading={isLoading}
                onView={(projectId) => {
                  setSelectedProjectId(projectId);
                  setMode("view");
                }}
                onUpdate={(projectId) => {
                  setSelectedProjectId(projectId);
                  setMode("update");
                }}
              />
            )}
          </div>
        </TabPanel>

        <TabPanel>
          <OngoingProjects
            projects={projects}
            isLoading={isLoading}
            onView={(projectId) => {
              setSelectedProjectId(projectId);
              setMode("view");
            }}
            onUpdate={(projectId) => {
              setSelectedProjectId(projectId);
              setMode("update");
            }}
          />
        </TabPanel>
      </Tabs>
    </div>
  );
};

const OngoingProjects = ({ projects, isLoading, onView, onUpdate }) => {
  if (isLoading)
    return <div className="mt-4 text-center">Loading projects...</div>;

  return (
    <div className="mt-4 flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onView={onView}
            onUpdate={onUpdate}
          />
        ))}
      </div>

      {projects.length > 0 && (
        <div className="flex justify-end">
          <Button className="border border-primary-40 bg-white text-primary-40 hover:bg-primary-40/10">
            See More
          </Button>
        </div>
      )}
    </div>
  );
};

const ProjectCard = ({ project, onView, onUpdate }) => {
  const imageUrl =
    project.updates[0]?.media[0]?.url || "/images/project-fallback.jpg";
  const startDate = new Date(project.created_at).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
  const progress = project.status === "completed" ? 100 : 50;

  return (
    <div className="flex flex-col items-start overflow-hidden rounded-xl shadow-lg transition-transform hover:scale-105 md:h-[31.25rem] md:w-[28.75rem]">
      <img
        src={imageUrl}
        alt={project.job.title}
        onClick={() => onView(project.id)}
        className="h-48 w-full cursor-pointer object-cover"
      />

      <div className="flex w-full flex-col gap-6 p-4">
        <div className="flex w-full items-center justify-between">
          <h3 className="text-xl font-semibold text-gray-800">
            {project.job.title}
          </h3>
          <div
            className={`flex w-fit items-center justify-center rounded-[6.25rem] px-3 py-1 md:p-[0.625rem] ${
              project.status === "completed" ? "bg-green-500" : "bg-yellow-500"
            }`}
          >
            <p className="text-xs text-white md:text-Medium-Body-Small">
              {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
            </p>
          </div>
        </div>

        <p className="line-clamp-2 text-gray-600">{project.description}</p>

        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-500">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-primary-40 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <span>Started {startDate}</span>
          </div>
        </div>
        <div className="flex w-full justify-end">
          <button
            onClick={() => onUpdate(project.id)}
            className="flex items-center gap-[0.4rem] rounded-[6.25rem] bg-primary-40 px-[1rem] py-2 text-Regular-Body-Small text-white"
          >
            <Pen className="size-3" />
            Update Project
          </button>
        </div>
      </div>
    </div>
  );
};

const UpdateProject = ({ projectId, onClose, onUpdateSuccess }) => {
  const { data: project } = useGetProjectByIdQuery(projectId);
  const [updateProject] = useUpdateProjectMutation();

  const handleSubmit = async (values) => {
    const formData = new FormData();
    formData.append("status", values.status);
    formData.append("description", values.description);

    // Append each file to FormData
    Array.from(values.media).forEach((file) => {
      formData.append("media", file);
    });

    try {
      await updateProject({
        project_id: projectId,
        data: formData,
      }).unwrap();
      onUpdateSuccess();
      onClose();
    } catch (error) {
      console.error("Failed to update project:", error);
    }
  };

  if (!project)
    return <div className="text-center">Loading project details...</div>;

  return (
    <div className="flex h-auto w-full flex-shrink-0 flex-col gap-[2rem] self-stretch rounded-[0.5rem] bg-[#fafafa] p-[1.5rem]">
      <div className="flex flex-col gap-[0.5rem] self-stretch">
        <h2 className="text-Medium-Headline-Medium text-black">
          Project History
        </h2>
        <p className="text-Medium-Headline-Small text-[#817B7B]">
          Log of all your project updates
        </p>
      </div>

      <div className="flex flex-col items-center gap-[2rem] self-stretch rounded-[1.5rem] bg-white px-[1rem]">
        <div className="flex flex-col items-center gap-[1.5rem] self-stretch p-[1.5rem]">
          <div
            onClick={onClose}
            className="flex h-auto w-full cursor-pointer justify-end"
          >
            <X className="text-neutral-40" />
          </div>
          <div className="flex items-center justify-between self-stretch">
            <h2 className="text-Regular-Headline-Medium text-black">
              {project.job.title}
            </h2>
            <div
              className={`flex w-fit items-center justify-center rounded-[6.25rem] bg-success-90 px-3 py-1 md:p-[0.625rem]`}
            >
              <p className="text-xs text-success-40 md:text-Medium-Body-Small">
                {project.status}
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-[0.5rem] text-Regular-Body-Medium text-neutral-40">
            <p className="flex items-center gap-[0.2rem]">
              <Box className="size-[1rem]" /> {project.job.user.company_name}
            </p>
            <p className="flex items-center gap-[0.2rem]">
              <LocateFixedIcon className="size-[1rem]" /> {project.job.location}
            </p>
            <p className="flex items-center gap-[0.2rem]">
              <Calendar className="size-[1rem]" />{" "}
              {new Date(project.created_at).toLocaleDateString()}
            </p>
          </div>
          <div className="w-full">
            <p className="text-Regular-Body-Medium italic text-neutral-40">
              {project.description}
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-[1.5rem] rounded-[1rem] bg-white p-[1.5rem]">
          <Formik
            initialValues={{
              status: project.status,
              description: "",
              media: [],
            }}
            onSubmit={handleSubmit}
          >
            {({ setFieldValue }) => (
              <Form className="space-y-4">
                <TextInput
                  className="px-[1rem] py-[0.75rem]"
                  label="Status"
                  name="status"
                  as="select"
                >
                  <option value="ongoing">Ongoing</option>
                  <option value="completed">Completed</option>
                </TextInput>

                <TextArea label="Description" name="description" />

                <div className="flex flex-col gap-2">
                  <label className="text-Regular-Body-Medium text-neutral-40">
                    Project Media
                  </label>
                  <input
                    type="file"
                    multiple
                    onChange={(e) => {
                      setFieldValue("media", e.currentTarget.files);
                    }}
                    className="h-32 w-full rounded-lg border-2 border-dashed border-neutral-40 p-4"
                  />
                </div>

                <div className="flex flex-col gap-3 md:flex-row md:justify-center">
                  <Button
                    type="submit"
                    className="flex w-full py-[0.5rem] md:w-[16.8125rem]"
                  >
                    Update Project
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

const ViewProject = ({ projectId, onClose }) => {
  const { data: project, isLoading } = useGetProjectByIdQuery(projectId);

  if (isLoading)
    return <div className="text-center">Loading project details...</div>;
  if (!project) return <div className="text-center">Project not found</div>;

  return (
    <div className="flex h-auto w-full flex-shrink-0 flex-col gap-[2rem] self-stretch rounded-[0.5rem] bg-[#fafafa] p-[1.5rem]">
      <div className="flex flex-col gap-[0.5rem] self-stretch">
        <h2 className="text-Medium-Headline-Medium text-black">
          Project History
        </h2>
        <p className="text-Medium-Headline-Small text-[#817B7B]">
          Log of all your project updates
        </p>
      </div>

      <div className="flex flex-col items-center gap-[2rem] self-stretch rounded-[1.5rem] bg-white px-[1rem]">
        <div className="flex flex-col items-center gap-[1.5rem] self-stretch p-[1.5rem]">
          <div
            onClick={onClose}
            className="flex h-auto w-full cursor-pointer justify-end"
          >
            <X className="text-neutral-40" />
          </div>
          <div className="flex items-center justify-between self-stretch">
            <h2 className="text-Regular-Headline-Medium text-black">
              {project.job.title}
            </h2>
            <div
              className={`flex w-fit items-center justify-center rounded-[6.25rem] bg-success-90 px-3 py-1 md:p-[0.625rem]`}
            >
              <p className="text-xs text-success-40 md:text-Medium-Body-Small">
                {project.status}
              </p>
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

        {project.updates.map((update, index) => (
          <div
            key={update.id}
            className="flex w-full flex-col items-start gap-[2rem] rounded-[1rem] border p-[1rem]"
          >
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
                  <div className="flex w-fit items-center justify-center rounded-[6.25rem] bg-success-90 px-3 py-1">
                    <p className="text-xs text-success-40">{project.status}</p>
                  </div>
                </div>
                <p className="text-Regular-Body-Large text-neutral-40">
                  {update.description}
                </p>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {update.media.map((media) => (
                    <img
                      key={media.id}
                      src={media.url}
                      className="h-48 w-full rounded-[1rem] object-cover"
                      alt="Project update"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeProject;
