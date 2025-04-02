// import Button from "../../components/Button";
// import Search from "../../components/Search";
import { useState } from "react";
import {
  Search as SXCH,
  Calendar,
  Briefcase,
  TriangleAlert,
} from "lucide-react";

const projectsData = [
  {
    id: 1,
    title: "Building Project for CiteTec Ltd",
    company: "CiteTec Ltd",
    dueDate: "Due 7 months ago",
    description: "24 Storey building project",
    progress: 75,
    status: "Ongoing",
    latestUpdate: {
      text: "Completed POP installations",
      date: "Dec 8, 2024, 11:30AM",
    },
  },
  {
    id: 2,
    title: "Building Project for CiteTec Ltd",
    company: "CiteTec Ltd",
    dueDate: "Due 7 months ago",
    description: "24 Storey building project",
    progress: 50,
    status: "On Hold",
  },
  {
    id: 3,
    title: "Office Renovation for TechGlobal",
    company: "TechGlobal Inc",
    dueDate: "Due 2 months ago",
    description: "Complete office renovation and modernization",
    progress: 90,
    status: "Ongoing",
    latestUpdate: {
      text: "Electrical work completed",
      date: "Dec 10, 2024, 2:15PM",
    },
  },
  {
    id: 3,
    title: "Office Renovation for TechGlobal",
    company: "TechGlobal Inc",
    dueDate: "Due 2 months ago",
    description: "Complete office renovation and modernization",
    progress: 100,
    status: "Completed",
    latestUpdate: {
      text: "Electrical work completed",
      date: "Dec 10, 2024, 2:15PM",
    },
  },
];
const statusOptions = [
  "All Statuses",
  "Ongoing",
  "On Hold",
  "Completed",
  "Cancelled",
];
const ProjectManagement = () => {
  const [projects, setProjects] = useState(projectsData);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const [showModal, setShowModal] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState(null);

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      selectedStatus === "All Statuses" || project.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const handleDeleteClick = (projectId) => {
    setProjectToDelete(projectId);
    setShowModal(true);
  };
  const confirmDelete = () => {
    if (projectToDelete !== null) {
      setProjects(projects.filter((project) => project.id !== projectToDelete));
      setShowModal(false);
      setProjectToDelete(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Ongoing":
        return "bg-accent-90 text-accent-30";
      case "On Hold":
        return "bg-secondary-90 text-secondary-20";
      case "Completed":
        return "bg-success-90 text-success-20";
      case "Cancelled":
        return "bg-error-95 text-error-20";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div>
      <div className="mx-auto max-w-7xl p-4 md:p-6">
        {/* Header */}
        <div className="mb-6 flex flex-col items-start justify-between md:flex-row md:items-center">
          <div>
            <h1 className="text-Semi-bold-Headline-Large text-primary-10">
              Project Management
            </h1>
            <p className="mt-1 text-Regular-Body-Large text-neutral-40">
              Manage all the projects on Uwa here
            </p>
          </div>
          <button className="mt-4 rounded-full bg-primary-40 px-6 py-2 font-medium text-primary-100 transition-colors hover:bg-[#3D5415] md:mt-0">
            Export Data
          </button>
        </div>

        {/* Filters */}
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="relative">
            <input
              type="text"
              placeholder="Search Projects"
              className="w-full rounded-lg border border-neutral-60 px-4 py-3 pr-10 text-Regular-Body-Large text-neutral-60 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-40"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <SXCH className="absolute right-3 top-3 text-gray-400" size={20} />
          </div>
          <div className="relative">
            <select
              className="w-full appearance-none rounded-lg border border-neutral-60 px-4 py-3 text-Regular-Body-Large text-neutral-60 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-40"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
              <svg
                className="h-5 w-5 text-gray-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Projects List */}
        <div className="space-y-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-lg border border-gray-100 bg-primary-100 p-6 shadow-sm"
            >
              <div className="mb-2 flex flex-col justify-between md:flex-row">
                <h2 className="text-Semi-bold-Title-Medium text-primary-10">
                  {project.title}
                </h2>
                <div
                  className={`my-2 inline-flex w-fit items-center rounded-full px-3 py-1 text-Regular-Body-Small md:my-0 ${getStatusColor(project.status)}`}
                >
                  {project.status}
                </div>
              </div>

              <div className="mb-3 flex flex-wrap gap-x-6 gap-y-2 text-Regular-Title-Small text-neutral-40">
                <div className="flex items-center">
                  <Briefcase size={16} className="mr-1" />
                  {project.company}
                </div>
                <div className="flex items-center">
                  <Calendar size={16} className="mr-1" />
                  {project.dueDate}
                </div>
              </div>

              <p className="text-Regular-Title-Small text-[#3f3f42]">
                {project.description}
              </p>

              {/* Progress Bar */}
              <section className="mt-2 flex items-center gap-4">
                <div className="relative h-2 w-full rounded-full bg-primary-90">
                  <div
                    className="absolute left-0 top-0 h-2 rounded-full bg-primary-40 bg-gradient-to-r"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
                <div className="text-right text-Regular-Title-Small text-primary-10">
                  {project.progress}%
                </div>
              </section>

              {/* Latest Update */}
              {project.latestUpdate && (
                <div className="mt-2 space-y-1 text-primary-10">
                  <h3 className="text-Semi-bold-Title-Medium">Latest Update</h3>
                  <p className="text-Regular-Body-Large">
                    {project.latestUpdate.text}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-Regular-Body-Large">
                      {project.latestUpdate.date}
                    </span>
                    <button
                      onClick={() => handleDeleteClick(project.id)}
                      className="rounded-full bg-error-50 px-4 py-1 text-Medium-Body-Large text-primary-100 transition-colors hover:bg-error-40 md:px-6"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}

          {filteredProjects.length === 0 && (
            <div className="rounded-lg bg-gray-50 py-10 text-center">
              <p className="text-neutral-50">
                No projects found matching your criteria
              </p>
            </div>
          )}
        </div>

        {/* Confirmation Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="animate-fade-in w-full max-w-md rounded-xl bg-primary-100 p-6 shadow-xl">
              <div className="flex gap-4">
                <TriangleAlert size={28} className="text-error-50" />
                <div>
                  <div className="mb-4 flex items-start justify-between">
                    <h3 className="text-Semi-bold-Title-Large text-neutral-40">
                      Delete Project
                    </h3>
                  </div>
                  <div className="mb-6">
                    <p className="text-neutral-40">
                      Are you sure you want to delete this project?
                    </p>
                  </div>
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => setShowModal(false)}
                      className="flex-1 rounded-full border border-neutral-40 px-4 py-2 text-neutral-40"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={confirmDelete}
                      className="flex-1 rounded-full bg-error-50 px-4 py-2 text-primary-100 transition-colors hover:bg-error-40"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectManagement;
