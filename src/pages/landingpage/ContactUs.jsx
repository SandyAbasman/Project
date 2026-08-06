import Layout from "./Layout";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Button from "../../components/Button";
import Title from "./Title";
import { useContactUsMutation } from "../../redux/authSlice";
import { toast } from "react-toastify";

const validationSchema = Yup.object({
  name: Yup.string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  message: Yup.string()
    .required("Message is required")
    .min(10, "Message must be at least 10 characters"),
});

const LeftContactUs = () => {
  const [contactUs] = useContactUsMutation();

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      console.log("Form submitted:", values);
      await contactUs(values).unwrap();
      setTimeout(() => {
        toast.success(
          " We will be in touWe've received your message and appreciate you contacting us. Our team strives to respond within 24 hours",
        );
        resetForm(); // Reset the form after submission
        setSubmitting(false);
      }, 1000);
    } catch (error) {
      console.error("Failed to  submit form :", error);
    }
  };

  return (
    <Formik
      initialValues={{ name: "", email: "", message: "" }}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className="flex h-[30rem] flex-col gap-6 overflow-hidden rounded-[2rem] border border-primary-40 bg-white p-5 md:gap-7 md:p-7">
          <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pr-1 [scrollbar-gutter:stable]">
            {/* Name Field */}
            <div className="h-auto w-full space-y-4">
              <div className="flex h-auto w-full flex-col items-start justify-start gap-[0.375rem]">
                <label
                  className="text-[0.875rem] font-normal leading-[150%] text-neutral-60"
                  htmlFor="name"
                >
                  Name
                </label>
                <Field
                  type="text"
                  className="flex h-10 w-full items-center justify-end gap-[0.5rem] self-stretch rounded-[0.25rem] border border-neutral-80 bg-white px-3 py-2"
                  name="name"
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-[0.875rem] text-error-60"
                />
              </div>

              {/* Email Field */}
              <div className="flex h-auto w-full flex-col items-start justify-start gap-[0.375rem]">
                <label
                  className="text-[0.875rem] font-normal leading-[150%] text-neutral-60"
                  htmlFor="email"
                >
                  Email
                </label>
                <Field
                  type="email"
                  name="email"
                  className="flex h-10 w-full items-center justify-end gap-[0.5rem] self-stretch rounded-[0.25rem] border border-neutral-80 bg-white px-3 py-2"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-[0.875rem] text-error-60"
                />
              </div>

              {/* Message Field */}
              <div className="flex h-auto w-full flex-col items-start justify-start gap-[0.375rem]">
                <label
                  className="text-[0.875rem] font-normal leading-[150%] text-neutral-60"
                  htmlFor="message"
                >
                  Message
                </label>
                <Field
                  className="flex min-h-[5.5rem] w-full resize-y items-start justify-start self-stretch rounded-[0.25rem] border border-neutral-80 bg-white px-3 py-2"
                  as="textarea"
                  name="message"
                  rows="3"
                />
                <ErrorMessage
                  name="message"
                  component="div"
                  className="text-[0.875rem] text-error-60"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="shrink-0 px-5 py-2 md:py-[0.625rem]"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </Button>
        </Form>
      )}
    </Formik>
  );
};

const RightContactUS = () => (
  <div className="relative hidden h-64 min-h-[16rem] w-full overflow-hidden rounded-2xl sm:h-80 md:flex md:h-[30rem] md:rounded-[2rem] md:w-1/2 md:basis-1/2 md:flex-shrink-0">
    <img
      src="/images/IMG_1800.jpg"
      className="h-full w-full object-cover object-center"
      alt="Construction professional at work"
      loading="lazy"
      decoding="async"
    />
  </div>
);

const ContactUs = () => {
  return (
    <Layout
      id="contact"
      shellClassName="mt-[3rem] bg-[#F3F3F3] md:mt-0"
      className="w-full pb-[3rem] pt-[0.1rem] md:pt-16 md:pb-[10rem]"
    >
      <div className="flex w-full flex-col items-center gap-8 md:gap-10">
        <Title
          className="mx-auto w-full max-w-[42rem] items-center text-center"
          title1="Contact"
          title2="Us"
        >
          <span className="text-neutral-30">
            Have questions, feedback, or need assistance? Our team is here to
            help! Reach out to us anytime, and we’ll ensure your experience on
            our platform is seamless and rewarding.
          </span>
        </Title>

        <div className="flex w-full flex-col gap-[2rem] md:flex-row md:items-start md:gap-[2rem]">
          <div className="flex w-full flex-1 flex-col md:w-1/2 md:basis-1/2 md:flex-shrink-0">
            <LeftContactUs />
          </div>
          <RightContactUS />
        </div>
      </div>
    </Layout>
  );
};

export default ContactUs;
