export const ACCEPTED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/jpeg",
  "image/jpg",
  "image/png",
];

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export const initialRequestValues = {
  job_title: "",
  job_role: "",
  preferred_start_date: "",
  duration: "",
  number_of_workers: "",
  location: "",
  notes: "",
};

export const initialValues = {
  requests: [initialRequestValues],
  agree_terms: false,
};
