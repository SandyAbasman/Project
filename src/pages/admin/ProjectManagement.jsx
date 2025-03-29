import Button from "../../components/Button"
import Search from "../../components/Search"
import { useState } from "react"
import { Search as SXCH, Calendar, Briefcase, TriangleAlert } from "lucide-react"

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
]
const statusOptions = ["All Statuses", "Ongoing", "On Hold", "Completed", "Cancelled"]
const ProjectManagement = () => {
    const [projects, setProjects] = useState(projectsData)
    const [searchQuery, setSearchQuery] = useState("")
    const [selectedStatus, setSelectedStatus] = useState("All Statuses")
    const [showModal, setShowModal] = useState(false)
    const [projectToDelete, setProjectToDelete] = useState(null)


    const filteredProjects = projects.filter((project) => {
        const matchesSearch =
            project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.company.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesStatus = selectedStatus === "All Statuses" || project.status === selectedStatus
        return matchesSearch && matchesStatus
    })

    const handleDeleteClick = (projectId) => {
        setProjectToDelete(projectId)
        setShowModal(true)
    }
    const confirmDelete = () => {
        if (projectToDelete !== null) {
            setProjects(projects.filter((project) => project.id !== projectToDelete))
            setShowModal(false)
            setProjectToDelete(null)
        }
    }

    const getStatusColor = (status) => {
        switch (status) {
            case "Ongoing":
                return "bg-accent-90 text-accent-30"
            case "On Hold":
                return "bg-secondary-90 text-secondary-20"
            case "Completed":
                return "bg-success-90 text-success-20"
            case "Cancelled":
                return "bg-error-95 text-error-20"
            default:
                return "bg-gray-100 text-gray-800"
        }
    }

    return (
        <div>

            <div className="flex h-auto w-full flex-col md:flex-row items-start justify-between self-stretch bg-white p-[1rem]">
                {/* Search bar */}
                <div className="lg:w-2/3">
                    <Search />
                </div>

                <div className="flex h-auto lg:w-1/3 flex-col md:flex-row items-center justify-center gap-[1.5rem] mt-4 md:mt-0">
                    <Button className="flex gap-[0.62rem] border border-primary-40 bg-white text-primary-40">
                        <img src="/images/plus.svg" alt="Plus icon" />
                        Post a Job
                    </Button>

                    <div>
                        <p className="text-Medium-Body-Large text-primary-10">Blog</p>
                    </div>

                    <div className="relative h-fit w-fit">
                        <img
                            src="/images/bell.svg"
                            alt="Notifications"
                            className="h-[1.5rem] w-[1.55563rem]"
                        />
                        <span className="absolute -right-[7px] -top-[4px] flex h-[0.9375rem] w-[0.97225rem] flex-shrink-0 flex-col items-center justify-center rounded-[6.25rem] bg-accent-60 p-[0.625rem] text-center text-Medium-Body-Small text-white">
                            0
                        </span>
                    </div>
                </div>
            </div>



            <div className="max-w-7xl mx-auto p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                    <div>
                        <h1 className="text-primary-10 text-Semi-bold-Headline-Large">Project Management</h1>
                        <p className="text-neutral-40 text-Regular-Body-Large mt-1">Manage all the projects on Uwa here</p>
                    </div>
                    <button className="mt-4 md:mt-0 bg-primary-40 hover:bg-[#3D5415] text-primary-100 font-medium py-2 px-6 rounded-full transition-colors">
                        Export Data
                    </button>
                </div>

                {/* Filters */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search Projects"
                            className="w-full border border-neutral-60 text-Regular-Body-Large text-neutral-60 rounded-lg py-3 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-primary-40 focus:border-transparent"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <SXCH className="absolute right-3 top-3 text-gray-400" size={20} />
                    </div>
                    <div className="relative">
                        <select
                            className="w-full border border-neutral-60 text-Regular-Body-Large text-neutral-60 rounded-lg py-3 px-4 appearance-none focus:outline-none focus:ring-2 focus:ring-primary-40 focus:border-transparent"
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                        >
                            {statusOptions.map((status) => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                            <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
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
                        <div key={project.id} className="bg-primary-100 rounded-lg shadow-sm border border-gray-100 p-6">
                            <div className="flex flex-col md:flex-row justify-between mb-2">
                                <h2 className="text-Semi-bold-Title-Medium text-primary-10">{project.title}</h2>
                                <div
                                    className={`inline-flex items-center w-fit my-2 md:my-0 px-3 py-1 rounded-full text-Regular-Body-Small ${getStatusColor(project.status)}`}
                                >
                                    {project.status}
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-x-6 gap-y-2 mb-3 text-Regular-Title-Small text-neutral-40">
                                <div className="flex items-center">
                                    <Briefcase size={16} className="mr-1" />
                                    {project.company}
                                </div>
                                <div className="flex items-center">
                                    <Calendar size={16} className="mr-1" />
                                    {project.dueDate}
                                </div>
                            </div>

                            <p className="text-Regular-Title-Small text-[#3f3f42]">{project.description}</p>

                            {/* Progress Bar */}
                            <section className="flex items-center gap-4 mt-2">

                                <div className="relative w-full h-2 bg-primary-90 rounded-full">
                                    <div
                                        className="absolute top-0 left-0 h-2 bg-gradient-to-r bg-primary-40  rounded-full"
                                        style={{ width: `${project.progress}%` }}
                                    ></div>
                                </div>
                                <div className="text-right text-Regular-Title-Small text-primary-10">{project.progress}%</div>
                            </section>

                            {/* Latest Update */}
                            {project.latestUpdate && <div className="mt-2 space-y-1 text-primary-10">
                                <h3 className="text-Semi-bold-Title-Medium">Latest Update</h3>
                                <p className="text-Regular-Body-Large">{project.latestUpdate.text}</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-Regular-Body-Large">{project.latestUpdate.date}</span>
                                    <button
                                        onClick={() => handleDeleteClick(project.id)}
                                        className="bg-error-50 text-Medium-Body-Large hover:bg-error-40 text-primary-100 px-4 py-1 md:px-6 rounded-full transition-colors"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>}
                        </div>
                    ))}

                    {filteredProjects.length === 0 && (
                        <div className="text-center py-10 bg-gray-50 rounded-lg">
                            <p className="text-neutral-50">No projects found matching your criteria</p>
                        </div>
                    )}
                </div>

                {/* Confirmation Modal */}
                {showModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                        <div className="bg-primary-100 rounded-xl shadow-xl max-w-md w-full p-6 animate-fade-in">
                            <div className="flex gap-4">
                                <TriangleAlert size={28} className="text-error-50" />
                                <div>
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-Semi-bold-Title-Large text-neutral-40">Delete Project</h3>
                                       
                                    </div>
                                    <div className="mb-6">
                                        <p className="text-neutral-40">
                                            Are you sure you want to delete this project?
                                        </p>
                                    </div>
                                    <div className="flex justify-center gap-3">
                                        <button
                                            onClick={() => setShowModal(false)}
                                            className="px-4 py-2 border border-neutral-40 rounded-full text-neutral-40 flex-1"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={confirmDelete}
                                            className="px-4 py-2 bg-error-50 hover:bg-error-40 text-primary-100 rounded-full transition-colors flex-1"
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
    )
}

export default ProjectManagement