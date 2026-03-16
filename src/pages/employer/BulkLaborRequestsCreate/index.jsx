import { useRef, useState, useEffect, useMemo } from "react";
import { Link, useLocation } from "react-router";
import { Formik, Form } from "formik";
import { ArrowLeft, FileText, Image } from "lucide-react";
import { toast } from "react-toastify";
import Upperlayout from "../../../components/Upperlayout";
import { initialValues, ACCEPTED_TYPES, MAX_FILE_SIZE } from "./constants";
import { validationSchema } from "./validation";
import BulkLaborRequestReview from "./BulkLaborRequestReview";
import BulkLaborRequestForm from "./BulkLaborRequestForm";
import BulkRequestSubmittedModal from "./BulkRequestSubmittedModal";
import {
  useCreateBulkLabourRequestMutation,
  useUpdateBulkLabourRequestMutation,
  useUploadTalentRequestFileMutation,
  useGetBulkLabourTalentRequestsQuery,
  useUpdateTalentRequestMutation,
} from "../../../redux/employerSlice";

function talentRequestToFormRequest(tr) {
  const start = tr.preferred_start_date ? new Date(tr.preferred_start_date) : null;
  const days = Number(tr.duration_days) || 0;
  let duration = "";
  if (start && !Number.isNaN(start.getTime()) && days > 0) {
    const end = new Date(start);
    end.setDate(end.getDate() + days);
    duration = end.toISOString().split("T")[0];
  }
  return {
    job_title: tr.job_title ?? "",
    job_role: tr.job_role ?? "",
    preferred_start_date: tr.preferred_start_date ?? "",
    duration: duration || (tr.duration ?? ""),
    number_of_workers: String(tr.number_of_workers ?? ""),
    location: tr.location ?? "",
    notes: tr.notes ?? "",
  };
}

const BulkLaborRequestsCreate = () => {
  const location = useLocation();
  const editRequest = location.state?.editRequest ?? null;

  const { data: talentRequestsData } = useGetBulkLabourTalentRequestsQuery(
    editRequest?.id,
    {
      skip: !editRequest?.id,
    }
  );

  const fileInputRef = useRef(null);
  const [step, setStep] = useState("form");
  const [submittedRequest, setSubmittedRequest] = useState(null);
  const [currentUploadRequestIndex, setCurrentUploadRequestIndex] = useState(0);
  const initialUploads = useMemo(() => {
    const data = talentRequestsData;
    let source = [];

    if (Array.isArray(data)) {
      source = data;
    } else if (Array.isArray(data?.talent_requests)) {
      source = data.talent_requests;
    } else if (data && typeof data === "object") {
      const firstArray = Object.values(data).find(
        (v) =>
          Array.isArray(v) &&
          v.length > 0 &&
          (v[0]?.job_title ||
            v[0]?.job_role ||
            v[0]?.preferred_start_date ||
            v[0]?.location)
      );
      if (firstArray) source = firstArray;
    }

    if (!source.length && Array.isArray(editRequest?.talent_requests)) {
      source = editRequest.talent_requests;
    }

    if (source.length) {
      const obj = {};
      source.forEach((_, i) => {
        obj[i] = [];
      });
      return obj;
    }
    return { 0: [] };
  }, [talentRequestsData, editRequest?.talent_requests]);
  const [uploadedFilesByRequestIndex, setUploadedFilesByRequestIndex] = useState(initialUploads);
  const [isDragging, setIsDragging] = useState(false);
  const [dragRequestIndex, setDragRequestIndex] = useState(null);
  const [uploadsExpandedByRequest, setUploadsExpandedByRequest] = useState({ 0: true });
  const [reviewUploadsExpandedByRequest, setReviewUploadsExpandedByRequest] = useState({});

  const setReviewUploadsExpandedFor = (idx, value) => {
    setReviewUploadsExpandedByRequest((prev) => ({ ...prev, [idx]: value }));
  };
  const getReviewUploadsExpanded = (idx) => reviewUploadsExpandedByRequest[idx] !== false;

  const handleFileSelect = (e) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    addFiles(currentUploadRequestIndex, files);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const addFiles = (requestIndex, newFiles) => {
    const valid = newFiles.filter((file) => {
      const validType = ACCEPTED_TYPES.includes(file.type);
      const validSize = file.size <= MAX_FILE_SIZE;
      return validType && validSize;
    });
    const newEntries = valid.map((file) => ({ file, progress: 0 }));
    setUploadedFilesByRequestIndex((prev) => ({
      ...prev,
      [requestIndex]: [...(prev[requestIndex] ?? []), ...newEntries],
    }));
  };

  useEffect(() => {
    const allEntries = Object.entries(uploadedFilesByRequestIndex).flatMap(([idx, list]) =>
      (list ?? []).map((item) => ({ requestIndex: Number(idx), item }))
    );
    const incomplete = allEntries.filter(({ item }) => item.progress < 100);
    if (incomplete.length === 0) return;
    const t = setTimeout(() => {
      setUploadedFilesByRequestIndex((prev) => {
        const next = { ...prev };
        Object.keys(next).forEach((key) => {
          const list = next[key] ?? [];
          next[key] = list.map((item) =>
            item.progress < 100 ? { ...item, progress: 100 } : item
          );
        });
        return next;
      });
    }, 1200);
    return () => clearTimeout(t);
  }, [uploadedFilesByRequestIndex]);

  const removeFile = (requestIndex, fileIndex) => {
    setUploadedFilesByRequestIndex((prev) => {
      const list = (prev[requestIndex] ?? []).filter((_, i) => i !== fileIndex);
      return { ...prev, [requestIndex]: list };
    });
  };

  const handleDragOver = (e, requestIndex) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    setDragRequestIndex(requestIndex);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    setDragRequestIndex(null);
  };

  const handleDrop = (e, requestIndex) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    setDragRequestIndex(null);
    if (e.dataTransfer.files) addFiles(requestIndex, Array.from(e.dataTransfer.files));
  };

  const setUploadsExpanded = (requestIndex, value) => {
    setUploadsExpandedByRequest((prev) => ({ ...prev, [requestIndex]: value }));
  };

  const [createBulkLabourRequest, { isLoading: isCreating }] = useCreateBulkLabourRequestMutation();
  const [, { isLoading: isUpdating }] = useUpdateBulkLabourRequestMutation();
  const [uploadTalentRequestFile, { isLoading: isUploading }] = useUploadTalentRequestFileMutation();
  const [updateTalentRequest] = useUpdateTalentRequestMutation();

  const existingUploadsByRequestIndex = useMemo(() => {
    const data = talentRequestsData;
    let source = [];

    if (Array.isArray(data)) {
      source = data;
    } else if (Array.isArray(data?.talent_requests)) {
      source = data.talent_requests;
    } else if (data && typeof data === "object") {
      const firstArray = Object.values(data).find(
        (v) =>
          Array.isArray(v) &&
          v.length > 0 &&
          (v[0]?.job_title ||
            v[0]?.job_role ||
            v[0]?.preferred_start_date ||
            v[0]?.location)
      );
      if (firstArray) source = firstArray;
    }

    if (!source.length && Array.isArray(editRequest?.talent_requests)) {
      source = editRequest.talent_requests;
    }

    const result = {};
    source.forEach((tr, idx) => {
      const uploads = (tr.uploads || []).map((u) => ({
        ...u,
        url: u.file_url ?? u.url,
        name: u.filename ?? u.name ?? u.file_name,
      }));
      result[idx] = uploads;
    });
    return result;
  }, [talentRequestsData, editRequest?.talent_requests]);

  const formInitialValues = useMemo(() => {
    const data = talentRequestsData;
    let talentRequestsSource = [];

    if (Array.isArray(data)) {
      talentRequestsSource = data;
    } else if (Array.isArray(data?.talent_requests)) {
      talentRequestsSource = data.talent_requests;
    } else if (data && typeof data === "object") {
      const firstArray = Object.values(data).find(
        (v) =>
          Array.isArray(v) &&
          v.length > 0 &&
          (v[0]?.job_title ||
            v[0]?.job_role ||
            v[0]?.preferred_start_date ||
            v[0]?.location)
      );
      if (firstArray) talentRequestsSource = firstArray;
    }

    if (!talentRequestsSource.length && Array.isArray(editRequest?.talent_requests)) {
      talentRequestsSource = editRequest.talent_requests;
    }

    const base = {
      agree_terms: false,
      response: "",
    };

    if (talentRequestsSource.length) {
      return {
        ...base,
        requests: talentRequestsSource.map(talentRequestToFormRequest),
      };
    }

    return { ...initialValues, ...base };
  }, [editRequest, talentRequestsData]);

  function toDurationDays(duration, startDate) {
    const n = Number(duration);
    if (!Number.isNaN(n) && n >= 0) return n;
    if (duration && startDate) {
      const start = new Date(startDate);
      const end = new Date(duration);
      if (!Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime())) {
        return Math.max(0, Math.ceil((end - start) / (24 * 60 * 60 * 1000)));
      }
    }
    return 0;
  }

  const handleSubmit = async (values) => {
    try {
      if (editRequest?.id) {
        const data = talentRequestsData;
        let talentRequestsSource = [];

        if (Array.isArray(data)) {
          talentRequestsSource = data;
        } else if (Array.isArray(data?.talent_requests)) {
          talentRequestsSource = data.talent_requests;
        } else if (data && typeof data === "object") {
          const firstArray = Object.values(data).find(
            (v) =>
              Array.isArray(v) &&
              v.length > 0 &&
              (v[0]?.job_title ||
                v[0]?.job_role ||
                v[0]?.preferred_start_date ||
                v[0]?.location)
          );
          if (firstArray) talentRequestsSource = firstArray;
        }

        if (!talentRequestsSource.length) {
          toast.error("Unable to update this request. Please try again.");
          return;
        }

        const requestsToSend = (values.requests || []).map((r, index) => {
          const original = talentRequestsSource[index] || {};
          return {
            talent_request_id: original.id,
            job_title: r.job_title,
            job_role: r.job_role,
            preferred_start_date: r.preferred_start_date,
            duration_days: toDurationDays(r.duration, r.preferred_start_date),
            number_of_workers: Number(r.number_of_workers) || 0,
            budget: 0,
            location: r.location ?? "",
            notes: r.notes ?? "",
          };
        });

        // Ensure all have IDs
        if (requestsToSend.some((r) => !r.talent_request_id)) {
          toast.error("Unable to update this request. Missing talent request ID.");
          return;
        }

        // Update each talent request
        for (const req of requestsToSend) {
          // eslint-disable-next-line no-await-in-loop
          await updateTalentRequest(req).unwrap();
        }

        // Upload any new files for each talent request
        for (let i = 0; i < requestsToSend.length; i++) {
          const talentRequestId = requestsToSend[i].talent_request_id;
          const fileEntries = uploadedFilesByRequestIndex[i] ?? [];
          const files = fileEntries.map((e) => e?.file).filter(Boolean);
          if (talentRequestId && files.length > 0) {
            // eslint-disable-next-line no-await-in-loop
            await uploadTalentRequestFile({ talent_request_id: talentRequestId, files }).unwrap();
          }
        }

        setSubmittedRequest({
          reference: editRequest.reference ?? editRequest.id,
          status: editRequest.status ?? "pending_review",
        });
        return;
      }

      const talent_requests = (values.requests || []).map((r) => ({
        job_title: r.job_title,
        job_role: r.job_role,
        preferred_start_date: r.preferred_start_date,
        duration_days: toDurationDays(r.duration, r.preferred_start_date),
        number_of_workers: Number(r.number_of_workers) || 0,
        budget: 0,
        location: r.location ?? "",
        notes: r.notes ?? "",
      }));

      const response = await createBulkLabourRequest({ talent_requests }).unwrap();
      const bulkRequestId = response?.id;
      const talentRequestIds = response?.talent_requests ?? [];
      for (let i = 0; i < talentRequestIds.length; i++) {
        const talentRequestId = talentRequestIds[i]?.id ?? talentRequestIds[i];
        const fileEntries = uploadedFilesByRequestIndex[i] ?? [];
        const files = fileEntries.map((e) => e?.file).filter(Boolean);
        if (talentRequestId && files.length > 0) {
          await uploadTalentRequestFile({ talent_request_id: talentRequestId, files }).unwrap();
        }
      }
      setSubmittedRequest({
        reference: response?.reference ?? response?.id ?? "",
        status: response?.status ?? "pending_review",
      });
    } catch (error) {
      toast.error(
        error?.data?.message || error?.message || "Failed to save bulk labour request."
      );
    }
  };

  const onRemoveRequest = (arrayHelpers, index) => {
    arrayHelpers.remove(index);
    setUploadedFilesByRequestIndex((prev) => {
      const next = {};
      Object.entries(prev).forEach(([key, list]) => {
        const k = Number(key);
        if (k < index) next[k] = list;
        else if (k > index) next[k - 1] = list;
      });
      return next;
    });
    setUploadsExpandedByRequest((prev) => {
      const next = {};
      Object.entries(prev).forEach(([key, value]) => {
        const k = Number(key);
        if (k < index) next[k] = value;
        else if (k > index) next[k - 1] = value;
      });
      return next;
    });
  };

  const getFileIcon = (file) => {
    const isImage = file.type.startsWith("image/");
    return isImage ? (
      <Image className="h-5 w-5 text-neutral-60" />
    ) : (
      <FileText className="h-5 w-5 text-neutral-60" />
    );
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-start gap-4 overflow-x-hidden bg-inherit px-0.5 py-4 sm:gap-[1.69rem] sm:px-4 md:px-[1rem] md:py-6 2xl:px-[1.5rem]">
      <Upperlayout />
      <div className="flex w-full min-w-0 flex-1 flex-col gap-4 min-h-0 sm:gap-[1.69rem]">
        <header className="flex w-full shrink-0 flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:justify-between">
          {step === "form" && (
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <h1 className="text-Semi-bold-Headline-Large text-primary-10 md:text-Semi-bold-Headline-Medium">
                Submit a Request
              </h1>
              <p className="text-Regular-Body-Large text-neutral-40">
                Request bulk talent or specialized resources for your project
              </p>
            </div>
          )}
          {step === "form" && (
            <div className="flex w-full flex-row gap-2 sm:flex-row sm:flex-nowrap md:w-auto md:flex-shrink-0 md:gap-3">
              <Link
                to="/employer/bulk-labor-requests"
                className="inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-[100px] border border-primary-40 bg-primary-100 px-4 py-2.5 text-Medium-Body-Small font-medium text-primary-40 transition-colors hover:bg-primary-95 md:flex-initial md:gap-2 md:px-6 md:py-3 md:text-Medium-Body-Large"
              >
                <ArrowLeft size={18} className="shrink-0 md:h-5 md:w-5" />
                <span className="truncate">Back to Dashboard</span>
              </Link>
              <Link
                to="/employer/bulk-labor-requests"
                className="inline-flex min-w-0 flex-1 items-center justify-center rounded-[100px] bg-primary-40 px-4 py-2.5 text-Medium-Body-Small font-medium text-white transition-colors hover:bg-primary-50 md:flex-initial md:px-6 md:py-3 md:text-Medium-Body-Large"
              >
                View My Requests
              </Link>
            </div>
          )}
        </header>

        <div className="flex w-full min-w-0 flex-1 flex-col justify-center overflow-hidden rounded-[16px] border border-neutral-90 bg-white min-h-0 gap-6 px-2 py-2 sm:p-6 md:p-8">
          <div className="flex w-full min-w-0 flex-1 flex-col items-stretch justify-center gap-6 overflow-x-hidden overflow-y-auto min-h-0">
            <Formik
              initialValues={formInitialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
              enableReinitialize
            >
              {({ errors, touched, values, validateForm, setTouched }) => (
                <Form className="flex w-full min-w-0 flex-col gap-6">
                  {step === "review" ? (
                    <BulkLaborRequestReview
                      values={values}
                      uploadedFilesByRequestIndex={uploadedFilesByRequestIndex}
                      existingUploadsByRequestIndex={existingUploadsByRequestIndex}
                      removeFile={removeFile}
                      getReviewUploadsExpanded={getReviewUploadsExpanded}
                      setReviewUploadsExpandedFor={setReviewUploadsExpandedFor}
                      onBack={() => setStep("form")}
                      isSubmitting={isCreating || isUpdating || isUploading}
                    />
                  ) : (
                    <BulkLaborRequestForm
                      fileInputRef={fileInputRef}
                      onFileSelect={handleFileSelect}
                      setCurrentUploadRequestIndex={setCurrentUploadRequestIndex}
                      uploadedFilesByRequestIndex={uploadedFilesByRequestIndex}
                      removeFile={removeFile}
                      uploadsExpandedByRequest={uploadsExpandedByRequest}
                      setUploadsExpanded={setUploadsExpanded}
                      isDragging={isDragging}
                      dragRequestIndex={dragRequestIndex}
                      handleDragOver={handleDragOver}
                      handleDragLeave={handleDragLeave}
                      handleDrop={handleDrop}
                      onRemoveRequest={onRemoveRequest}
                      getFileIcon={getFileIcon}
                      values={values}
                      errors={errors}
                      touched={touched}
                      validateForm={validateForm}
                      setStep={setStep}
                      setTouched={setTouched}
                      isEditMode={!!editRequest}
                      existingUploads={(() => {
                        const data = talentRequestsData;
                        let uploads = [];

                        if (Array.isArray(data)) {
                          uploads = data.flatMap((tr) => tr.uploads || []);
                        } else if (Array.isArray(data?.talent_requests)) {
                          uploads = data.talent_requests.flatMap((tr) => tr.uploads || []);
                        } else if (data && typeof data === "object") {
                          const firstArray = Object.values(data).find((v) => Array.isArray(v));
                          if (firstArray) {
                            uploads = firstArray.flatMap((tr) => tr.uploads || []);
                          }
                        }

                        return uploads.map((u) => ({
                          ...u,
                          url: u.file_url ?? u.url,
                          name: u.filename ?? u.name ?? u.file_name,
                        }));
                      })()}
                    />
                  )}
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>

      <BulkRequestSubmittedModal
        isOpen={!!submittedRequest}
        onClose={() => setSubmittedRequest(null)}
        requestId={submittedRequest?.reference}
        status={submittedRequest?.status}
      />
    </div>
  );
};

export default BulkLaborRequestsCreate;
