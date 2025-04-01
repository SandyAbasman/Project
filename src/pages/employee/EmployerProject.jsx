import PageTitle from "../../components/PageTitle";
import { ArrowBigRight, Calendar, Plus, PlusIcon } from "lucide-react";
import Button from "../../components/Button";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { TextArea, TextInput } from "../../components/InputField";
import { Form, Formik } from "formik";
import { useState } from "react";
import { Link } from "react-router";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";

// Mock data
const mockProjects = [
  {
    id: 1,
    title: "Modern Residential Complex",
    status: "ongoing",
    description:
      "A contemporary residential project featuring sustainable materials and energy-efficient design.",
    progress: 100,
    image: "/images/projectImage.svg",
    startDate: "May 2024",
  },
  {
    id: 2,
    title: "Urban Office Tower",
    status: "completed",
    description: "50-story commercial building with smart office solutions",
    progress: 100,
    image: "/images/projectImage.svg",
    startDate: "Jan 2023",
  },
  {
    id: 3,
    title: "Community Hospital",
    status: "draft",
    description: "State-of-the-art medical facility design",
    progress: 30,
    image: "/images/projectImage.svg",
    startDate: "Mar 2024",
  },
  {
    id: 3,
    title: "Community Hospital",
    status: "draft",
    description: "State-of-the-art medical facility design",
    progress: 60,
    image: "/images/projectImage.svg",
    startDate: "Mar 2024",
  },
];

// Simulated API call
// const fetchProjects = async () => {
//   await new Promise((resolve) => setTimeout(resolve, 1000));
//   return mockProjects;
// };

const EmployerProject = () => {
  const [isCreate, setIsCreate] = useState(false);
  // const { data: projects = [] } = useQuery({
  //   queryKey: ["projects"],
  //   queryFn: fetchProjects,
  // });

  return (
    <div className="flex h-full w-full flex-col items-start gap-4 bg-inherit p-4 md:gap-6 md:p-6">
      <EmployeeUpperLayout />

      <PageTitle
        tittle="My Projects"
        subTitle="Showcase your projects to attract the right clients"
      >
        <div>
          <Button
            onClick={() => setIsCreate(true)}
            className="flex border border-primary-40 bg-white text-primary-40 hover:bg-primary-40/10"
          >
            <Plus className="h-5 w-5" />
            <span className="ml-2">Create Project</span>
          </Button>
        </div>
      </PageTitle>

      <Tabs defaultIndex={0} className="w-full">
        <TabList className="flex w-full flex-row gap-3 md:gap-4">
          {["Ongoing Projects", "Completed Projects", "Drafts"].map((tab) => (
            <Tab
              key={tab}
              selectedClassName="rounded-full bg-[#466804] text-white"
              className="flex items-center justify-center text-nowrap rounded-full border border-primary-40 px-[0.3rem] py-2 text-Medium-Body-Small text-primary-40 hover:cursor-pointer md:px-4 md:text-Medium-Body-Large"
            >
              {tab}
            </Tab>
          ))}
        </TabList>

        <TabPanel>
          <div className="mt-4">
            {isCreate ? (
              <CreateProject setIsCreate={setIsCreate} />
            ) : (
              <OngoingProjects
                mockProjects={mockProjects.filter(
                  (p) => p.status === "ongoing",
                )}
              />
            )}
          </div>
        </TabPanel>

        <TabPanel>
          <OngoingProjects
            mockProjects={mockProjects.filter((p) => p.status === "completed")}
          />
        </TabPanel>

        <TabPanel>
          {mockProjects.filter((p) => p.status === "draft").length === 0 ? (
            <NoProject setIsCreate={setIsCreate} />
          ) : (
            <OngoingProjects
              mockProjects={mockProjects.filter((p) => p.status === "draft")}
            />
          )}
        </TabPanel>
      </Tabs>
    </div>
  );
};

const OngoingProjects = ({ mockProjects }) => {
  return (
    <div className="mt-4 flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mockProjects.map((project) => (
          <ProjectCard key={project.id} mockProjects={project} />
        ))}
      </div>

      {mockProjects.length > 0 && (
        <div className="flex justify-end">
          <Button className="border border-primary-40 bg-white text-primary-40 hover:bg-primary-40/10">
            See More
          </Button>
        </div>
      )}
    </div>
  );
};

const ProjectCard = ({ mockProjects }) => {
  return (
    <div className="flex flex-col rounded-2xl shadow-md shadow-[#D9D9D9] transition-shadow hover:shadow-lg">
      <img
        src={mockProjects.image}
        alt={mockProjects.title}
        className="h-48 w-full rounded-t-2xl object-cover"
      />

      <div className="flex flex-col gap-3 p-4">
        <h3 className="text-Semi-bold-Title-Medium text-primary-10">
          {mockProjects.title}
        </h3>
        <p className="line-clamp-3 text-Regular-Body-Medium text-neutral-40">
          {mockProjects.description}
        </p>

        <div className="space-y-2">
          <div className="flex justify-between text-Regular-Body-Medium text-neutral-40">
            <span>Progress</span>
            <span>{mockProjects.progress}%</span>
          </div>
          <div className="h-1 w-full rounded-full bg-neutral-70">
            <div
              className="h-full rounded-full bg-primary-40"
              style={{ width: `${mockProjects.progress}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between text-Regular-Body-Medium text-neutral-40">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            <span>Started {mockProjects.startDate}</span>
          </div>
          <Link to={`/employee/projects/${mockProjects.id}`}>
            <ArrowBigRight className="h-6 w-6 cursor-pointer hover:text-neutral-20" />
          </Link>
        </div>
      </div>
    </div>
  );
};

const NoProject = ({ setIsCreate }) => (
  <div className="mt-4 flex items-center justify-center p-4">
    <div className="w-full max-w-md rounded-2xl border-2 border-dashed border-neutral-60 bg-white p-8 text-center">
      <img src="/images/folder-open.svg" className="mx-auto mb-4 h-12 w-12" />
      <h2 className="mb-2 text-Semi-bold-Title-Large text-primary-10">
        No projects
      </h2>
      <p className="mb-4 text-Regular-Body-Medium text-neutral-40">
        Keep track of your ideas and unfinished work
      </p>
      <Button onClick={() => setIsCreate(true)} className="mx-auto gap-2">
        <Plus className="h-5 w-5" />
        Create Projects
      </Button>
    </div>
  </div>
);

const CreateProject = ({ setIsCreate }) => (
  <div className="mx-auto mt-4 w-full max-w-2xl rounded-2xl bg-white p-4 md:p-6">
    <Formik
      initialValues={{
        title: "",
        status: "ongoing",
        description: "",
        image: "",
      }}
      onSubmit={(values) => console.log(values)}
    >
      <Form className="space-y-4">
        <TextInput label="Project Title" name="title" />
        <TextInput label="Status" name="status" as="select">
          <option value="ongoing">Ongoing</option>
          <option value="completed">Completed</option>
        </TextInput>
        <TextArea label="Description" name="description" />
        <TextInput
          label="Project Image"
          name="image"
          className="h-32 border-dashed"
        />

        <div className="flex flex-col gap-3 md:flex-row md:justify-end">
          <Button type="submit" className="flex w-full py-[0.5rem] md:w-auto">
            <PlusIcon className="mr-2 h-5 w-5" />
            Add Another Project
          </Button>
          <Button
            type="button"
            onClick={() => setIsCreate(false)}
            variant="outline"
            className="flex w-full border border-primary-40 bg-white py-[0.5rem] text-primary-40 md:w-auto"
          >
            Cancel
          </Button>
        </div>
      </Form>
    </Formik>
  </div>
);

export default EmployerProject;
