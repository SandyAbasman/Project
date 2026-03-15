import { Calendar, ChevronDown, ChevronUp, Clock, FileText, Image, MapPin, Trash2 } from "lucide-react";
import { formatRoleLabel, formatDate, formatDuration, formatLocation } from "./formatters";

const ReviewRequestCard = ({
  request,
  requestIndex,
  uploadedFiles,
  existingUploads = [],
  onRemoveFile,
  uploadsExpanded,
  onToggleUploads,
}) => {
  const roleName = formatRoleLabel(request.job_title) || formatRoleLabel(request.job_role) || "Role";
  const hasFiles = (uploadedFiles ?? []).length > 0;
  const hasExistingFiles = (existingUploads ?? []).length > 0;

  return (
    <div className="flex min-w-0 flex-col gap-4 rounded-[16px] bg-white p-6">
      <div className="flex items-center gap-[10px] self-stretch border-b border-neutral-90 pb-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-40 text-Medium-Body-Small font-medium text-white">
          {requestIndex + 1}
        </span>
        <span className="min-w-0 truncate font-inter text-base font-semibold leading-6 tracking-[0.00938rem] text-neutral-20">
          {roleName}
        </span>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-90">
            <img src="/images/suitcase.svg" alt="" className="h-4 w-4 opacity-70" style={{ filter: "brightness(0)" }} aria-hidden />
          </span>
          <div className="min-w-0 flex flex-col gap-0.5">
            <span className="font-inter text-base font-normal leading-6 tracking-[0.03125rem] text-neutral-40">
              Job Role
            </span>
            <span className="truncate text-Medium-Body-Small text-primary-10">{formatRoleLabel(request.job_role)}</span>
          </div>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-90">
            <img src="/images/UsersThree.svg" alt="" className="h-4 w-4 opacity-70" style={{ filter: "brightness(0)" }} aria-hidden />
          </span>
          <div className="min-w-0 flex flex-col gap-0.5">
            <span className="font-inter text-base font-normal leading-6 tracking-[0.03125rem] text-neutral-40">
              Number of Workers
            </span>
            <span className="truncate text-Medium-Body-Small text-primary-10">{request.number_of_workers}</span>
          </div>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-90">
            <Calendar className="h-4 w-4 text-neutral-60" />
          </span>
          <div className="min-w-0 flex flex-col gap-0.5">
            <span className="font-inter text-base font-normal leading-6 tracking-[0.03125rem] text-neutral-40">
              Start Date
            </span>
            <span className="truncate text-Medium-Body-Small text-primary-10">{formatDate(request.preferred_start_date)}</span>
          </div>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-90">
            <Clock className="h-4 w-4 text-neutral-60" />
          </span>
          <div className="min-w-0 flex flex-col gap-0.5">
            <span className="font-inter text-base font-normal leading-6 tracking-[0.03125rem] text-neutral-40">
              Duration
            </span>
            <span className="truncate text-Medium-Body-Small text-primary-10">{formatDuration(request.duration)}</span>
          </div>
        </div>
        <div className="flex min-w-0 items-center gap-2 sm:col-span-2 md:col-span-1">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-90">
            <MapPin className="h-4 w-4 text-neutral-60" />
          </span>
          <div className="min-w-0 flex flex-col gap-0.5">
            <span className="font-inter text-base font-normal leading-6 tracking-[0.03125rem] text-neutral-40">
              Location
            </span>
            <span className="truncate text-Medium-Body-Small text-primary-10">{formatLocation(request.location)}</span>
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-shrink-0 flex-col items-start gap-[10px] rounded-lg bg-secondary-40 p-4">
        <h2 className="font-inter text-base font-semibold leading-6 tracking-[0.00938rem] text-white">
          Special Requirements
        </h2>
        <p className="w-full break-words text-Regular-Body-Small text-white whitespace-pre-wrap">
          {(request.notes ?? "").trim() || "None"}
        </p>
      </div>

      {hasExistingFiles && (
        <div className="flex flex-col rounded-lg border border-neutral-80 bg-primary-100 overflow-hidden">
          <div className="flex w-full items-center justify-between gap-2 border-b border-neutral-80 bg-primary-100 px-3 py-2.5 text-left md:px-4 md:py-3">
            <div className="flex items-center gap-4">
              <span className="text-Medium-Body-Large text-primary-10">Previously Uploaded Files</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary-40 px-1.5 text-Medium-Body-Small font-medium text-white">
                {existingUploads.length}
              </span>
            </div>
          </div>
          <ul className="flex flex-col gap-2 p-3 pt-2 md:p-4 md:pt-2">
            {existingUploads.map((upload, idx) => (
              <li
                key={upload?.id ?? upload?.url ?? idx}
                className="flex min-h-[73px] items-center gap-2 self-stretch rounded-lg bg-[#FBFBFB] px-3 py-3 md:px-4 md:py-4"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <FileText className="h-5 w-5 shrink-0 text-neutral-60" />
                  {upload?.url ? (
                    <a
                      href={upload.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate text-Regular-Body-Small text-primary-40 underline hover:text-primary-50"
                    >
                      {upload?.name ?? upload?.file_name ?? `File ${idx + 1}`}
                    </a>
                  ) : (
                    <span className="truncate text-Regular-Body-Small text-neutral-20">
                      {upload?.name ?? upload?.file_name ?? `File ${idx + 1}`}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col rounded-lg border border-neutral-80 bg-primary-100 overflow-hidden">
        <button
          type="button"
          onClick={hasFiles ? onToggleUploads : undefined}
          disabled={!hasFiles}
          className="flex w-full items-center justify-between gap-2 border-b border-neutral-80 bg-primary-100 px-3 py-2.5 text-left transition-colors hover:bg-neutral-98 disabled:hover:bg-primary-100 disabled:cursor-not-allowed disabled:opacity-60 md:px-4 md:py-3"
          aria-expanded={hasFiles ? uploadsExpanded : false}
        >
          <div className="flex items-center gap-4">
            <span className="text-Medium-Body-Large text-primary-10">Uploaded Files</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary-40 px-1.5 text-Medium-Body-Small font-medium text-white">
              {(uploadedFiles ?? []).length}
            </span>
          </div>
          {uploadsExpanded && hasFiles ? (
            <ChevronUp size={20} className="shrink-0 text-neutral-40" />
          ) : (
            <ChevronDown size={20} className="shrink-0 text-neutral-40" />
          )}
        </button>
        {uploadsExpanded && hasFiles && (
          <ul className="flex flex-col gap-2 p-3 pt-2 md:p-4 md:pt-2">
            {(uploadedFiles ?? []).map((entry, fileIndex) => (
              <li
                key={`${requestIndex}-${entry.file.name}-${fileIndex}`}
                className="flex min-h-[73px] items-center gap-2 self-stretch rounded-lg bg-[#FBFBFB] px-3 py-3 md:px-4 md:py-4"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  {entry.file.type.startsWith("image/") ? (
                    <Image className="h-5 w-5 shrink-0 text-neutral-60" />
                  ) : (
                    <FileText className="h-5 w-5 shrink-0 text-neutral-60" />
                  )}
                  <span className="truncate text-Regular-Body-Small text-neutral-20">{entry.file.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveFile(requestIndex, fileIndex)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded text-neutral-60 hover:bg-neutral-90 hover:text-neutral-10"
                  aria-label={`Remove ${entry.file.name}`}
                >
                  <Trash2 size={18} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ReviewRequestCard;
