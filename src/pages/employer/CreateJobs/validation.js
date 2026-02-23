import * as Yup from "yup";

export const validationSchema = Yup.object().shape({
  title: Yup.string().required("Job title is required"),
  location: Yup.string().required("Location is required"),
  type: Yup.string().required("Job type is required"),
  salary: Yup.number().required("Salary is required"),
  description: Yup.string().required("Description is required"),
  responsibilities: Yup.string(),
  requirements: Yup.string(),
  qualifications: Yup.string(),
  skills: Yup.array().of(Yup.string()),
  compensation: Yup.string(),
  start_date: Yup.string().required("Start Date is required"),
});
