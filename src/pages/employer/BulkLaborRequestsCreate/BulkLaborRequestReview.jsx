import { Check, X } from "lucide-react";
import Button from "../../../components/Button";
import ReviewSummaryCards from "./ReviewSummaryCards";
import ReviewRequestCard from "./ReviewRequestCard";

const BulkLaborRequestReview = ({
  values,
  uploadedFilesByRequestIndex,
  existingUploadsByRequestIndex,
  removeFile,
  getReviewUploadsExpanded,
  setReviewUploadsExpandedFor,
  onBack,
  isSubmitting = false,
}) => {
  const totalWorkers = values.requests?.reduce((sum, r) => sum + (Number(r.number_of_workers) || 0), 0) || 0;
  const laborTypeCount = values.requests?.length ?? 0;

  return (
    <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col">
      <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-6 overflow-y-auto px-2 md:px-0">
        <div className="flex flex-col gap-1">
          <h1 className="text-Semi-bold-Headline-Medium text-primary-10 md:text-Semi-bold-Headline-Large">
            Review Your Bulk Labor Request
          </h1>
          <p className="font-inter text-base font-normal leading-6 tracking-[0.03125rem] text-neutral-40">
            Please review your bulk request carefully. You can submit multiple labor roles within one request.
          </p>
        </div>

        <ReviewSummaryCards totalWorkers={totalWorkers} laborTypeCount={laborTypeCount} />

        <div className="flex w-full min-w-0 max-w-none flex-col gap-6 rounded-[16px] bg-secondary-90 px-4 py-4 max-md:-mx-2 max-md:w-[calc(100%+1rem)] md:mx-0 md:w-full md:p-6">
          <h2 className="font-inter text-Semi-bold-Headline-Small text-neutral-20 md:text-[1.375rem] md:font-medium md:leading-7">
            Labor Roles Requested:
          </h2>
          {values.requests?.map((request, idx) => (
            <ReviewRequestCard
              key={idx}
              request={request}
              requestIndex={idx}
              uploadedFiles={uploadedFilesByRequestIndex[idx]}
              existingUploads={existingUploadsByRequestIndex?.[idx] ?? []}
              onRemoveFile={removeFile}
              uploadsExpanded={getReviewUploadsExpanded(idx)}
              onToggleUploads={() =>
                setReviewUploadsExpandedFor(idx, !getReviewUploadsExpanded(idx))
              }
            />
          ))}
        </div>
      </div>

      <div className="flex w-full flex-shrink-0 flex-col gap-3 border-t border-neutral-90 bg-white pt-4 md:flex-row md:items-center md:justify-between">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="flex w-full items-center justify-center gap-2 !rounded-[100px] py-3 text-Medium-Body-Small font-medium sm:text-Medium-Body-Large md:w-auto"
        >
          <X size={20} className="shrink-0" />
          Back
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-[100px] bg-primary-40 py-3 text-Medium-Body-Small font-medium text-white hover:bg-primary-50 disabled:opacity-60 disabled:cursor-not-allowed sm:text-Medium-Body-Large md:w-auto"
        >
          <Check size={20} className="shrink-0" />
          {isSubmitting ? "Submitting…" : "Submit Request"}
        </Button>
      </div>
    </div>
  );
};

export default BulkLaborRequestReview;
