/* eslint-disable react/prop-types */
import { useState } from "react";
import { X, Briefcase, MapPin, Calendar } from "lucide-react";
import { Form, Formik } from "formik";
import { TextArea } from "../../../components/InputField";
import Button from "../../../components/Button";
import Loading from "../../../components/Loading";
import {
  useGetProjectByIdQuery,
  useUpdateProjectMutation,
} from "../../../redux/profileSlice";
import { toast } from "react-toastify";

const UpdateProject = ({ projectId, onClose, onUpdateSuccess }) => {
  const { data: project } = useGetProjectByIdQuery(projectId);
  const [updateProject] = useUpdateProjectMutation();
  const [previewUrls, setPreviewUrls] = useState([]);

  if (!project)
    return (
      <div className="flex items-center justify-center">
        <Loading />
      </div>
    );

  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();
      values.media.forEach((file) => formData.append("media", file));
      formData.append("status", values.status);
      formData.append("description", values.description);
      await updateProject({
        formData,
        project_id: projectId,
      }).unwrap();
      toast.success("Project updated successfully");
      onUpdateSuccess();
      onClose();
    } catch (error) {
      console.error("Failed to update project:", error);
    }
  };

  return (
    <div className="flex flex-col gap-6 rounded-lg bg-white p-4 md:p-6 max-md:min-w-0">
      <div className="flex flex-col items-center gap-[1.5rem] self-stretch">
        <div
          role="button"
          tabIndex={0}
          onClick={onClose}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onClose();
          }}
          className="mb-4 flex w-full cursor-pointer justify-end md:mb-6"
        >
          <span className="text-Medium-Body-Medium text-neutral-40 transition-colors hover:text-error-40">
            Close
          </span>
        </div>
        <div className="flex w-full min-w-0 items-center justify-between self-stretch max-md:min-w-0">
          <h2 className="text-Semi-bold-Headline-Medium capitalize text-black max-md:min-w-0 max-md:w-full max-md:text-pretty max-md:[overflow-wrap:anywhere]">
            {project.job?.title}
          </h2>
        </div>
        <div className="flex w-full flex-col gap-[0.5rem] font-inter text-Regular-Body-Medium text-neutral-40">
          <p className="flex items-center gap-[0.2rem]">
            <Briefcase className="size-[1rem]" />{" "}
            {project.job?.user?.company_name}
          </p>
          <p className="flex items-center gap-[0.2rem] capitalize">
            <MapPin className="size-[1rem]" /> {project.job?.location}
          </p>
          <p className="flex items-center gap-[0.2rem]">
            <Calendar className="size-[1rem]" />{" "}
            {new Date(project.created_at).toLocaleDateString()}
          </p>
          <p className="italic">
            This project was automatically created when you were selected for
            the job. Update your progress regularly to keep your employer
            informed.
          </p>
        </div>
      </div>

      <Formik
        initialValues={{ status: project.status, description: "", media: [] }}
        validate={(values) => {
          const errors = {};
          if (!values.description.trim())
            errors.description = "Description is required";
          if (values.media.length < 1)
            errors.media = "At least 1 file required";
          if (values.media.length > 3)
            errors.media = "Maximum 3 files allowed";
          return errors;
        }}
        onSubmit={handleSubmit}
      >
        {({ setFieldValue, errors, touched, values }) => {
          const handleRemove = (i) => {
            const files = values.media.filter((_, idx) => idx !== i);
            setFieldValue("media", files);
            setPreviewUrls(previewUrls.filter((_, idx) => idx !== i));
          };
          const handleFiles = (e) => {
            const files = Array.from(e.target.files || []);
            if (files.length + values.media.length > 3)
              return alert("Max 3 files");
            setFieldValue("media", [...values.media, ...files]);
            setPreviewUrls([
              ...previewUrls,
              ...files.map((f) => URL.createObjectURL(f)),
            ]);
          };

          return (
            <Form className="w-full min-w-0 space-y-4 rounded-[1rem] border border-neutral-80 p-4 md:p-[1.5rem] max-md:min-w-0">
              <div>
                <label className="text-[0.875rem] font-normal leading-[150%] text-neutral-60">
                  Status *
                </label>
                <select
                  name="status"
                  value={values.status}
                  onChange={(e) => setFieldValue("status", e.target.value)}
                  className="select-arrow mt-1 block w-full rounded border p-2"
                >
                  <option value="ongoing">Ongoing</option>
                  <option value="completed">Completed</option>
                </select>
                {errors.status && touched.status && (
                  <div className="text-sm text-red-600">{errors.status}</div>
                )}
              </div>

              <div>
                <TextArea
                  label="Description *"
                  name="description"
                  error={touched.description && errors.description}
                />
              </div>

              <div>
                <label className="text-[0.875rem] font-normal leading-[150%] text-neutral-60">
                  Project Images (1-3) *
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  onChange={handleFiles}
                  className="mt-1 block h-[10.4375rem] w-full rounded border-2 border-dashed p-4"
                />
                {errors.media && touched.media && (
                  <div className="text-sm text-red-600">{errors.media}</div>
                )}
              </div>

              {previewUrls.length > 0 && (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                  {previewUrls.map((url, i) => (
                    <div key={i} className="group relative">
                      <img
                        src={url}
                        alt={`preview ${i + 1}`}
                        className="h-24 w-full rounded object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemove(i)}
                        className="absolute right-1 top-1 cursor-pointer rounded-[6.25rem] bg-white p-1 text-black opacity-0 group-hover:opacity-100"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex justify-center">
                <Button
                  type="submit"
                  variant="outline"
                  className="group flex items-center justify-center !bg-transparent !text-primary-40 px-4 py-2 text-sm hover:!border-primary-40 hover:!bg-primary-40 hover:!text-white focus-visible:!border-primary-40 focus-visible:!bg-primary-40 focus-visible:!text-white active:!border-primary-40 active:!bg-primary-40 active:!text-white"
                >
                  Update Projects
                </Button>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default UpdateProject;
