import * as Yup from "yup";

export const validationSchema = Yup.object().shape({
  name: Yup.string().required("First name is required"),
  last_name: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string().required("Phone number is required"),
  bio: Yup.string().required("Bio is required"),
  current_role: Yup.string().required("Current role is required"),
  website: Yup.string().url("Invalid URL").nullable(),
  skills: Yup.array().of(Yup.string()).nullable(),
  job_experience: Yup.array().of(
    Yup.object().shape({
      job_title: Yup.string().required("Job title is required"),
      company: Yup.string().required("Company name is required"),
      start_date: Yup.date().required("Start date is required"),
      end_date: Yup.date().nullable(),
      job_description: Yup.string().required("Job description is required"),
      currently_working_here: Yup.boolean(),
    }),
  ),
  education: Yup.array().of(
    Yup.object().shape({
      university: Yup.string().required("University is required"),
      degree: Yup.string().required("Degree is required"),
      field_of_study: Yup.string().required("Field of study is required"),
      start_date: Yup.date().nullable(),
      end_date: Yup.date().nullable(),
      currently_in_school: Yup.boolean(),
    }),
  ),
});
