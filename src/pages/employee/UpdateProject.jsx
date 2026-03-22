import { Box, Calendar, LocateFixedIcon } from "lucide-react";
import { TextArea, TextInput } from "../../components/InputField";
import { Form, Formik } from "formik";
import Button from "../../components/Button";

const UpdateProject = ({ setIsUpdate }) => {
  return (
    <div className="flex h-auto w-full flex-shrink-0 flex-col gap-3 self-stretch rounded-[0.5rem] bg-[#fafafa] p-[1.5rem] md:gap-4">
      <div className="flex flex-col gap-[0.5px] self-stretch">
        <h2 className="font-inter text-[1.5rem] font-semibold leading-[normal] text-black">
          Project History
        </h2>
        <p className="font-inter text-base font-normal leading-[normal] text-[#817B7B]">
          Log of all your project updates
        </p>
      </div>
      <div
        onClick={() => setIsUpdate(false)}
        className="mb-4 flex h-auto w-full cursor-pointer justify-end md:mb-6"
      >
        <span className="text-Medium-Body-Medium text-neutral-40 transition-colors hover:text-error-40">
          Close
        </span>
      </div>

      <div className="flex flex-col items-center gap-[2rem] self-stretch rounded-[1.5rem] bg-white px-[1rem]">
        <div className="flex flex-col items-center gap-[1.5rem] self-stretch p-[1.5rem]">
          <div className="flex items-center justify-between self-stretch">
            <h2 className="text-Regular-Headline-Medium text-black">
              Modern Residential House
            </h2>
            <div
              className={`flex w-fit items-center justify-center rounded-[6.25rem] bg-success-90 px-3 py-1 md:p-[0.625rem]`}
            >
              <p className="text-xs text-success-40 md:text-Medium-Body-Small">
                ongoing
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-[0.5rem] font-inter text-Regular-Body-Medium text-neutral-40">
            <p className="flex items-center gap-[0.2rem]">
              <Box className="size-[1rem]" /> BuildRight Construction Co.
            </p>
            <p className="flex items-center gap-[0.2rem]">
              <LocateFixedIcon className="size-[1rem]" /> Lekki, Lagos
            </p>
            <p className="flex items-center gap-[0.2rem]">
              <Calendar className="size-[1rem]" /> Mar 15, 2023
            </p>
          </div>
          <div className="w-full">
            <p className="text-Regular-Body-Medium italic text-neutral-40">
              This project was automatically created when you were selected for
              the job. Update your progress regularly to keep your employer
              informed.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-[1.5rem] rounded-[1rem] bg-white p-[1.5rem]">
          <div className="flex flex-col gap-[0.1rem] self-stretch">
            <h2 className="text-Medium-Headline-Small text-black">
              Task Progress
            </h2>
            <p className="text-Regular-Body-Medium text-[#817B7B]">
              Keep track of your work and share updates
            </p>
          </div>

          <Formik
            initialValues={{
              status: "ongoing",
              description: "",
              image: "",
            }}
            onSubmit={(values) => console.log(values)}
          >
            <Form className="space-y-4">
              <TextInput
                className={"px-[1rem] py-[0.75rem]"}
                label="Status"
                name="status"
                as="select"
              >
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
              </TextInput>
              <TextArea label="Description" name="description" />
              <TextInput
                label="Project Image"
                name="image"
                className="h-32 border-dashed"
              />

              <div className="flex flex-col gap-3 md:flex-row md:justify-center">
                <Button
                  type="submit"
                  className="flex w-full py-[0.5rem] md:w-[16.8125rem]"
                >
                  Update Project
                </Button>
              </div>
            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default UpdateProject;
