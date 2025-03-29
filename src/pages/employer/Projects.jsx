// import { Link } from "react-router";

import Upperlayout from "../../components/Upperlayout";
import { EllipsisVertical } from "lucide-react";
import Button from "../../components/Button";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";

// Mock data for projects
const projects = [
  {
    id: 1,
    title: "Modern Residential Complex",
    description:
      "A contemporary residential project featuring sustainable materials and energy-efficient design.",
    progress: 100,
    image: "/images/projectImage.svg",
  },
  {
    id: 2,
    title: "Urban Office Tower",
    description:
      "A 50-story commercial building with smart office solutions and green spaces.",
    progress: 75,
    image: "/images/projectImage.svg",
  },
  {
    id: 3,
    title: "Community Hospital",
    description:
      "State-of-the-art medical facility with emergency and specialty care units.",
    progress: 90,
    image: "/images/projectImage.svg",
  },
];

const Projects = () => {
  return (
    <div className="flex h-full w-full flex-col items-start gap-4 bg-inherit p-4 md:gap-6 md:p-[0px]">
      <Upperlayout />

      <div className="flex h-auto w-full flex-row items-center justify-start md:items-center md:justify-between">
        <div className="item-start flex w-[100%] flex-shrink-0 flex-col gap-[0.5rem] md:w-fit md:gap-[0.6875rem]">
          <h2 className={`text-Semi-bold-Title-Large text-primary-10`}>
            My Projects
          </h2>
          <p className="text-wrap text-Regular-Body-Small text-neutral-40 md:w-fit md:text-nowrap md:text-Regular-Body-Large">
            Showcase your projects to attract the right clients
          </p>
        </div>
      </div>

      <Tabs defaultIndex={0} className="w-full">
        <TabList className="flex w-full flex-row gap-[1rem] text-nowrap md:flex-row md:gap-4">
          {["Ongoing Projects", "Completed Projects"].map((tab) => (
            <Tab
              key={tab}
              selectedClassName="bg-[#466804] text-white"
              className="flex-1 cursor-pointer rounded-full border border-primary-40 px-4 py-2 text-center text-Medium-Body-Small text-primary-40 transition-colors md:text-Medium-Body-Large"
            >
              {tab}
            </Tab>
          ))}
        </TabList>

        <TabPanel>
          <OngoingProjects projects={projects} />
        </TabPanel>

        <TabPanel>
          <OngoingProjects
            projects={projects.filter((project) => project.progress === 100)}
          />
        </TabPanel>
      </Tabs>
    </div>
  );
};

const OngoingProjects = ({ projects }) => {
  return (
    <div className="mt-6 flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>

      {projects.length > 3 && (
        <div className="flex justify-end">
          <Button className="border border-primary-40 bg-white text-primary-40 hover:bg-primary-40 hover:text-white">
            See More
          </Button>
        </div>
      )}
    </div>
  );
};

const ProjectCard = ({ title, description, progress, image }) => {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl shadow-lg transition-transform hover:scale-105">
      <img src={image} alt={title} className="h-48 w-full object-cover" />

      <div className="flex flex-col gap-3 p-4">
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
        <p className="line-clamp-2 text-gray-600">{description}</p>

        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-500">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-primary-40 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <Button className="px-[1.5rem] py-2 text-white">View Details</Button>
          {/* <p className="flex items-center gap-[0.5rem] text-Medium-Body-Medium text-neutral-40 md:text-Medium-Body-Large">
            <Calendar /> Ongoing since {date}
          </p> */}
          <EllipsisVertical className="cursor-pointer text-gray-500" />
        </div>
      </div>
    </div>
  );
};

export default Projects;
