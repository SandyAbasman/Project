import { nigerianStates } from "../../../utils/constant";

export const defaultExperienceItem = {
  job_title: "",
  employment_type: "",
  company: "",
  location: "",
  start_date: "",
  end_date: "",
  job_description: "",
  skills: [],
  currently_working: false,
};

export const defaultEducationItem = {
  university: "",
  degree: "",
  field_of_study: "",
  grade: "",
  currently_in_school: false,
  start_date: "",
  end_date: "",
};

export const LOCATION_OPTIONS = nigerianStates.map((state) => ({
  value: state,
  label: state,
}));

export const DEGREE_OPTIONS = [
  "Secondary School Certificate",
  "National Diploma (ND)",
  "Higher National Diploma (HND)",
  "Bachelor's Degree (BSc/BA/BEng)",
  "Postgraduate Diploma (PGD)",
  "Master's Degree (MSc/MA/MBA)",
  "Doctorate (PhD)",
  "Professional Certification",
  "Other",
].map((degree) => ({ value: degree, label: degree }));

export const GRADE_OPTIONS = [
  "Distinction",
  "Upper Credit",
  "Lower Credit",
  "Third Class",
  "First Class Honours",
  "Second Class Honours (Upper Division)",
  "Second Class Honours (Lower Division)",
  "Pass",
  "Merit",
  "Excellent",
  "Very Good",
  "Good",
  "Fair",
  "Other",
].map((grade) => ({ value: grade, label: grade }));
