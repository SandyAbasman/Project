/* eslint-disable react/prop-types */
import {
  CircleAlert,
  Clock,
  Dot,
  MessageSquare,
  SendHorizonal,
} from "lucide-react";
import Button from "../../components/Button";
import Upperlayout from "../../components/Upperlayout";
import { useState } from "react";
import * as Yup from "yup";
import { TextArea, TextInput } from "../../components/InputField";
import { Form, Formik } from "formik";
import { useCreateSupportMutation } from "../../redux/profileSlice";

const Support = () => {
  const [isOverlay, setIsOverlay] = useState(false);

  return (
    <div className="flex h-auto min-h-screen w-full flex-col items-start gap-[1.5rem] bg-[#FAFAFA] md:px-0">
      <Upperlayout />

      <div className="flex w-full flex-col items-start justify-start gap-[1.4rem]">
        <div className="flex w-full flex-row items-center justify-between gap-4">
          <h2 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">
            Contact Support
          </h2>
          <Button
            onClick={() => setIsOverlay(true)}
            className="w-auto text-Medium-Body-Small"
          >
            New Support Ticket
          </Button>
        </div>

        <div className="flex w-full flex-col items-start justify-start gap-[1rem]">
          <SupportCard />
          <SupportCard />
          <SupportCard />
        </div>
      </div>

      {isOverlay && <CreateNewSupport setIsOverlay={setIsOverlay} />}
    </div>
  );
};

const SupportCard = () => {
  return (
    <div className="flex w-full flex-col items-center justify-center self-stretch rounded-[0.5rem] bg-white p-4 shadow-md md:p-[1.5rem]">
      <div className="flex w-full flex-row items-start justify-between gap-4">
        <div className="flex w-[60%] flex-col items-start justify-center gap-2 md:w-1/2 md:gap-[1rem]">
          <h3 className="text-Semi-bold-Title-Small text-primary-10 md:text-Semi-bold-Title-Medium">
            Payment not received
          </h3>

          <div className="flex w-full flex-row items-center justify-start gap-[0.1px] md:items-center md:gap-0">
            <div className="hidden flex-row items-center md:flex">
              <p className="flex items-center gap-1 text-sm text-neutral-30 md:text-Regular-Body-Medium">
                <MessageSquare size={16} />
                <span>1 descriptions</span>
              </p>
              <Dot className="text-[#B3B3B3]" />
            </div>
            <div className="flex flex-row items-center">
              <p className="flex items-center gap-1 text-Regular-Body-Small text-neutral-60 md:text-Regular-Body-Medium">
                <CircleAlert size={16} />
                <span>Billing</span>
              </p>
              <Dot className="text-[#B3B3B3]" />
            </div>
            <div className="flex flex-row items-center">
              <p className="flex items-center gap-1 text-nowrap text-Regular-Body-Small text-neutral-60 md:text-Regular-Body-Medium">
                <Clock size={16} />
                <span>About 2 hours ago</span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex w-[40%] justify-end md:w-fit">
          <div className="flex w-fit items-center justify-center rounded-[6.25rem] bg-[#FFEE97] px-3 py-1 md:p-[0.625rem]">
            <p className="text-xs text-secondary-10 md:text-Medium-Body-Small">
              In-progress
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const CreateNewSupport = ({ setIsOverlay }) => {
  const [createSupport] = useCreateSupportMutation();

  const validationSchema = Yup.object().shape({
    subject: Yup.string().required("Subject is required"),
    category: Yup.string().required("Category is required"),
    description: Yup.string().required("Description is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    try {
      const response = await createSupport({
        subject: values.subject,
        description: values.description,
        category: values.category,
      }).unwrap();

      console.log("Support ticket created:", response);
      setIsOverlay(false);
      resetForm();
    } catch (error) {
      console.error("Submission error:", error);
      // Add error handling/notification here
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/40 p-4 md:p-[1rem]">
      <div className="flex w-full max-w-3xl flex-col items-start gap-4 rounded-xl bg-white p-4 md:gap-[2rem] md:rounded-[1.5rem] md:p-[1.5rem]">
        <div className="flex w-full items-center gap-2 md:gap-[0.8125rem]">
          <MessageSquare className="h-6 w-6 md:h-[2rem] md:w-[2rem]" />
          <p className="text-lg text-primary-10 md:text-Medium-Title-Large">
            Create New Support
          </p>
        </div>

        <Formik
          initialValues={{
            subject: "",
            category: "",
            description: "",
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched }) => (
            <Form className="flex w-full flex-col gap-3 md:gap-[1rem]">
              <TextInput
                label="Subject"
                name="subject"
                error={touched.subject && errors.subject}
              />

              <TextInput
                label="Category"
                name="category"
                as="select"
                error={touched.category && errors.category}
              >
                <option value="">Select a category</option>
                <option value="technical">Technical</option>
                <option value="billing">Billing</option>
                <option value="account">Account</option>
                <option value="job_related">Job Related</option>
                <option value="other">Other</option>
              </TextInput>

              <TextArea
                label="Description"
                name="description"
                error={touched.description && errors.description}
              />

              <div className="flex flex-col-reverse items-center justify-end gap-3 md:flex-row md:gap-[1.5rem]">
                <Button
                  type="button"
                  onClick={() => setIsOverlay(false)}
                  className="w-full border border-primary-40 bg-white px-4 py-2 text-primary-40 md:w-auto md:px-[4rem] md:py-[0.75rem]"
                >
                  Cancel
                </Button>
                <Button type="submit" className="w-full md:w-auto">
                  Submit Ticket
                  <SendHorizonal className="h-5 w-5 md:h-[1.25rem] md:w-[1.25rem]" />
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Support;
