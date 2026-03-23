/* eslint-disable react/prop-types */
import { Calendar, Briefcase, MapPin, Plus } from "lucide-react";

const ProjectCard = ({ project, onView, onUpdate }) => {
  const imageUrl =
    project.updates?.[0]?.media?.[0]?.url || "/images/projectImage.svg";
  const startDate = new Date(project.created_at).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  return (
    <div className="my-4 flex transform flex-col items-start overflow-hidden rounded-xl shadow-lg transition-transform hover:scale-105 md:h-auto md:w-[98%]">
      <div className="relative w-full">
        <img
          src={imageUrl}
          alt={project.job?.title}
          className="h-[17.75rem] w-full object-cover"
        />
      </div>

      <div className="flex w-full flex-col gap-[1rem] p-[1rem]">
        <div className="flex w-full min-w-0 items-start justify-between gap-2">
          <h3 className="min-w-0 flex-1 pr-2 font-inter capitalize text-black text-Semi-bold-Body-Large max-md:truncate max-md:text-Semi-bold-Body-Medium md:overflow-visible md:whitespace-normal md:text-wrap">
            {project.job?.title}
          </h3>
          {project.status !== "completed" && (
            <div
              role="button"
              tabIndex={0}
              className="shrink-0"
              onClick={() => onView(project.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onView(project.id);
              }}
            >
              <p className="cursor-pointer whitespace-nowrap text-Medium-Body-Medium text-primary-40 max-md:text-Medium-Body-Small hover:underline">
                View Details
              </p>
            </div>
          )}
        </div>

        <div className="flex w-full flex-col gap-[0.5rem] font-inter text-Regular-Body-Medium text-neutral-40">
          <p className="flex items-center gap-[0.2rem] normal-case">
            <Briefcase className="size-[1rem]" />{" "}
            {project.job?.user?.company_name}
          </p>
          <p className="flex items-center gap-[0.2rem] capitalize">
            <MapPin className="size-[1rem]" /> {project?.job?.location}
          </p>
          <p className="flex items-center gap-[0.2rem]">
            <Calendar className="size-[1rem]" />{" "}
            {new Date(project.created_at).toLocaleDateString()}
          </p>
        </div>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Started {startDate}</span>
          {project.status === "ongoing" ? (
            <button
              type="button"
              onClick={() => onUpdate(project.id)}
              className="group flex items-center justify-center gap-[0.2rem] rounded-full border border-solid border-[#466804] bg-transparent px-[0.6rem] py-[0.2rem] text-sm !text-primary-40 transition-colors hover:bg-primary-40 hover:!text-white md:px-[1.5rem] md:py-[0.375rem]"
            >
              <Plus className="h-6 w-6 !text-primary-40 transition-colors group-hover:!text-white" />
              Update Projects
            </button>
          ) : project.status === "completed" ? (
            <div
              role="button"
              tabIndex={0}
              onClick={() => onView(project.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onView(project.id);
              }}
            >
              <p className="cursor-pointer text-Medium-Body-Medium text-primary-40 hover:underline">
                View Details
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
