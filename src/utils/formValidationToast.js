import { setNestedObjectValues } from "formik";

export const EDIT_PROFILE_FIELD_LABELS = {
  name: "First name",
  last_name: "Last name",
  email: "Email",
  phone: "Phone number",
  current_role: "Current role",
  can_start_immediately: "Available to start immediately",
  years_of_experience: "Years of experience",
  photo: "Profile photo",
  skill_items: "Skills",
  certification_items: "Certifications",
};

export const EDIT_EMPLOYER_PROFILE_FIELD_LABELS = {
  companyName: "Company name",
  name: "First name",
  last_name: "Last name",
  email: "Email",
  phoneNumber: "Phone number",
  description: "Company description",
  website: "Website",
  size: "Company size",
  location: "Location",
  industry: "Industry",
  linkedin: "LinkedIn",
  facebook: "Facebook",
  twitter: "Twitter",
};

export const EDIT_RESUME_FIELD_LABELS = {
  name: "First name",
  last_name: "Last name",
  email: "Email",
  phone: "Phone number",
  bio: "Biography",
  current_role: "Current role",
  job_title: "Job title",
  company: "Company name",
  start_date: "Start date",
  end_date: "End date",
  job_description: "Job description",
  university: "University",
  degree: "Degree",
  field_of_study: "Field of study",
};

const SECTION_LABELS = {
  job_experience: "Job experience",
  education: "Education",
};

function humanizeFieldKey(key) {
  return String(key)
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatPathLabel(path, labelMap) {
  if (!path.length) return null;

  const lastKey = path[path.length - 1];
  if (typeof lastKey === "string" && path.length === 1) {
    return labelMap[lastKey] || humanizeFieldKey(lastKey);
  }

  const section = path[0];
  const entryIndex =
    typeof path[1] === "number" ? path[1] : parseInt(String(path[1]), 10);
  if (
    (section === "job_experience" || section === "education") &&
    path.length >= 3 &&
    !Number.isNaN(entryIndex) &&
    typeof path[2] === "string"
  ) {
    const sectionLabel = SECTION_LABELS[section] || humanizeFieldKey(section);
    const fieldLabel = labelMap[path[2]] || humanizeFieldKey(path[2]);
    return `${sectionLabel} ${entryIndex + 1}: ${fieldLabel}`;
  }

  if (typeof lastKey === "string") {
    return labelMap[lastKey] || humanizeFieldKey(lastKey);
  }

  return null;
}

/** Collect unique human-readable labels for fields that failed validation. */
export function collectMissingFieldLabels(errors, labelMap = {}) {
  const labels = [];

  const walk = (node, path = []) => {
    if (!node) return;

    if (typeof node === "string") {
      const label = formatPathLabel(path, labelMap);
      labels.push(label || node);
      return;
    }

    if (Array.isArray(node)) {
      node.forEach((item, index) => {
        if (item) walk(item, [...path, index]);
      });
      return;
    }

    if (typeof node === "object") {
      for (const [key, value] of Object.entries(node)) {
        walk(value, [...path, key]);
      }
    }
  };

  walk(errors);
  return [...new Set(labels)];
}

/** Message for react-toastify when Formik validation fails on save. */
export function formatValidationToastMessage(errors, labelMap = {}) {
  const fields = collectMissingFieldLabels(errors, labelMap);
  if (!fields.length) return "Please fill all required fields.";
  if (fields.length === 1) return `Missing field: ${fields[0]}`;
  return `Missing fields: ${fields.join(", ")}`;
}

/** Mark invalid fields (including nested arrays) as touched so inline errors show. */
export function touchAllErrorFields(errors, setTouched) {
  if (errors && Object.keys(errors).length > 0) {
    setTouched(setNestedObjectValues(errors, true));
  }
}
