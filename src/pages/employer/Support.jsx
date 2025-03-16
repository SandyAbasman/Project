/* eslint-disable react/prop-types */
import {
  // CircleAlert,
  // Clock,
  // Dot,
  MessageSquare,
  SendHorizonal,
} from "lucide-react";
import Button from "../../components/Button";
import Upperlayout from "../../components/Upperlayout";
import { useState } from "react";
import * as Yup from "yup";
import { TextArea, TextInput } from "../../components/InputField";
import { Form, Formik } from "formik";

const Support = () => {
  const [isOverlay, setIsOverlay] = useState(false);

  return (
    <div className="flex h-screen w-full flex-col items-start gap-[1.5rem] bg-[#FAFAFA]">
      <Upperlayout />

      <div className="flex h-auto w-full flex-col items-start justify-start gap-[1.4rem]">
        <div className="flex h-auto w-full items-center justify-between">
          <h2 className="text-Semi-bold-Title-Large text-primary-10">
            Contact Support
          </h2>
          <Button onClick={() => setIsOverlay(true)}>New Support Ticket</Button>
        </div>

        <div className="flex h-auto w-full flex-col items-start justify-start gap-[1rem]">
          {/* <SupportCard />
          <SupportCard />
          <SupportCard /> */}
        </div>
      </div>

      {isOverlay && <CreateNewSupport setIsOverlay={setIsOverlay} />}
    </div>
  );
};

// const SupportCard = () => {
//   return (
//     <div className="flex h-auto w-full flex-col items-center justify-center self-stretch rounded-[0.5rem] bg-white p-[1.5rem] shadow-md">
//       <div className="flex items-start justify-between self-stretch">
//         <div className="flex w-1/2 flex-col items-start justify-center gap-[1rem]">
//           <h3 className="text-Semi-bold-Title-Medium text-primary-10">
//             Payment not received
//           </h3>

//           <div className="flex h-auto w-full flex-row items-center justify-start">
//             <div className="flex h-auto flex-row items-center">
//               <p className="flex items-center gap-[0.12rem] text-Regular-Body-Medium text-neutral-30">
//                 <span>
//                   <MessageSquare />
//                 </span>
//                 <span>1</span> message
//               </p>
//               <Dot className="text-[#B3B3B3]" />
//             </div>
//             <div className="flex h-auto flex-row items-center">
//               <p className="flex items-center gap-[0.12rem] text-Regular-Body-Medium text-neutral-30">
//                 <span>
//                   <CircleAlert />
//                 </span>
//                 Billing
//               </p>
//               <Dot className="text-[#B3B3B3]" />
//             </div>
//             <div className="flex h-auto flex-row items-center">
//               <p className="flex items-center gap-[0.12rem] text-nowrap text-Regular-Body-Medium text-neutral-30">
//                 <span>
//                   <Clock />
//                 </span>
//                 About 2 hours ago
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="h-fit w-fit items-start justify-end">
//           <div className="flex h-fit w-fit shrink-0 items-center justify-center rounded-[6.25rem] bg-[#FFEE97] p-[0.625rem] text-center">
//             <p className="text-Medium-Body-Small text-secondary-10">
//               In-progress
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

const CreateNewSupport = ({ setIsOverlay }) => {
  const validationSchema = Yup.object().shape({
    subject: Yup.string().required("Job title is required"),
    category: Yup.string().required("Location is required"),
    message: Yup.string().required("Job type is required"),
  });

  const handleSubmit = async (values) => {
    try {
      // const formattedData = {
      //   ...values,
      //   //to make sure the data has same format with backen
      // };

      console.log(values);

      // const response = await createJob(formattedData).unwrap();
      // console.log("Response:", response);
      setIsOverlay(true);
    } catch (error) {
      console.log("Submission error:", error);
    }
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 top-0 flex h-auto w-full flex-row items-start justify-center bg-[#93939380]/40 py-[1rem]">
      <div className="my-auto flex h-fit w-[70%] shrink-0 flex-col items-start gap-[2rem] self-stretch rounded-[1.5rem] bg-white p-[1.5rem]">
        <div className="flex h-auto w-full items-center gap-[0.8125rem]">
          <MessageSquare className="h-[2rem] w-[2rem]" />
          <p className="text-Medium-Title-Large text-primary-10">
            Create New Support
          </p>
        </div>

        {/* form*/}
        <Formik
          initialValues={{
            subject: "",
            category: "",
            message: "",
          }}
          validationSchema={validationSchema}
          onSubmit={(values) => {
            console.log(values);
            handleSubmit(values);
          }}
        >
          {({ errors, touched }) => (
            <Form className="flex h-auto w-full flex-col gap-[1rem]">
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
                <option value="technical">Technical</option>
                <option value="billing">Billing</option>
                <option value="account">Account</option>
                <option value="job_related">Job Related</option>
                <option value="other">Other</option>
              </TextInput>

              <TextArea
                label="Message"
                name="message"
                error={touched.message && errors.message}
              />

              <div className="flex items-center justify-end gap-[1.5rem]">
                <Button
                  type="button"
                  onClick={() => setIsOverlay(false)}
                  className="flex border border-primary-40 bg-white px-[4rem] py-[0.75rem] text-primary-40"
                >
                  cancel
                </Button>
                {/* Submit Button - Ensure type="submit" */}
                <Button className="flex" type="submit">
                  Submit Ticket
                  <SendHorizonal className="h-[1.25rem] w-[1.25rem]" />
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
