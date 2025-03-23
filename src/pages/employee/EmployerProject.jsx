/* eslint-disable react/prop-types */
import PageTitle from "../../components/PageTitle";
import Upperlayout from "../../components/Upperlayout";
import { Calendar, EllipsisVertical, Plus, PlusIcon } from "lucide-react";
// import { Plus } from "lucide-react";
import Button from "../../components/Button";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { TextArea, TextInput } from "../../components/InputField";
import { Form, Formik } from "formik";
import { useState } from "react";
import ViewProject from "./ViewProject";

const EmployerProject = () => {
  const [isCreate, setIsCreate] = useState(false);
  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <Upperlayout />

      <PageTitle
        tittle="My Projects"
        subTitle=" Showcase your projects to attract the right clients"
      >
        <div>
          <Button
            onClick={() => setIsCreate(true)}
            className="flex border border-primary-40 bg-white text-primary-40"
          >
            <span>
              <Plus />
            </span>
            Create Project
          </Button>
        </div>
      </PageTitle>

      <Tabs defaultIndex={0} className="flex h-auto w-full flex-col gap-[2rem]">
        <TabList className="flex h-auto w-[100%] flex-row items-center justify-start gap-[1rem]">
          <Tab
            selectedClassName="rounded-[6.25rem]  bg-[#466804] text-white outline-none"
            className="flex items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer"
          >
            Ongoing Projects
          </Tab>
          <Tab
            selectedClassName="rounded-[6.25rem]  bg-[#466804] text-white outline-none"
            className="flex items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer"
          >
            Completed Projects
          </Tab>
          <Tab
            selectedClassName="rounded-[6.25rem]  bg-[#466804] text-white outline-none"
            className="flex items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer"
          >
            Drafts
          </Tab>
        </TabList>

        {/* Ongoing Projects */}
        <TabPanel>
          {/* {isCreate ? (
            <CreateProject setIsCreate={setIsCreate} />
          ) : (
            <OngoingProjects />
          )} */}
          <ViewProject />
        </TabPanel>

        {/*  Completed Projects */}
        <TabPanel>
          {isCreate ? (
            <CreateProject setIsCreate={setIsCreate} />
          ) : (
            <OngoingProjects />
          )}
        </TabPanel>

        {/* Drafts*/}
        <TabPanel>
          <NoProject />
        </TabPanel>
      </Tabs>
    </div>
  );
};

const OngoingProjects = () => {
  return (
    <div className="flex h-auto w-full flex-col justify-start gap-[2rem]">
      <div className="flex h-auto w-full flex-row items-center justify-start gap-[4.1875rem] self-stretch bg-inherit">
        <ProjectCard />
        <ProjectCard />
      </div>

      <div className="flex h-auto w-full flex-row justify-end">
        <Button className="flex border border-primary-40 bg-white text-primary-40">
          See More
        </Button>
      </div>
    </div>
  );
};

const ProjectCard = () => {
  return (
    <div className="flex h-fit w-[28.9375rem] flex-col rounded-[1.5rem] shadow-md shadow-[#D9D9D9]">
      <img
        src="/images/projectImage.svg"
        className="h-full w-full self-stretch rounded-tl-[1.5rem] rounded-tr-[1.5rem]"
      />

      <div className="flex flex-col gap-[1rem] self-stretch p-[1.5rem]">
        <div className="flex flex-col items-start gap-[0.5rem]">
          <h3 className="text-Semi-bold-Title-Medium text-primary-10">
            Modern Residential Complex
          </h3>
          <p className="text-Regular-Body-Medium text-neutral-40">
            A contemporary residential project featuring sustainable materials
            and energy-efficient design.
          </p>
        </div>

        <div className="flex h-auto w-full flex-col gap-[0.94rem]">
          <p className="flex flex-row items-center justify-between text-Regular-Body-Medium text-neutral-40">
            <span> progress</span> <span>100%</span>
          </p>
          <div className="h-[0.25rem] w-full rounded-[6.25rem] bg-primary-30" />
        </div>
        <div className="flex w-full flex-row items-center justify-between">
          <div className="flex items-end gap-[0.5rem] text-Medium-Body-Medium text-neutral-40">
            <Calendar className="h-[1.25rem] w-[1.25rem]" />{" "}
            <p>Ongoing since May 2024 </p>{" "}
          </div>
          <EllipsisVertical className="h-[2rem] w-[2rem] text-neutral-40" />
        </div>
      </div>
    </div>
  );
};

export default EmployerProject;

const NoProject = ({ setIsCreate }) => {
  return (
    <div className="flex h-auto w-full flex-row items-center justify-center px-[10rem] py-[1rem]">
      <div className="flex w-[35.6875rem] flex-col items-center gap-[1.5rem] rounded-[1.5rem] border border-dashed border-neutral-60 bg-white p-[6.25rem]">
        <img src="/images/folder-open.svg" className="h-[2rem] w-[2rem]" />

        <div>
          <h2 className="text-center text-Semi-bold-Title-Large text-primary-10">
            No projects
          </h2>
          <p>Keep track of your ideas and unfinished work</p>
        </div>
        <Button onClick={() => setIsCreate(true)} className="flex">
          Create Projects
          <Plus />
        </Button>
      </div>
    </div>
  );
};

const CreateProject = ({ setIsCreate }) => {
  return (
    <div className="flex h-fit w-full shrink-0 flex-col items-start gap-[2rem] self-stretch rounded-[1.5rem] bg-white p-[1.5rem]">
      {/* form*/}
      <Formik
        initialValues={{
          title: "",
          status: "",
          description: "",
        }}
        // validationSchema={validationSchema}
        onSubmit={(values) => {
          console.log(values);
          //   handleSubmit(values);
        }}
      >
        {({ errors, touched }) => (
          <Form className="flex h-auto w-full flex-col gap-[1rem]">
            <TextInput
              label="Project Title"
              name="title"
              error={touched.title && errors.title}
            />

            <TextInput
              label="Status"
              name="Status"
              as="select"
              error={touched.status && errors.status}
            >
              <option value="ongoing">Ongoing </option>
              <option value="completed">Completed</option>
            </TextInput>

            <TextArea
              label="Description"
              name="description"
              error={touched.description && errors.description}
            />
            <TextInput
              label="Project Image"
              name="image"
              error={touched.image && errors.image}
              className={"h-[10rem] border-dashed"}
            />

            <div className="flex items-center justify-end gap-[1.5rem]">
              <Button className="flex" type="submit">
                <PlusIcon />
                Add Another Project
              </Button>

              <Button
                type="button"
                onClick={() => setIsCreate(false)}
                className="flex border border-primary-40 bg-white text-primary-40"
              >
                cancel
                <PlusIcon />
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};
