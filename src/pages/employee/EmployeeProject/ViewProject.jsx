/* eslint-disable react/prop-types */
import { useState } from "react";
import { Briefcase, MapPin, Calendar, Clock3, Plus } from "lucide-react";
import Button from "../../../components/Button";
import { cn } from "../../../lib/cn";
import Loading from "../../../components/Loading";
import EmployeeClockIn from "../../../components/employee/employee-clockin";
import { useGetProjectByIdQuery } from "../../../redux/profileSlice";
import { useMediaQuery } from "./useMediaQuery";

const ViewProject = ({ projectId, onClose, onUpdateProject }) => {
  const { data: project, isLoading } = useGetProjectByIdQuery(projectId);
  const [isClockinModalActive, setIsClockinModalActive] = useState(false);
  const isMobile = useMediaQuery("(max-width: 1023px)");

  if (isLoading)
    return (
      <div className="flex items-center justify-center">
        <Loading />
      </div>
    );
  if (!project) return <div className="text-center">Project not found</div>;

  return (
    <div className="flex h-auto w-full flex-shrink-0 flex-col gap-3 self-stretch rounded-[0.5rem] bg-[#fafafa] max-md:min-w-0 max-md:px-1 max-md:pb-0 md:gap-4 md:p-[1.5rem]">
      <div className="flex flex-col gap-[0.5px] self-stretch">
        <h2 className="font-inter text-[1.5rem] font-semibold leading-[normal] text-black">
          Project History
        </h2>
        <p className="font-inter text-base font-normal leading-[normal] text-[#817B7B]">
          Log of all your project updates
        </p>
      </div>

      <div className="flex flex-col items-stretch gap-[2rem] self-stretch rounded-[1.5rem] bg-white pb-8 max-md:min-w-0 max-md:gap-6 max-md:px-1 md:px-[1rem] md:pb-10">
        <div className="flex flex-col items-stretch gap-[1.5rem] self-stretch p-[1.5rem] max-md:gap-4 max-md:px-0 max-md:py-4">
          <div
            role="button"
            tabIndex={0}
            onClick={onClose}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") onClose();
            }}
            className="mb-4 flex w-full cursor-pointer justify-end md:mb-6"
          >
            <span className="text-Medium-Body-Medium text-neutral-40 transition-colors hover:text-error-40 max-md:px-2">
              Close
            </span>
          </div>
          <div className="flex w-full items-center justify-between self-stretch max-md:min-w-0 max-md:flex-col max-md:items-stretch max-md:gap-4">
            <h2 className="min-w-0 text-wrap font-inter text-[1.5rem] font-semibold capitalize leading-[normal] text-black max-md:max-w-full max-md:text-pretty md:flex-1 md:pr-2">
              {project.job?.title}
            </h2>
            <div className="grid w-full max-w-full grid-cols-2 gap-2 max-md:min-w-0 md:flex md:w-auto md:shrink-0 md:grid-cols-none md:items-center md:justify-end md:gap-[1rem]">
              <Button
                type="button"
                variant="outline"
                aria-pressed={isClockinModalActive}
                onClick={() => setIsClockinModalActive((open) => !open)}
                className={cn(
                  "group flex items-center justify-center gap-2 text-Medium-Body-Large max-md:!w-full max-md:whitespace-normal max-md:px-3 max-md:py-2.5 max-md:text-Medium-Body-Small",
                  isClockinModalActive
                    ? "!border-primary-40 !bg-primary-40 !text-white hover:!border-primary-40 hover:!bg-primary-40 hover:!text-white focus-visible:!border-primary-40 focus-visible:!bg-primary-40 focus-visible:!text-white [&:active]:!border-primary-40 [&:active]:!bg-primary-40 [&:active]:!text-white"
                    : "!bg-transparent text-primary-40 hover:!border-primary-40 hover:!bg-primary-40 hover:!text-white focus-visible:!border-primary-40 focus-visible:!bg-primary-40 focus-visible:!text-white [&:active]:!border-primary-40 [&:active]:!bg-primary-40 [&:active]:!text-white",
                )}
              >
                <Clock3
                  className={cn(
                    "h-4 w-4 shrink-0 transition-colors duration-200",
                    isClockinModalActive
                      ? "!text-white"
                      : "text-primary-40 group-hover:!text-white group-focus-visible:!text-white group-active:!text-white",
                  )}
                  aria-hidden
                />{" "}
                Clock-In
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => onUpdateProject(projectId)}
                className={cn(
                  "group flex items-center justify-center gap-2 text-Medium-Body-Large max-md:!w-full max-md:whitespace-normal max-md:px-3 max-md:py-2.5 max-md:text-Medium-Body-Small",
                  "!bg-transparent !text-primary-40 hover:!border-primary-40 hover:!bg-primary-40 hover:!text-white focus-visible:!border-primary-40 focus-visible:!bg-primary-40 focus-visible:!text-white [&:active]:!border-primary-40 [&:active]:!bg-primary-40 [&:active]:!text-white",
                )}
              >
                <Plus
                  className="h-4 w-4 shrink-0 !text-primary-40 transition-colors duration-200 group-hover:!text-white group-focus-visible:!text-white group-active:!text-white"
                  aria-hidden
                />
                <span className="!text-primary-40 group-hover:!text-white group-focus-visible:!text-white group-active:!text-white">
                  Update Projects
                </span>
              </Button>
            </div>
          </div>
          <div className="flex w-full flex-col gap-[0.5rem] font-inter text-Regular-Body-Medium text-neutral-40">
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
          <div className="flex w-full flex-col gap-4">
            {project.updates?.map((update, index) => {
              const count = update.media?.length ?? 0;
              return (
                <div
                  key={update.id}
                  className="flex w-full min-w-0 max-w-full flex-col items-start gap-[2rem] rounded-[1rem] border p-[1rem] max-md:overflow-hidden max-md:px-0 max-md:py-0"
                >
                  {isMobile ? (
                    <div className="w-full py-4">
                      <div className="scrollbar-hide flex w-full gap-4 overflow-x-auto pb-4 max-md:pb-0">
                        {update.media?.map((m) => (
                          <img
                            key={m.id}
                            src={m.url || "images/projectImage.svg"}
                            alt="Project update"
                            className="h-48 min-w-full w-full flex-shrink-0 object-cover"
                          />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex w-full min-w-0 items-start gap-[0.5rem]">
                      <div className="flex w-4 shrink-0 flex-col items-center">
                        <div className="flex min-h-[2.25rem] w-full items-center justify-center">
                          <div className="size-4 shrink-0 rounded-[6.25rem] bg-[#008000]" />
                        </div>
                        {index !== project.updates.length - 1 && (
                          <div className="mt-1 min-h-[28.6875rem] w-px shrink-0 bg-[#CBCED2]" />
                        )}
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col gap-[1.125rem]">
                        <div className="flex min-h-[2.25rem] items-center justify-between gap-2">
                          <h2 className="m-0 min-w-0 flex-1 break-words text-Regular-Body-Medium leading-none text-[#79818B]">
                            {new Date(update.created_at).toLocaleDateString()}
                          </h2>
                          <div
                            className={`shrink-0 whitespace-nowrap rounded-full px-[1.5rem] py-[0.38rem] text-Medium-Body-Small ${project?.status === "completed" ? "bg-[#E5F7E9]" : "bg-[#E5F7E9] text-success-40"}`}
                          >
                            {project?.status === "ongoing"
                              ? "In-Progress"
                              : "Completed"}
                          </div>
                        </div>
                        <p className="min-w-0 max-w-full whitespace-pre-wrap [overflow-wrap:anywhere] text-Regular-Body-Large text-neutral-40">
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
