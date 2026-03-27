import { Calendar, Briefcase } from "lucide-react";
import {
  formatProjectDueLabel,
  formatUpdateTimestamp,
  getLatestUpdate,
  getProjectDueIso,
  getProjectProgressPercent,
  normalizeProjectStatus,
  stripJobDescriptionSnippet,
} from "./projectUtils";

const StatusBadge = ({ status }) => {
  if (status === "completed") {
    return (
      <div className="flex h-7 w-max min-w-[4.5rem] shrink-0 items-center justify-center rounded-full bg-[#E5F7E9] px-2.5 py-1.5">
        <span className="whitespace-nowrap text-Regular-Body-Small leading-4 tracking-[0.025rem] text-success-20">
          Completed
        </span>
      </div>
    );
  }
  if (status === "on_hold") {
    return (
      <div className="flex h-7 w-max min-w-[4.5rem] shrink-0 items-center justify-center rounded-full bg-secondary-90 px-2.5 py-1.5">
        <span className="whitespace-nowrap text-Regular-Body-Small leading-4 tracking-[0.025rem] text-secondary-20">
          On Hold
        </span>
      </div>
    );
  }
  return (
    <div className="flex h-7 w-max min-w-[4.5rem] shrink-0 items-center justify-center rounded-full bg-[#E5F7E9] px-2.5 py-1.5">
      <span className="whitespace-nowrap text-Regular-Body-Small leading-4 tracking-[0.025rem] text-success-30">
        Ongoing
      </span>
    </div>
  );
};

const ProjectCard = ({ project, onView, onDelete }) => {
  const normalized = normalizeProjectStatus(project);
  const progress = getProjectProgressPercent(project);
  const dueLabel = formatProjectDueLabel(getProjectDueIso(project));
  const description =
    stripJobDescriptionSnippet(project.job?.description) ||
    stripJobDescriptionSnippet(project.job?.requirements) ||
    project.job?.location ||
    "";
  const latest = getLatestUpdate(project);
  const showLatestBlock = normalized === "ongoing" && latest;

  const openView = () => onView(project.id);

  return (
    <div
      className="flex w-full cursor-pointer flex-col gap-2 rounded-[1.5rem] bg-white p-6 transition-shadow duration-200 hover:shadow-sm max-md:p-4"
      onClick={openView}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openView();
        }
      }}
    >
      <div className="flex w-full min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex min-w-0 flex-col gap-2">
            <h3 className="min-w-0 text-Semi-bold-Title-Medium text-primary-10 max-md:text-Semi-bold-Body-Medium">
              {project.job?.title}
            </h3>
            <div className="flex flex-wrap items-center gap-4">
              <p className="flex max-w-full items-center gap-2 text-Regular-Body-Medium leading-5 tracking-[0.00625rem] text-neutral-40">
                <Briefcase className="h-5 w-5 shrink-0 text-neutral-40" aria-hidden />
                <span className="min-w-0 truncate normal-case">
                  {project.job?.user?.company_name ?? "—"}
                </span>
              </p>
              {dueLabel ? (
                <p className="flex max-w-full items-center gap-2 text-Regular-Body-Medium leading-5 tracking-[0.00625rem] text-neutral-40">
                  <Calendar className="h-5 w-5 shrink-0 text-neutral-40" aria-hidden />
                  <span className="whitespace-nowrap">{dueLabel}</span>
                </p>
              ) : null}
            </div>
          </div>
          {description ? (
            <p className="text-Regular-Body-Medium leading-5 tracking-[0.00625rem] text-[#3f3f42] max-md:text-Regular-Body-Small">
              {description}
            </p>
          ) : null}
        </div>
        <StatusBadge status={normalized} />
      </div>

      <div className="flex w-full min-w-0 items-center gap-6 pt-1">
        <div className="h-[0.6875rem] min-w-0 flex-1 overflow-hidden rounded-full bg-primary-90">
          <div
            className="h-full rounded-full bg-primary-40 transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="shrink-0 whitespace-nowrap text-Regular-Body-Medium leading-5 tracking-[0.00625rem] text-primary-10">
          {progress}%
        </span>
      </div>

      <div
        className={`flex w-full items-end gap-4 pt-1 ${showLatestBlock ? "justify-between" : "justify-end"}`}
      >
        {showLatestBlock ? (
          <div className="flex min-w-0 max-w-[70%] flex-col gap-2">
            <p className="text-Semi-bold-Body-Medium leading-6 tracking-[0.009375rem] text-primary-10">
              Latest Update
            </p>
            <p className="whitespace-pre-wrap break-words text-Regular-Body-Large leading-6 tracking-[0.03125rem] text-primary-10">
              {latest.description || "—"}
            </p>
            <p className="text-Regular-Body-Large leading-6 tracking-[0.03125rem] text-primary-10">
              {formatUpdateTimestamp(latest.created_at)}
            </p>
          </div>
        ) : (
          <span className="sr-only">Project actions</span>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(project.id);
          }}
          className="ml-auto flex h-8 min-w-[6.4375rem] shrink-0 items-center justify-center self-end rounded-full bg-error-50 px-2.5 py-2.5 text-Medium-Body-Large leading-6 tracking-[0.03125rem] text-white hover:opacity-95"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
