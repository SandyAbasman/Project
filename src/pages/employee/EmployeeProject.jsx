import PageTitle from "../../components/PageTitle";
import { Pen } from "lucide-react";
import Button from "../../components/Button";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { useState, useEffect } from "react";
// import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import { Calendar, X, Briefcase, MapPin } from "lucide-react";
import { TextArea } from "../../components/InputField";
import { Form, Formik } from "formik";
import {
  useGetProjectMutation,
  useUpdateProjectMutation,
  useGetProjectByIdQuery,
} from "../../redux/profileSlice";
import { toast } from "react-toastify";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import Loading from "../../components/Loading";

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
    <div className="flex h-full w-full flex-col items-start gap-4 bg-inherit md:gap-6 md:px-[1rem]">
      <EmployeeUpperLayout />
      <PageTitle
        tittle="My Projects"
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
              ) : mode === "update" ? (
                <UpdateProject
                  projectId={selectedProjectId}
                  onClose={() => setMode(null)}
                  onUpdateSuccess={() =>
                    getProjects({ text: "", status: selectedStatus })
                  }
                />
              ) : (
                <ProjectList
                  projects={projects}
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
              )}
            </div>
          </TabPanel>
        ))}
      </Tabs>
    </div>
  );
};

const ProjectList = ({ projects, isLoading, onView, onUpdate }) => {
  if (isLoading)
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );

  return (
    <div className="mt-4 flex flex-col gap-4">
      {projects.length > 0 ? (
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
      ) : (
        <div className="flex h-auto w-full justify-center">
          <p>No project available</p>
        </div>
      )}
    </div>
  );
};

const ProjectCard = ({ project, onView, onUpdate }) => {
  const imageUrl =
    project.updates[0]?.media[0]?.url || "/images/projectImage.svg";
  const startDate = new Date(project.created_at).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
  // const progress = project.status === "completed" ? 100 : 50;

  return (
    <div className="flex transform flex-col items-start overflow-hidden rounded-xl shadow-lg transition-transform hover:scale-105 md:h-auto md:w-[28.75rem]">
      <div className="relative w-full">
        <img
          src={imageUrl}
          alt={project.job.title}
          className="h-[17.75rem] w-full object-cover"
        />
        <div
          className="absolute right-[37%] top-[50%] cursor-pointer rounded-[6.25rem] bg-white/20 p-[1rem] text-Semi-bold-Body-Medium text-white shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.2)] backdrop-blur-lg hover:bg-primary-80"
          onClick={() => onView(project.id)}
        >
          <p>View Details</p>
        </div>
      </div>

      <div className="flex w-full flex-col gap-[1rem] p-[1rem]">
        <div className="flex w-full items-center justify-between">
          <h3 className="text-wrap text-Semi-bold-Title-Small font-semibold text-gray-800">
            {project.job.title}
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
        <div className="flex justify-between text-sm text-gray-500">
          <span>Started {startDate}</span>

          {project.status === "ongoing" ? (
            <button
              onClick={() => onUpdate(project.id)}
              className="flex w-[8.875rem] items-center justify-center gap-1 rounded-full bg-primary-40 px-3 py-1 text-sm text-white"
            >
              <Pen className="h-4 w-4" /> Update
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

const UpdateProject = ({ projectId, onClose, onUpdateSuccess }) => {
  const { data: project } = useGetProjectByIdQuery(projectId);
  const [updateProject] = useUpdateProjectMutation();
  const [previewUrls, setPreviewUrls] = useState([]);

  if (!project)
    return <div className="text-center">Loading project details...</div>;

  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();
      values.media.forEach((file) => formData.append("media", file));
      formData.append("status", values.status);
      formData.append("description", values.description);
      const res = await updateProject({
        formData,
        project_id: projectId,
      }).unwrap();
      toast.success(`${res.status}`);
      onUpdateSuccess();
      onClose();
    } catch (error) {
      console.error("Failed to update project:", error);
    }
  };

  return (
    <div className="flex flex-col gap-6 rounded-lg bg-white p-4 md:p-6">
      <div className="flex flex-col items-center gap-[1.5rem] self-stretch">
        <div
          onClick={onClose}
          className="flex w-full cursor-pointer justify-end"
        >
          <X className="text-neutral-40" />
        </div>
        <div className="flex items-center justify-between self-stretch">
          <h2 className="text-Semi-bold-Headline-Medium text-black">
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
          <p className="italic">
            This project was automatically created when you were selected for
            the job. Update your progress regularly to keep your employer
            informed.
          </p>
        </div>
      </div>

      <Formik
        initialValues={{ status: project.status, description: "", media: [] }}
        validate={(values) => {
          const errors = {};
          if (!values.description.trim())
            errors.description = "Description is required";
          if (values.media.length < 1)
            errors.media = "At least 1 file required";
          if (values.media.length > 3) errors.media = "Maximum 3 files allowed";
          return errors;
        }}
        onSubmit={handleSubmit}
      >
        {({ setFieldValue, errors, touched, values, isSubmitting }) => {
          const handleRemove = (i) => {
            const files = values.media.filter((_, idx) => idx !== i);
            setFieldValue("media", files);
            setPreviewUrls(previewUrls.filter((_, idx) => idx !== i));
          };
          const handleFiles = (e) => {
            const files = Array.from(e.target.files);
            if (files.length + values.media.length > 3)
              return alert("Max 3 files");
            setFieldValue("media", [...values.media, ...files]);
            setPreviewUrls([
              ...previewUrls,
              ...files.map((f) => URL.createObjectURL(f)),
            ]);
          };

          return (
            <Form className="w-full space-y-4 rounded-[1rem] border border-neutral-80 p-4 md:p-[1.5rem]">
              <div>
                <label className="text-[0.875rem] font-normal leading-[150%] text-neutral-60">
                  Status *
                </label>
                <select
                  name="status"
                  value={values.status}
                  onChange={(e) => setFieldValue("status", e.target.value)}
                  className="mt-1 block w-full rounded border p-2"
                >
                  <option value="ongoing">Ongoing</option>
                  <option value="completed">Completed</option>
                </select>
                {errors.status && touched.status && (
                  <div className="text-sm text-red-600">{errors.status}</div>
                )}
              </div>

              <div>
                <TextArea
                  label="Description *"
                  name="description"
                  error={touched.description && errors.description}
                />
              </div>

              <div>
                <label className="text-[0.875rem] font-normal leading-[150%] text-neutral-60">
                  Project Images (1-3) *
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  onChange={handleFiles}
                  className="mt-1 block h-[10.4375rem] w-full rounded border-2 border-dashed p-4"
                />
                {errors.media && touched.media && (
                  <div className="text-sm text-red-600">{errors.media}</div>
                )}
              </div>

              {previewUrls.length > 0 && (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                  {previewUrls.map((url, i) => (
                    <div key={i} className="group relative">
                      <img
                        src={url}
                        alt={`preview ${i + 1}`}
                        className="h-24 w-full rounded object-cover"
                      />
                      <X
                        type="button"
                        onClick={() => handleRemove(i)}
                        className="absolute right-1 top-1 cursor-pointer rounded-[6.25rem] bg-white p-1 text-black opacity-0 group-hover:opacity-100"
                      />
                    </div>
                  ))}
                </div>
              )}

              <div className="flex justify-center">
                <Button
                  disabled={isSubmitting}
                  className={"w-[16.8125rem]"}
                  type="submit"
                >
                  {isSubmitting ? "Please wait" : " Update Project"}
                </Button>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

// const ViewProject = ({ projectId, onClose }) => {
//   const { data: project, isLoading } = useGetProjectByIdQuery(projectId);
//   if (isLoading)
//     return <div className="text-center">Loading project details...</div>;
//   if (!project) return <div className="text-center">Project not found</div>;

//   return (
//     <div className="flex h-auto w-full flex-shrink-0 flex-col gap-[2rem] self-stretch rounded-[0.5rem] bg-[#fafafa] p-[1.5rem]">
//       <div className="flex flex-col gap-[0.5rem] self-stretch">
//         <h2 className="text-Medium-Headline-Medium text-black">
//           Project History
//         </h2>
//         <p className="text-Medium-Headline-Small text-[#817B7B]">
//           Log of all your project updates
//         </p>
//       </div>

//       <div className="flex flex-col items-center gap-[2rem] self-stretch rounded-[1.5rem] bg-white px-[1rem]">
//         <div className="flex flex-col items-center gap-[1.5rem] self-stretch p-[1.5rem]">
//           <div
//             onClick={onClose}
//             className="flex w-full cursor-pointer justify-end"
//           >
//             <X className="text-neutral-40" />
//           </div>
//           <div className="flex items-center justify-between self-stretch">
//             <h2 className="text-Regular-Headline-Medium text-black">
//               {project.job.title}
//             </h2>

//             <div
//               className={`rounded-full px-3 py-1 text-xs text-white ${project.status === "completed" ? "bg-green-500" : "bg-yellow-500"}`}
//             >
//               {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
//             </div>
//           </div>
//           <div className="flex w-full flex-col gap-[0.5rem] text-Regular-Body-Medium text-neutral-40">
//             <p className="flex items-center gap-[0.2rem]">
//               <Briefcase className="size-[1rem]" />{" "}
//               {project.job.user.company_name}
//             </p>
//             <p className="flex items-center gap-[0.2rem]">
//               <MapPin className="size-[1rem]" /> {project.job.location}
//             </p>
//             <p className="flex items-center gap-[0.2rem]">
//               <Calendar className="size-[1rem]" />{" "}
//               {new Date(project.created_at).toLocaleDateString()}
//             </p>
//           </div>
//        </div>

//        {project.updates.map((update, index) => {
//          const count = update.media.length;
//          return (
//            <div
//              key={update.id}
//              className="flex w-full flex-col items-start gap-[2rem] rounded-[1rem] border p-[1rem]"
//            >
//              <div className="flex w-full items-start gap-[0.5rem]">
//                <div className="flex flex-col items-center justify-start gap-[0.2rem]">
//                  <div className="h-[1rem] w-[1rem] rounded-[6.25rem] bg-[#008000]"></div>
//                  {index !== project.updates.length - 1 && (
//                    <div className="h-[28.6875rem] w-[0.0625rem] bg-[#CBCED2]" />
//                  )}
//                </div>
//                <div className="flex flex-1 flex-col gap-[1.125rem]">
//                  <div className="flex items-center justify-between">
//                    <h2 className="text-Regular-Body-Medium text-[#79818B]">
//                      {new Date(update.created_at).toLocaleDateString()}
//                    </h2>
//                    {/* <div className="flex w-fit items-center justify-center rounded-[6.25rem] bg-success-90 px-3 py-1">
//                      <p className="text-xs text-success-40">
//                        {project.status}
//                      </p>
//                    </div> */}

//                    <div
//                      className={`rounded-full px-3 py-1 text-xs text-white ${project.status === "completed" ? "bg-green-500" : "bg-yellow-500"}`}
//                    >
//                      {project.status.charAt(0).toUpperCase() +
//                        project.status.slice(1)}
//                    </div>
//                  </div>
//                  <p className="text-Regular-Body-Large text-neutral-40">
//                    {update.description}
//                  </p>

//                  {/* Adaptive media layout */}
//                  {count === 1 && (
//                    <img
//                      src={update.media[0].url || "images/projectImage.svg"}
//                      alt="Project update"
//                      className="h-[20.375rem] w-full rounded-[1rem] object-cover"
//                    />
//                  )}
//                  {count === 2 && (
//                    <div className="grid grid-cols-2 gap-4">
//                      {update.media.map((m) => (
//                        <img
//                          key={m.id}
//                          src={m.url || "images/projectImage.svg"}
//                          alt="Project update"
//                          className="h-[20.375rem] w-full rounded-[1rem] object-cover"
//                        />
//                      ))}
//                    </div>
//                  )}
//                  {count >= 3 && (
//                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//                      <img
//                        src={update.media[0].url || "images/projectImage.svg"}
//                        alt="Project update main"
//                        className="h-[20.375rem] w-full rounded-[1rem] object-cover"
//                      />
//                      <div className="flex flex-col gap-4">
//                        <img
//                          src={update.media[1].url || "images/projectImage.svg"}
//                          alt="Project update"
//                          className="h-[9.6875rem] w-full rounded-[1rem] object-cover"
//                        />
//                        <img
//                          src={update.media[2].url || "images/projectImage.svg"}
//                          alt="Project update"
//                          className="h-[9.6875rem] w-full rounded-[1rem] object-cover"
//                        />
//                      </div>
//                    </div>
//                  )}
//                </div>
//              </div>
//            </div>
//          );
//        })}
//      </div>
//    </div>
//  );
// };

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
              {/* Media section */}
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
                      {/* <div className="flex w-fit items-center justify-center rounded-[6.25rem] bg-success-90 px-3 py-1">
                     <p className="text-xs text-success-40">
                       {project.status}
                     </p>
                   </div> */}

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

                    {/* Adaptive media layout */}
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

export default EmployeeProject;
