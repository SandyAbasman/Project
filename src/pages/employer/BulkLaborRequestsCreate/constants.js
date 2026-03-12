import { nigerianStates } from "../../../utils/constant";

export const ACCEPTED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/jpeg",
  "image/jpg",
  "image/png",
];

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

/** Location options for bulk labour form: 36 states of Nigeria (value = slug, label = display name) */
export const LOCATION_OPTIONS = nigerianStates.map((state) => ({
  value: state.toLowerCase().replace(/\s+/g, "_"),
  label: state,
}));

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
