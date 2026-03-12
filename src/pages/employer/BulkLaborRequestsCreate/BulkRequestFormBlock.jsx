import { Calendar, ChevronDown, ChevronUp, Trash2, X } from "lucide-react";
import { TextInput, TextArea } from "../../../components/InputField";
import Button from "../../../components/Button";
import { LOCATION_OPTIONS } from "./constants";

const BulkRequestFormBlock = ({
  requestIndex,
  requestsLength,
  uploadedFiles,
  removeFile,
  expanded,
  onToggleExpand,
  isDragging,
  isDragTarget,
  onDragOver,
  onDragLeave,
  onDrop,
  onBrowseClick,
  onRemoveRequest,
  getFileIcon,
}) => {
  const canRemove = requestsLength > 1;
  const hasFiles = (uploadedFiles ?? []).length > 0;
  const isExpanded = expanded ?? true;

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex w-full items-center justify-between gap-3 self-stretch rounded-lg bg-secondary-40 p-3 md:p-4">
        <h2 className="min-w-0 flex-1 text-Semi-bold-Headline-Small text-white">
          Bulk Talent Request {requestIndex + 1}
        </h2>
        <button
          type="button"
          onClick={() => onRemoveRequest(requestIndex)}
          disabled={!canRemove}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white transition-colors hover:bg-secondary-30 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed md:h-auto md:w-auto md:p-1"
          aria-label="Remove request"
        >
          <Trash2 size={20} className="shrink-0" />
        </button>
      </div>

      <div className="flex w-full flex-col items-stretch gap-6">
        <div className="flex w-full flex-col gap-4 md:flex-row md:flex-nowrap md:gap-8">
          <div className="w-full min-w-0 flex-1">
            <TextInput label="Job Title*" name={`requests.${requestIndex}.job_title`} as="select">
              <option value="">What is this job called?</option>
              <option value="electrician">Electrician</option>
              <option value="plumber">Plumber</option>
              <option value="carpenter">Carpenter</option>
              <option value="painter">Painter</option>
              <option value="general_laborer">General Laborer</option>
              <option value="site_supervisor">Site Supervisor</option>
              <option value="other">Other</option>
            </TextInput>
          </div>
          <div className="w-full min-w-0 flex-1">
            <TextInput label="Job Role*" name={`requests.${requestIndex}.job_role`} as="select">
              <option value="">Select Role</option>
              <option value="electrician">Electrician</option>
              <option value="plumber">Plumber</option>
              <option value="carpenter">Carpenter</option>
              <option value="painter">Painter</option>
              <option value="laborer">Laborer</option>
              <option value="supervisor">Supervisor</option>
              <option value="other">Other</option>
            </TextInput>
          </div>
        </div>

        <div className="flex w-full flex-col gap-4 md:flex-row md:flex-nowrap md:gap-8">
          <div className="w-full min-w-0 flex-1">
            <TextInput
              label="Preferred Start Date*"
              name={`requests.${requestIndex}.preferred_start_date`}
              type="date"
              placeholder="When should they start?"
              trailingIcon={<Calendar size={20} className="text-neutral-60" />}
            />
          </div>
          <div className="w-full min-w-0 flex-1">
            <TextInput
              label="Duration*"
              name={`requests.${requestIndex}.duration`}
              type="date"
              placeholder="How long will this job last?"
              trailingIcon={<Calendar size={20} className="text-neutral-60" />}
            />
          </div>
        </div>

        <TextInput
          label="Number of Workers*"
          name={`requests.${requestIndex}.number_of_workers`}
          type="number"
          min={1}
          placeholder="How many people do you need?"
        />
        <TextInput
          label="Location*"
          name={`requests.${requestIndex}.location`}
          as="select"
        >
          <option value="">Select location (state)</option>
          {LOCATION_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </TextInput>
        <TextArea
          label="Notes / Special Requirements"
          name={`requests.${requestIndex}.notes`}
          placeholder="Add any extra details"
        />

        <div className="flex w-full flex-col gap-3">
          <h3 className="text-Medium-Body-Large text-primary-10">
            Upload Supporting Documents
          </h3>
          <div
            onDragOver={(e) => onDragOver(e, requestIndex)}
            onDragLeave={onDragLeave}
            onDrop={(e) => onDrop(e, requestIndex)}
            className={`flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-neutral-80 bg-primary-100 px-4 py-6 md:py-10 ${
              isDragging && isDragTarget ? "border-primary-40 bg-primary-98" : ""
            }`}
          >
            <img src="/images/UploadSimple.svg" alt="" className="h-10 w-10 shrink-0 text-neutral-60" aria-hidden />
            <p className="text-center text-Regular-Body-Small text-neutral-40">
              Upload any relevant documents such as project plans, site layouts, specifications, or other supporting materials
            </p>
            <p className="text-center text-Regular-Body-Small text-neutral-60">
              Accepted formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB each)
            </p>
            <Button
              type="button"
              onClick={() => onBrowseClick(requestIndex)}
              className="flex items-center gap-[0.62rem] border border-primary-40 bg-white text-primary-40"
            >
              Browse Files
            </Button>
          </div>

          {hasFiles && (
            <div className="flex w-full flex-col rounded-lg border border-neutral-80 bg-primary-100">
              <button
                type="button"
                onClick={() => onToggleExpand(requestIndex, !isExpanded)}
                className="flex w-full items-center justify-between gap-2 border-b border-neutral-80 bg-primary-100 px-3 py-2.5 text-left transition-colors hover:bg-neutral-98 md:px-4 md:py-3"
                aria-expanded={isExpanded}
                aria-label={isExpanded ? "Collapse uploaded files" : "Expand uploaded files"}
              >
                <div className="flex items-center gap-4">
                  <span className="text-Medium-Body-Large text-primary-10">Uploaded Files</span>
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary-40 px-1.5 text-Medium-Body-Small font-medium text-white">
                    {uploadedFiles.length}
                  </span>
                </div>
                {isExpanded ? (
                  <ChevronUp size={20} className="shrink-0 text-neutral-40" />
                ) : (
                  <ChevronDown size={20} className="shrink-0 text-neutral-40" />
                )}
              </button>
              {isExpanded && (
                <ul className="flex flex-col gap-2 p-3 pt-2 md:p-4 md:pt-2">
                  {uploadedFiles.map((entry, fileIndex) => (
                    <li
                      key={`${entry.file.name}-${fileIndex}`}
                      className="flex min-h-[73px] items-center gap-1.5 self-stretch rounded-lg bg-[#FBFBFB] px-3 py-3 transition-colors duration-150 hover:bg-neutral-95 md:gap-2 md:px-4 md:py-4"
                    >
                      <div className="flex min-w-0 shrink-0 items-center gap-2 md:min-w-[140px]">
                        {getFileIcon(entry.file)}
                        <span className="font-inter text-xs font-normal leading-[20px] tracking-[0.25px] text-neutral-20 md:hidden">
                          {entry.file.name.length > 5 ? `${entry.file.name.slice(0, 5)}.....` : entry.file.name}
                        </span>
                        <span className="hidden truncate font-inter text-xs font-normal leading-[20px] tracking-[0.25px] text-neutral-20 md:inline md:max-w-[140px]">
                          {entry.file.name}
                        </span>
                      </div>
                      <div className="flex flex-1 min-w-0 items-center justify-end gap-2">
                        <div className="h-1.5 w-16 min-w-[40px] max-w-[80px] shrink-0 overflow-hidden rounded-full bg-[#E6EEED] md:h-2 md:w-24 md:min-w-[60px] md:max-w-[120px]">
                          <div
                            className="h-full rounded-full bg-[#317765]"
                            style={{ width: `${entry.progress}%` }}
                            role="progressbar"
                            aria-valuenow={entry.progress}
                            aria-valuemin={0}
                            aria-valuemax={100}
                          />
                        </div>
                        <span className="shrink-0 font-inter text-xs font-normal leading-[20px] tracking-[0.25px] text-neutral-20">
                          {entry.progress}%
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(requestIndex, fileIndex)}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded text-neutral-60 hover:bg-neutral-90 hover:text-neutral-10 md:h-auto md:w-auto md:p-1"
                        aria-label={entry.progress >= 100 ? `Remove ${entry.file.name}` : `Cancel upload ${entry.file.name}`}
                      >
                        {entry.progress >= 100 ? <Trash2 size={18} /> : <X size={18} />}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BulkRequestFormBlock;
