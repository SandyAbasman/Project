/* eslint-disable react/prop-types */
import { useState } from "react";
import { X, Briefcase, MapPin, Calendar, Clock3, Plus } from "lucide-react";
import Button from "../../../components/Button";
import Loading from "../../../components/Loading";
import EmployeeClockIn from "../../../components/employee/employee-clockin";
import { useGetProjectByIdQuery } from "../../../redux/profileSlice";
import { useMediaQuery } from "./useMediaQuery";

const ViewProject = ({ projectId, onClose, onUpdateProject }) => {
  const { data: project, isLoading } = useGetProjectByIdQuery(projectId);
  const [isClockinModalActive, setIsClockinModalActive] = useState(false);
  const isMobile = useMediaQuery("(max-width: 768px)");

  if (isLoading)
    return (
      <div className="flex items-center justify-center">
        <Loading />
      </div>
    );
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
            role="button"
            tabIndex={0}
            onClick={onClose}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") onClose();
            }}
            className="flex w-full cursor-pointer justify-end"
          >
            <X className="text-neutral-40" />
          </div>
          <div className="flex w-full items-center justify-between self-stretch">
            <h2 className="text-Regular-Headline-Medium text-black">
              {project.job?.title}
            </h2>
            <div className="flex items-center justify-end gap-[1rem]">
              <Button
                onClick={() => setIsClockinModalActive(true)}
                className="flex items-center gap-2 rounded-[6.25rem] border border-primary-40 bg-white text-Medium-Body-Large text-primary-40 focus:bg-primary-40 focus:text-white active:bg-primary-40 active:text-white"
              >
                <Clock3 className="h-4 w-4" /> Clock-In
              </Button>
              <Button
                onClick={() => onUpdateProject(projectId)}
                className="flex items-center gap-2 rounded-[6.25rem] border border-primary-40 bg-white text-Medium-Body-Large text-primary-40 focus:bg-primary-40 focus:text-white active:bg-primary-40 active:text-white"
              >
                <Plus className="h-6 w-6" />
                Update Projects
              </Button>
            </div>
          </div>
          <div className="flex w-full flex-col gap-[0.5rem] text-Regular-Body-Medium text-neutral-40">
            <p className="flex items-center gap-[0.2rem]">
              <Briefcase className="size-[1rem]" />{" "}
              {project.job?.user?.company_name}
            </p>
            <p className="flex items-center gap-[0.2rem] capitalize">
              <MapPin className="size-[1rem]" /> {project.job?.location}
            </p>
            <p className="flex items-center gap-[0.2rem]">
              <Calendar className="size-[1rem]" />{" "}
              {new Date(project.created_at).toLocaleDateString()}
            </p>
          </div>
        </div>

        {isClockinModalActive ? (
          <EmployeeClockIn project={project} />
        ) : (
          <div>
            {project.updates?.map((update, index) => {
              const count = update.media?.length ?? 0;
              return (
                <div
                  key={update.id}
                  className="flex w-full flex-col items-start gap-[2rem] rounded-[1rem] border p-[1rem]"
                >
                  {isMobile ? (
                    <div className="scrollbar-hide flex w-full gap-4 overflow-x-auto pb-4">
                      {update.media?.map((m) => (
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
                        <div className="h-[1rem] w-[1rem] rounded-[6.25rem] bg-[#008000]" />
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
                            className={`rounded-full px-[1.5rem] py-[0.38rem] text-Medium-Body-Small ${project?.status === "completed" ? "bg-[#E5F7E9]" : "bg-[#E5F7E9] text-success-40"}`}
                          >
                            {project?.status === "ongoing"
                              ? "In-Progress"
                              : "Completed"}
                          </div>
                        </div>
                        <p className="text-Regular-Body-Large text-neutral-40">
                          {update.description}
                        </p>
                        {count === 1 && (
                          <img
                            src={update.media?.[0]?.url || "images/projectImage.svg"}
                            alt="Project update"
                            className="h-[20.375rem] w-full rounded-[1rem] object-cover"
                          />
                        )}
                        {count === 2 && (
                          <div className="grid grid-cols-2 gap-4">
                            {update.media?.map((m) => (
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
                              src={update.media?.[0]?.url || "images/projectImage.svg"}
                              alt="Project update main"
                              className="h-[20.375rem] w-full rounded-[1rem] object-cover"
                            />
                            <div className="flex flex-col gap-4">
                              <img
                                src={update.media?.[1]?.url || "images/projectImage.svg"}
                                alt="Project update"
                                className="h-[9.6875rem] w-full rounded-[1rem] object-cover"
                              />
                              <img
                                src={update.media?.[2]?.url || "images/projectImage.svg"}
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
        )}
      </div>
    </div>
  );
};

export default ViewProject;
