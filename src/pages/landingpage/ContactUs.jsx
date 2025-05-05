import Layout from "./Layout";
import SemiCircle from "../../assets/SemiCircle.svg";
import smallSemiCircle from "../../assets/smallSemiCircle.svg";
import footerImage from "../../assets/footerImage.svg";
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
          "Form submitted successfully! We will be in touWe've received your message and appreciate you contacting us. Our team strives to respond within 24 hours",
        );
        resetForm(); // Reset the form after submission
        setSubmitting(false);
      }, 1000);
    } catch (error) {
      console.error("Failed to  submit form :", error);
    }
  };

  return (
    <div className="item-center z-10 flex h-auto w-full flex-col justify-start gap-[3rem] px-[1rem] py-[0.5rem] lg:w-[42.125rem]">
      <Title className="h-auto w-full" title1="Contact" title2="Us">
        <span className="text-neutral-30">
          Have questions, feedback, or need assistance? Our team is here to
          help! Reach out to us anytime, and we’ll ensure your experience on our
          platform is seamless and rewarding.
        </span>
      </Title>

      <Formik
        initialValues={{ name: "", email: "", message: "" }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="flex h-auto flex-col gap-[3rem] rounded-[2rem] border border-primary-40 bg-white p-[1.5rem] lg:w-[37.75rem] lg:gap-[3rem] lg:p-[3rem]">
            {/* Name Field */}
            <div className="h-auto w-full">
              <div className="flex h-auto w-full flex-col items-start justify-start gap-[0.5rem]">
                <label
                  className="text-[0.875rem] font-normal leading-[150%] text-neutral-60"
                  htmlFor="name"
                >
                  Name
                </label>
                <Field
                  type="text"
                  className="flex h-[2.875rem] w-full items-center justify-end gap-[0.5rem] self-stretch rounded-[0.25rem] border border-neutral-80 bg-white px-[1rem] py-[0.8125rem]"
                  name="name"
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-[0.875rem] text-error-60"
                />
              </div>

              {/* Email Field */}
              <div className="flex h-auto w-full flex-col items-start justify-start gap-[0.5rem]">
                <label
                  className="text-[0.875rem] font-normal leading-[150%] text-neutral-60"
                  htmlFor="email"
                >
                  Email
                </label>
                <Field
                  type="email"
                  name="email"
                  className="flex h-[2.875rem] w-full items-center justify-end gap-[0.5rem] self-stretch rounded-[0.25rem] border border-neutral-80 bg-white px-[1rem] py-[0.8125rem]"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-[0.875rem] text-error-60"
                />
              </div>

              {/* Message Field */}
              <div className="flex h-auto w-full flex-col items-start justify-start gap-[0.5rem]">
                <label
                  className="text-[0.875rem] font-normal leading-[150%] text-neutral-60"
                  htmlFor="message"
                >
                  Message
                </label>
                <Field
                  className="flex h-[8.6875rem] w-full items-center justify-between self-stretch rounded-[0.25rem] border border-neutral-80 bg-white px-[1rem] py-[0.8125rem]"
                  as="textarea"
                  name="message"
                  rows="5"
                />
                <ErrorMessage
                  name="message"
                  component="div"
                  className="text-[0.875rem] text-error-60"
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="px-[1.5rem] py-[0.75rem]"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

const RightContactUS = () => (
  <div className="-z-10 hidden h-auto w-1/2 lg:block">
    <img src={footerImage} className="h-[51rem] w-[36.5625rem]" alt="image" />
  </div>
);

const ContactUs = () => {
  return (
    <Layout
      id="contact"
      className="relative mt-[3rem] w-full bg-[#F3F3F3] pb-[3rem] pt-[0.1rem] lg:-z-0 lg:my-[0rem] lg:py-[10.56rem] lg:pt-[8.37rem]"
    >
      <div className="absolute right-0 top-0 z-0 hidden h-full flex-row items-stretch justify-end lg:left-0 lg:-z-10 lg:flex lg:w-full">
        <img
          className="lg:h-[76.625rem] lg:w-[29.3125rem]"
          src={SemiCircle}
          alt="semiCirle"
        />
      </div>
      <div className="absolute right-0 top-0 z-0 flex h-full flex-row items-stretch justify-end lg:hidden">
        <img className="" src={smallSemiCircle} alt="semiCirle" />
      </div>

      <div className="z-10 flex h-auto w-full shrink-0 flex-col items-start justify-start lg:flex-row lg:items-start lg:justify-start lg:gap-[2rem]">
        <LeftContactUs />
        <RightContactUS />
      </div>
    </Layout>
  );
};

export default ContactUs;
