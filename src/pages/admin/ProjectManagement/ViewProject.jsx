import { Briefcase, MapPin, Calendar } from "lucide-react";
import Loading from "../../../components/Loading";
import { useGetProjectByIdQuery } from "../../../redux/profileSlice";
import useMediaQuery from "./useMediaQuery";

const ViewProject = ({ projectId, onClose }) => {
  const { data: project, isLoading } = useGetProjectByIdQuery(projectId);
  const isMobile = useMediaQuery("(max-width: 1023px)");

  if (isLoading)
    return (
      <div className="grid min-h-[min(50vh,20rem)] place-items-center">
        <Loading />
      </div>
    );
  if (!project) return <div className="text-center">Project not found</div>;

  return (
    <div className="flex h-auto w-full flex-shrink-0 flex-col gap-3 self-stretch rounded-[0.5rem] bg-[#fafafa] max-md:min-w-0 max-md:px-3 max-md:pb-4 md:gap-4 md:p-[1.5rem]">
      <div className="flex flex-col gap-[0.5px] self-stretch">
        <h2 className="font-inter text-[1.5rem] font-semibold leading-[normal] text-black">
          Project History
        </h2>
        <p className="font-inter text-base font-normal leading-[normal] text-[#817B7B]">
          Log of all your project updates
        </p>
      </div>

      <div className="flex flex-col items-stretch gap-[2rem] self-stretch rounded-[1.5rem] bg-white pb-8 max-md:min-w-0 max-md:gap-6 max-md:px-3 md:px-[1rem] md:pb-10">
        <div className="flex flex-col items-stretch gap-[1.5rem] self-stretch p-[1.5rem] max-md:gap-4 max-md:p-4">
          <div
            onClick={onClose}
            className="mb-4 flex w-full cursor-pointer justify-end md:mb-6"
          >
            <span className="text-Medium-Body-Medium text-neutral-40 transition-colors hover:text-error-40">
              Close
            </span>
          </div>
          <div className="flex w-full min-w-0 items-start justify-between gap-2 self-stretch">
            <h2 className="min-w-0 flex-1 pr-2 font-inter text-[1.5rem] font-semibold capitalize leading-[normal] text-black max-md:truncate max-md:text-base max-md:font-semibold md:overflow-visible md:whitespace-normal md:text-wrap">
              {project.job.title}
            </h2>
            <div
              className={`w-fit shrink-0 self-start whitespace-nowrap rounded-full px-3 py-1 text-xs text-white max-md:px-2.5 max-md:py-0.5 max-md:text-[0.65rem] md:self-auto ${project.status === "completed" ? "bg-green-500" : "bg-yellow-500"}`}
            >
              {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
            </div>
          </div>
          <div className="flex w-full flex-col gap-[0.5rem] font-inter text-Regular-Body-Medium text-neutral-40">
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

        <div className="flex w-full flex-col gap-4">
        {project.updates.map((update, index) => {
          const count = update.media.length;
          return (
            <div
              key={update.id}
              className="flex min-w-0 max-w-full w-full flex-col items-start gap-[2rem] rounded-[1rem] border p-[1rem]"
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
                <div className="flex w-full min-w-0 items-stretch gap-[0.5rem]">
                  <div className="flex w-4 shrink-0 flex-col items-center self-stretch">
                    <div className="flex min-h-[2.25rem] w-full shrink-0 items-center justify-center">
                      <div className="size-4 shrink-0 rounded-[6.25rem] bg-[#008000]" />
                    </div>
                    {index !== project.updates.length - 1 && (
                      <div className="mt-1 w-px flex-1 min-h-[1.5rem] bg-[#CBCED2]" aria-hidden />
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-[1.125rem]">
                    <div className="flex min-h-[2.25rem] items-center justify-between gap-2">
                      <h2 className="m-0 min-w-0 flex-1 break-words text-Regular-Body-Medium leading-none text-[#79818B]">
                        {new Date(update.created_at).toLocaleDateString()}
                      </h2>
                      <div
                        className={`shrink-0 rounded-full px-3 py-1 text-xs text-white ${project.status === "completed" ? "bg-green-500" : "bg-yellow-500"}`}
                      >
                        {project.status.charAt(0).toUpperCase() +
                          project.status.slice(1)}
                      </div>
                    </div>
                    <p className="min-w-0 max-w-full whitespace-pre-wrap [overflow-wrap:anywhere] text-Regular-Body-Large text-neutral-40">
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
    </div>
  );
};

export default ViewProject;
