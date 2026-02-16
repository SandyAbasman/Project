import { useRef, useState, useEffect } from "react";
import { Link } from "react-router";
import { Formik, Form, Field, FieldArray } from "formik";
import * as Yup from "yup";
import {
  ArrowLeft,
  Trash2,
  Plus,
  ArrowRight,
  FileText,
  Image,
  Calendar,
  ChevronUp,
  ChevronDown,
  X,
} from "lucide-react";
import Upperlayout from "../../components/Upperlayout";
import { TextInput, TextArea } from "../../components/InputField";
import Button from "../../components/Button";

const ACCEPTED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/jpeg",
  "image/jpg",
  "image/png",
];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const initialRequestValues = {
  job_title: "",
  job_role: "",
  preferred_start_date: "",
  duration: "",
  number_of_workers: "",
  location: "",
  notes: "",
};

const initialValues = {
  requests: [initialRequestValues],
  agree_terms: false,
};

const requestSchema = Yup.object().shape({
  job_title: Yup.string().required("Job title is required"),
  job_role: Yup.string().required("Job role is required"),
  preferred_start_date: Yup.string().required("Preferred start date is required"),
  duration: Yup.string().required("Duration is required"),
  number_of_workers: Yup.number()
    .transform((value, originalValue) =>
      originalValue === "" ? undefined : value
    )
    .required("Number of workers is required")
    .min(1, "At least 1 worker required"),
  location: Yup.string().required("Location is required"),
  notes: Yup.string(),
});

const validationSchema = Yup.object().shape({
  requests: Yup.array().of(requestSchema).min(1, "At least one request is required"),
  agree_terms: Yup.boolean().oneOf(
    [true],
    "You must accept the terms and conditions"
  ),
});

const BulkLaborRequestsCreate = () => {
  const fileInputRef = useRef(null);
  const [currentUploadRequestIndex, setCurrentUploadRequestIndex] = useState(0);
  const [uploadedFilesByRequestIndex, setUploadedFilesByRequestIndex] = useState({ 0: [] }); // { requestIndex: { file, progress }[] }
  const [isDragging, setIsDragging] = useState(false);
  const [dragRequestIndex, setDragRequestIndex] = useState(null);
  const [uploadsExpandedByRequest, setUploadsExpandedByRequest] = useState({ 0: true });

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

  // Simulate upload completion so progress goes 0 → 100 (replace with real API later)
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

  const handleSubmit = (values) => {
    console.log("Bulk request form:", values, "files by request:", uploadedFilesByRequestIndex);
    // Stub: navigate to preview or API later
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
    <div className="flex min-h-screen w-full flex-col items-start gap-[1.69rem] bg-inherit px-2 md:px-[1rem] 2xl:px-[1.5rem]">
      <Upperlayout />
      {/* Main content: fills remaining viewport (Figma 5278-22226) */}
      <div className="flex w-full flex-1 flex-col gap-[1.69rem] min-h-0">
        {/* Header: mobile (Figma 5431-12671) – title/subtitle then buttons in one row; desktop – title left, buttons right */}
        <div className="flex w-full flex-col items-stretch gap-4 md:flex-row md:flex-wrap md:items-center md:justify-between shrink-0">
          <div className="flex flex-1 flex-col gap-1 min-w-0">
            <h1 className="text-Semi-bold-Headline-Large text-primary-10 md:text-Semi-bold-Headline-Medium">
              Submit a Request
            </h1>
            <p className="text-Regular-Body-Large text-neutral-40">
              Request bulk talent or specialized resources for your project
            </p>
          </div>
          <div className="flex w-full flex-nowrap items-center justify-start gap-2 md:w-auto md:flex-shrink-0 md:gap-3">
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
        </div>

        {/* Form card (Figma 5278-22233) */}
        <div className="flex w-full flex-1 flex-col overflow-hidden rounded-2xl border border-neutral-80 bg-primary-100 min-h-0">
        <div className="flex w-full flex-1 flex-col items-start gap-6 p-4 md:p-8">
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, values }) => (
              <Form className="flex w-full flex-col gap-6">
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  multiple
                  onChange={handleFileSelect}
                  aria-hidden
                />
                <FieldArray name="requests">
                  {(arrayHelpers) => (
                    <>
                      {values.requests?.map((request, requestIndex) => (
                        <div key={requestIndex} className="flex w-full flex-col gap-6">
                          {/* Card header (Figma 5278-22235 / mobile 5431-12688) */}
                          <div className="flex w-full items-center justify-between gap-3 self-stretch rounded-lg bg-secondary-40 p-3 md:p-4">
                            <h2 className="min-w-0 flex-1 text-Semi-bold-Headline-Small text-white">
                              Bulk Talent Request {requestIndex + 1}
                            </h2>
                            <button
                              type="button"
                              onClick={() => onRemoveRequest(arrayHelpers, requestIndex)}
                              disabled={values.requests?.length === 1}
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white transition-colors hover:bg-secondary-30 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed md:h-auto md:w-auto md:p-1"
                              aria-label="Remove request"
                            >
                              <Trash2 size={20} className="shrink-0" />
                            </button>
                          </div>

                          {/* Form body for this request */}
                          <div className="flex w-full flex-col items-stretch gap-6">
                            {/* Row 1: Job Title and Job Role – stacked on mobile, one row on desktop (Figma 5431-12691) */}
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

                            {/* Row 2: Preferred Start Date and Duration – stacked on mobile, one row on desktop (Figma 5431-12691) */}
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

                            {/* Number of Workers */}
                            <TextInput
                              label="Number of Workers*"
                              name={`requests.${requestIndex}.number_of_workers`}
                              type="number"
                              min={1}
                              placeholder="How many people do you need?"
                            />

                            {/* Location */}
                            <TextInput
                              label="Location*"
                              name={`requests.${requestIndex}.location`}
                              type="text"
                              placeholder="Where is the job site?"
                            />

                            {/* Notes */}
                            <TextArea
                              label="Notes / Special Requirements"
                              name={`requests.${requestIndex}.notes`}
                              placeholder="Add any extra details"
                            />

                            {/* Upload Supporting Documents (Figma 5429-12959 / mobile 5431-12716) */}
                            <div className="flex w-full flex-col gap-3">
                              <h3 className="text-Medium-Body-Large text-primary-10">
                                Upload Supporting Documents
                              </h3>
                              <div
                                onDragOver={(e) => handleDragOver(e, requestIndex)}
                                onDragLeave={handleDragLeave}
                                onDrop={(e) => handleDrop(e, requestIndex)}
                                className={`flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-neutral-80 bg-primary-100 px-4 py-6 md:py-10 ${
                                  isDragging && dragRequestIndex === requestIndex ? "border-primary-40 bg-primary-98" : ""
                                }`}
                              >
                                <img src="/images/UploadSimple.svg" alt="" className="h-10 w-10 shrink-0 text-neutral-60" aria-hidden />
                                <p className="text-center text-Regular-Body-Small text-neutral-40">
                                  Upload any relevant documents such as project plans, site
                                  layouts, specifications, or other supporting materials
                                </p>
                                <p className="text-center text-Regular-Body-Small text-neutral-60">
                                  Accepted formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB each)
                                </p>
                                <Button
                                  type="button"
                                  onClick={() => {
                                    setCurrentUploadRequestIndex(requestIndex);
                                    fileInputRef.current?.click();
                                  }}
                                  className="flex items-center gap-[0.62rem] border border-primary-40 bg-white text-primary-40"
                                >
                                  Browse Files
                                </Button>
                              </div>

                              {/* Uploaded Files list (Figma 5429-12971 / mobile 5431-12725) */}
                              {(uploadedFilesByRequestIndex[requestIndex] ?? []).length > 0 && (
                                <div className="flex w-full flex-col rounded-lg border border-neutral-80 bg-primary-100">
                                  <button
                                    type="button"
                                    onClick={() => setUploadsExpanded(requestIndex, !(uploadsExpandedByRequest[requestIndex] ?? true))}
                                    className="flex w-full items-center justify-between gap-2 border-b border-neutral-80 bg-primary-100 px-3 py-2.5 text-left transition-colors hover:bg-neutral-98 md:px-4 md:py-3"
                                    aria-expanded={uploadsExpandedByRequest[requestIndex] ?? true}
                                    aria-label={(uploadsExpandedByRequest[requestIndex] ?? true) ? "Collapse uploaded files" : "Expand uploaded files"}
                                  >
                                    <div className="flex items-center gap-4">
                                      <span className="text-Medium-Body-Large text-primary-10">
                                        Uploaded Files
                                      </span>
                                      <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary-40 px-1.5 text-Medium-Body-Small font-medium text-white">
                                        {(uploadedFilesByRequestIndex[requestIndex] ?? []).length}
                                      </span>
                                    </div>
                                    {(uploadsExpandedByRequest[requestIndex] ?? true) ? (
                                      <ChevronUp size={20} className="shrink-0 text-neutral-40" />
                                    ) : (
                                      <ChevronDown size={20} className="shrink-0 text-neutral-40" />
                                    )}
                                  </button>
                                  {(uploadsExpandedByRequest[requestIndex] ?? true) && (
                                    <ul className="flex flex-col gap-2 p-3 pt-2 md:p-4 md:pt-2">
                                      {(uploadedFilesByRequestIndex[requestIndex] ?? []).map((entry, fileIndex) => (
                                        <li
                                          key={`${entry.file.name}-${fileIndex}`}
                                          className="flex min-h-[73px] items-center gap-1.5 self-stretch rounded-lg bg-[#FBFBFB] px-3 py-3 transition-colors duration-150 hover:bg-neutral-95 md:gap-2 md:px-4 md:py-4"
                                        >
                                          <div className="flex min-w-0 shrink-0 items-center gap-2 md:min-w-[140px]">
                                            {getFileIcon(entry.file)}
                                            <span className="truncate font-inter text-xs font-normal leading-[20px] tracking-[0.25px] text-neutral-20">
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
                                            aria-label={
                                              entry.progress >= 100
                                                ? `Remove ${entry.file.name}`
                                                : `Cancel upload ${entry.file.name}`
                                            }
                                          >
                                            {entry.progress >= 100 ? (
                                              <Trash2 size={18} />
                                            ) : (
                                              <X size={18} />
                                            )}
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
                      ))}

                      {/* Terms and Conditions (Figma 5422-12590 / mobile 5431-12771) */}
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
                        <img
                          src="/images/CheckSquare.svg"
                          alt=""
                          className="h-5 w-5 min-h-5 min-w-5 object-contain object-center"
                          width={20}
                          height={20}
                          aria-hidden
                        />
                      ) : (
                        <span
                          className="box-border h-[18px] w-[18px] min-h-[18px] min-w-[18px] rounded border border-neutral-80 bg-primary-100"
                          aria-hidden
                        />
                      )}
                    </span>
                    <span className="font-inter text-xs font-normal leading-[20px] tracking-[0.25px] text-neutral-20">
                      I agree to the{" "}
                      <Link
                        to="#"
                        className="text-primary-40 underline hover:text-primary-50"
                      >
                        Terms and Conditions
                      </Link>{" "}
                      for bulk labor recruitment services
                    </span>
                  </label>
                  {touched.agree_terms && errors.agree_terms && (
                    <div className="pt-1 font-inter text-xs font-normal leading-[20px] tracking-[0.25px] text-accent-60">
                      {errors.agree_terms}
                    </div>
                  )}
                  <p className="font-inter text-xs font-normal leading-[20px] tracking-[0.25px] text-neutral-20">
                    Please read and accept our terms and conditions to proceed
                    with your request.
                  </p>
                </div>

                {/* Action buttons (Figma 5278-22261 / mobile 5431-12776) – stacked on mobile, row on desktop */}
                <div className="flex w-full flex-shrink-0 flex-col gap-3 py-4 md:flex-row md:justify-between md:items-start">
                  <Button
                    type="button"
                    onClick={() => arrayHelpers.push({ ...initialRequestValues })}
                    className="flex w-full items-center justify-center gap-2 rounded-[100px] border border-primary-40 bg-white py-3 text-Medium-Body-Large font-medium text-primary-40 md:w-auto md:gap-[0.62rem] md:py-3"
                  >
                    <Plus size={20} className="shrink-0" />
                    Add Another Request
                  </Button>
                  <Button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-[100px] bg-primary-40 py-3 text-Medium-Body-Large font-medium text-white hover:bg-primary-50 md:w-auto"
                  >
                    Preview Request
                    <ArrowRight size={20} className="shrink-0" />
                  </Button>
                </div>
                    </>
                  )}
                </FieldArray>
              </Form>
            )}
          </Formik>
        </div>
        </div>
      </div>
    </div>
  );
};

export default BulkLaborRequestsCreate;
