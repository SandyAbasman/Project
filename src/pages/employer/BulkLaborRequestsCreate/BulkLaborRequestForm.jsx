import { Link } from "react-router";
import { Field, FieldArray } from "formik";
import { Plus, ArrowRight } from "lucide-react";
import Button from "../../../components/Button";
import { initialRequestValues } from "./constants";
import BulkRequestFormBlock from "./BulkRequestFormBlock";

const BulkLaborRequestForm = ({
  fileInputRef,
  onFileSelect,
  setCurrentUploadRequestIndex,
  uploadedFilesByRequestIndex,
  removeFile,
  uploadsExpandedByRequest,
  setUploadsExpanded,
  isDragging,
  dragRequestIndex,
  handleDragOver,
  handleDragLeave,
  handleDrop,
  onRemoveRequest,
  getFileIcon,
  values,
  errors,
  touched,
  validateForm,
  setStep,
  setTouched,
}) => {
  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
        multiple
        onChange={onFileSelect}
        aria-hidden
      />
      <FieldArray name="requests">
        {(arrayHelpers) => (
          <>
            {values.requests?.map((request, requestIndex) => (
              <BulkRequestFormBlock
                key={requestIndex}
                requestIndex={requestIndex}
                requestsLength={values.requests?.length ?? 0}
                uploadedFiles={uploadedFilesByRequestIndex[requestIndex] ?? []}
                removeFile={removeFile}
                expanded={uploadsExpandedByRequest[requestIndex] ?? true}
                onToggleExpand={(idx, value) => setUploadsExpanded(idx, value)}
                isDragging={isDragging}
                isDragTarget={dragRequestIndex === requestIndex}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onBrowseClick={(requestIndex) => {
                  setCurrentUploadRequestIndex(requestIndex);
                  fileInputRef.current?.click();
                }}
                onRemoveRequest={(idx) => onRemoveRequest(arrayHelpers, idx)}
                getFileIcon={getFileIcon}
              />
            ))}

            <div className="flex w-full min-h-[68px] flex-shrink-0 flex-col items-start gap-2 rounded-lg border border-secondary-95 bg-secondary-98 p-3 md:p-4">
              <label className="flex cursor-pointer items-start gap-2 py-0.5">
                <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                  <Field
                    type="checkbox"
                    name="agree_terms"
                    className="sr-only peer"
                    aria-label="I agree to the Terms and Conditions"
                  />
                  {values.agree_terms ? (
                    <img src="/images/CheckSquare.svg" alt="" className="h-5 w-5 min-h-5 min-w-5 object-contain object-center" width={20} height={20} aria-hidden />
                  ) : (
                    <span className="box-border h-[18px] w-[18px] min-h-[18px] min-w-[18px] rounded border border-neutral-80 bg-primary-100" aria-hidden />
                  )}
                </span>
                <span className="font-inter text-xs font-normal leading-[20px] tracking-[0.25px] text-neutral-20">
                  I agree to the{" "}
                  <Link to="#" className="text-primary-40 underline hover:text-primary-50">Terms and Conditions</Link>{" "}
                  for bulk labor recruitment services
                </span>
              </label>
              {touched.agree_terms && errors.agree_terms && (
                <div className="pt-1 font-inter text-xs font-normal leading-[20px] tracking-[0.25px] text-accent-60">{errors.agree_terms}</div>
              )}
              <p className="font-inter text-xs font-normal leading-[20px] tracking-[0.25px] text-neutral-20">
                Please read and accept our terms and conditions to proceed with your request.
              </p>
            </div>

            <div className="flex w-full flex-shrink-0 flex-col gap-3 py-4 md:flex-row md:justify-between md:items-start">
              <Button
                type="button"
                onClick={() => arrayHelpers.push({ ...initialRequestValues })}
                className="flex w-full items-center justify-center gap-2 rounded-[100px] border border-primary-40 bg-white py-3 text-Medium-Body-Small font-medium text-primary-40 sm:text-Medium-Body-Large md:w-auto md:gap-[0.62rem]"
              >
                <Plus size={20} className="shrink-0" />
                Add Another Request
              </Button>
              <Button
                type="button"
                onClick={async () => {
                  const err = await validateForm();
                  if (err && Object.keys(err).length > 0) {
                    // Mark all fields as touched so validation errors become visible
                    setTouched?.({
                      requests: values.requests?.map(() => ({
                        job_title: true,
                        job_role: true,
                        preferred_start_date: true,
                        duration: true,
                        number_of_workers: true,
                        location: true,
                        notes: true,
                      })) ?? [],
                      agree_terms: true,
                    });
                    return;
                  }
                  setStep("review");
                }}
                className="flex w-full items-center justify-center gap-2 rounded-[100px] bg-primary-40 py-3 text-Medium-Body-Small font-medium text-white hover:bg-primary-50 sm:text-Medium-Body-Large md:w-auto"
              >
                Preview Request
                <ArrowRight size={20} className="shrink-0" />
              </Button>
            </div>
          </>
        )}
      </FieldArray>
    </>
  );
};

export default BulkLaborRequestForm;
