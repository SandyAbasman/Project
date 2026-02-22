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
  MapPin,
  Clock,
  Check,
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

const formatRoleLabel = (value) => {
  if (!value) return "";
  return value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
};

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
};

const formatDuration = (value) => {
  if (value == null || value === "") return "—";
  const n = Number(value);
  if (!Number.isNaN(n) && n >= 0) return `${n} Day${n !== 1 ? "s" : ""}`;
  const d = new Date(value);
  if (!Number.isNaN(d.getTime())) return formatDate(value);
  return "—";
};

const formatLocation = (value) => {
  if (value == null || value === "") return "";
  return value
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};

const BulkLaborRequestsCreate = () => {
  const fileInputRef = useRef(null);
  const [step, setStep] = useState("form"); // 'form' | 'review'
  const [currentUploadRequestIndex, setCurrentUploadRequestIndex] = useState(0);
  const [uploadedFilesByRequestIndex, setUploadedFilesByRequestIndex] = useState({ 0: [] });
  const [isDragging, setIsDragging] = useState(false);
  const [dragRequestIndex, setDragRequestIndex] = useState(null);
  const [uploadsExpandedByRequest, setUploadsExpandedByRequest] = useState({ 0: true });
  const [reviewUploadsExpanded, setReviewUploadsExpanded] = useState(true);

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

  const handleSubmit = (values) => {
    console.log("Bulk request form:", values, "files by request:", uploadedFilesByRequestIndex);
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
    <div className="flex min-h-screen w-full flex-col items-start gap-4 bg-inherit px-3 py-4 sm:gap-[1.69rem] sm:px-4 md:px-[1rem] md:py-6 2xl:px-[1.5rem]">
      <Upperlayout />
      <div className="flex w-full flex-1 flex-col gap-4 min-h-0 sm:gap-[1.69rem]">
        {/* Screen 1 (Form) & Screen 2 (Review): step-aware page header — mobile: stacked, desktop: row */}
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
            <div className="flex w-full flex-col gap-2 sm:flex-row sm:flex-nowrap md:w-auto md:flex-shrink-0 md:gap-3">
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

        <div className="flex w-full flex-1 flex-col justify-center overflow-hidden rounded-[16px] bg-white min-h-0 p-8 gap-6">
          <div className="flex w-full flex-1 flex-col items-stretch justify-center gap-6 overflow-y-auto min-h-0">
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ errors, touched, values, validateForm, submitForm }) => (
                <Form className="flex w-full flex-col gap-6">
                  {step === "review" ? (
                    <>
                      <div className="flex w-full flex-col gap-6">
                        <div className="flex flex-col gap-1">
                          <h1 className="text-Semi-bold-Headline-Large text-primary-10 md:text-Semi-bold-Headline-Medium">
                            Review Your Bulk Labor Request
                          </h1>
                          <p className="text-Regular-Body-Large text-neutral-40">
                            Please review your bulk request carefully. You can submit multiple labor roles within one request.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                          <div className="flex min-h-[176px] w-full max-w-[485px] flex-col items-center justify-center gap-2 rounded-lg bg-secondary-40 p-6">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary-60 sm:h-14 sm:w-14">
                              <img src="/images/UsersThree.svg" alt="" className="h-6 w-6 text-white sm:h-7 sm:w-7" aria-hidden />
                            </div>
                            <span className="text-xl font-semibold leading-8 text-white sm:text-2xl md:text-[28px]">
                              {values.requests?.reduce((sum, r) => sum + (Number(r.number_of_workers) || 0), 0) || 0}
                            </span>
                            <span className="text-Regular-Body-Small text-white">Total Workers</span>
                          </div>
                          <div className="flex min-h-[176px] w-full max-w-[485px] flex-col items-center justify-center gap-2 rounded-lg bg-secondary-40 p-6">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary-60 sm:h-14 sm:w-14">
                              <img src="/images/suitcase.svg" alt="" className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden />
                            </div>
                            <span className="text-xl font-semibold leading-8 text-white sm:text-2xl md:text-[28px]">
                              {values.requests?.length ?? 0}
                            </span>
                            <span className="text-Regular-Body-Small text-white">Labor Type</span>
                          </div>
                        </div>

                  
                         
                         
                          <div className="flex w-full  flex-col bg-secondary-90 p-[24px] rounded-[16px] gap-8">


                            <h2 className="text-Semi-bold-Headline-Small text-primary-10">Labor Roles Requested:</h2>
                            <div className="flex flex-col bg-white p-[24px] rounded-[16px] gap-4">
                              {values.requests?.map((request, idx) => (
                                <div key={idx} className="flex flex-col gap-8">
                                  <div className="flex items-center gap-[10px] self-stretch border-b border-neutral-90 pb-4">
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-40 text-Medium-Body-Small font-medium text-white">
                                      {idx + 1}
                                    </span>
                                    <span className="text-Semi-bold-Headline-Small text-primary-10">
                                      {formatRoleLabel(request.job_title) || formatRoleLabel(request.job_role) || "Role"}
                                    </span>
                                  </div>
                                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
                                    <div className="flex items-center gap-2">
                                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-90">
                                        <img src="/images/suitcase.svg" alt="" className="h-4 w-4 opacity-70" style={{ filter: "brightness(0)" }} aria-hidden />
                                      </span>
                                      <div className="flex flex-col gap-0.5">
                                        <span className="text-Regular-Body-Large text-neutral-40">Job Role</span>
                                        <span className="text-Medium-Body-Small text-primary-10">{formatRoleLabel(request.job_role)}</span>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-90">
                                        <img src="/images/UsersThree.svg" alt="" className="h-4 w-4 opacity-70" style={{ filter: "brightness(0)" }} aria-hidden />
                                      </span>
                                      <div className="flex flex-col gap-0.5">
                                        <span className="text-Regular-Body-Large text-neutral-40">Number of Workers</span>
                                        <span className="text-Medium-Body-Small text-primary-10">{request.number_of_workers}</span>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-90">
                                        <Calendar className="h-4 w-4 text-neutral-60" />
                                      </span>
                                      <div className="flex flex-col gap-0.5">
                                        <span className="text-Regular-Body-Large text-neutral-40">Start Date</span>
                                        <span className="text-Medium-Body-Small text-primary-10">{formatDate(request.preferred_start_date)}</span>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-90">
                                        <Clock className="h-4 w-4 text-neutral-60" />
                                      </span>
                                      <div className="flex flex-col gap-0.5">
                                        <span className="text-Regular-Body-Large text-neutral-40">Duration</span>
                                        <span className="text-Medium-Body-Small text-primary-10">{formatDuration(request.duration)}</span>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2 sm:col-span-2 md:col-span-1">
                                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-90">
                                        <MapPin className="h-4 w-4 text-neutral-60" />
                                      </span>
                                      <div className="flex flex-col gap-0.5">
                                        <span className="text-Regular-Body-Large text-neutral-40">Location</span>
                                        <span className="text-Medium-Body-Small text-primary-10">{formatLocation(request.location)}</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}

                          <div className="flex min-w-0 flex-1 flex-shrink-0 flex-col items-start gap-[10px] rounded-lg bg-secondary-40  my-8 p-6">
                            <h2 className="text-Semi-bold-Title-Medium text-white">Special Requirements</h2>
                            <p className="text-Regular-Body-Medium text-neutral-100/80 space-pre-wrap">
                              {values.requests
                                ?.map((r) => (r.notes ?? "").trim())
                                .filter(Boolean)
                                .join("\n\n") || "None"}
                            </p>
                          </div>

                          <div className="flex flex-col  rounded-lg border border-neutral-80 bg-primary-100 overflow-hidden">
                            <button
                              type="button"
                              onClick={() => setReviewUploadsExpanded((e) => !e)}
                              className="flex w-full items-center justify-between gap-2 border-b border-neutral-80 bg-primary-100 px-3 py-2.5 text-left transition-colors hover:bg-neutral-98 md:px-4 md:py-3"
                              aria-expanded={reviewUploadsExpanded}
                            >
                              <div className="flex items-center gap-4">
                                <span className="text-Medium-Body-Large text-primary-10">Uploaded Files</span>
                                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary-40 px-1.5 text-Medium-Body-Small font-medium text-white">
                                  {Object.values(uploadedFilesByRequestIndex).reduce((acc, list) => acc + (list?.length ?? 0), 0)}
                                </span>
                              </div>
                              {reviewUploadsExpanded ? (
                                <ChevronUp size={20} className="shrink-0 text-neutral-40" />
                              ) : (
                                <ChevronDown size={20} className="shrink-0 text-neutral-40" />
                              )}
                            </button>
                            {reviewUploadsExpanded && (
                              <ul className="flex flex-col gap-2 p-3 pt-2 md:p-4 md:pt-2">
                                {Object.entries(uploadedFilesByRequestIndex).flatMap(([reqIdx, list]) =>
                                  (list ?? []).map((entry, fileIndex) => (
                                    <li
                                      key={`${reqIdx}-${entry.file.name}-${fileIndex}`}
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
                                        onClick={() => removeFile(Number(reqIdx), fileIndex)}
                                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded text-neutral-60 hover:bg-neutral-90 hover:text-neutral-10"
                                        aria-label={`Remove ${entry.file.name}`}
                                      >
                                        <Trash2 size={18} />
                                      </button>
                                    </li>
                                  ))
                                )}
                              </ul>
                            )}
                          </div>
                            </div>


                            
                            
                        
                         

                       
                              <div className="flex w-full flex-shrink-0 flex-col gap-3 pt-4 md:flex-row md:justify-between md:items-center">
                          <Button
                            type="button"
                            onClick={() => setStep("form")}
                            className="flex w-full items-center justify-center gap-2 rounded-[100px] border border-primary-40 bg-white py-3 text-Medium-Body-Small font-medium text-primary-40 sm:text-Medium-Body-Large md:w-auto"
                          >
                            <X size={20} className="shrink-0" />
                            Back
                          </Button>
                          <Button
                            type="submit"
                            className="flex w-full items-center justify-center gap-2 rounded-[100px] bg-primary-40 py-3 text-Medium-Body-Small font-medium text-white hover:bg-primary-50 sm:text-Medium-Body-Large md:w-auto"
                          >
                            <Check size={20} className="shrink-0" />
                            Submit Request
                          </Button>
                        </div>
                          
                        </div>

                       
                      </div>
                    </>
                  ) : (
                    <>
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
                                type="text"
                                placeholder="Where is the job site?"
                              />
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
                                  onDragOver={(e) => handleDragOver(e, requestIndex)}
                                  onDragLeave={handleDragLeave}
                                  onDrop={(e) => handleDrop(e, requestIndex)}
                                  className={`flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-neutral-80 bg-primary-100 px-4 py-6 md:py-10 ${
                                    isDragging && dragRequestIndex === requestIndex ? "border-primary-40 bg-primary-98" : ""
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
                                    onClick={() => {
                                      setCurrentUploadRequestIndex(requestIndex);
                                      fileInputRef.current?.click();
                                    }}
                                    className="flex items-center gap-[0.62rem] border border-primary-40 bg-white text-primary-40"
                                  >
                                    Browse Files
                                  </Button>
                                </div>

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
                                        <span className="text-Medium-Body-Large text-primary-10">Uploaded Files</span>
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
                              if (err && Object.keys(err).length > 0) return;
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
                  )}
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
