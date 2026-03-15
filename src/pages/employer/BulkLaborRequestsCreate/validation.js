import * as Yup from "yup";

export const requestSchema = Yup.object().shape({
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

export const validationSchema = Yup.object().shape({
  requests: Yup.array().of(requestSchema).min(1, "At least one request is required"),
  agree_terms: Yup.boolean().oneOf(
    [true],
    "You must accept the terms and conditions"
  ),
  response: Yup.string(),
});
