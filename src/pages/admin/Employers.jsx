import { useState } from "react";
import Button from "../../components/Button";
import PageTitle from "../../components/PageTitle";
import Search from "../../components/Search";
import { ChevronDown, Mail, Phone, TriangleAlert } from "lucide-react";

// Mock data
const mockEmployers = [
  {
    id: 1,
    name: "BuildPro",
    email: "buildpro@gmail.com",
    phone: "+234 708 000 0000",
    status: "Active",
    type: "Unskilled",
    image: "/images/build.svg",
  },
  {
    id: 2,
    name: "City Construct",
    email: "cityconstruct@example.com",
    phone: "+234 809 111 2222",
    status: "Inactive",
    type: "Skilled",
    image: "/images/build.svg",
  },
  // Add more mock data as needed
];

function Employers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const [deleteEmployerId, setDeleteEmployerId] = useState(null);

  const filteredEmployers = mockEmployers.filter((employer) => {
    const matchesSearch =
      employer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employer.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      selectedStatus === "All Statuses" || employer.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex h-full w-full flex-col items-start gap-4 bg-inherit md:gap-6 md:p-6">
      {/* Search Header */}
      <div className="hidden w-full flex-col items-start justify-between bg-white p-4 md:flex md:flex-row md:items-center">
        <div className="w-full lg:w-2/3">
          <Search
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="mt-4 flex w-full items-center justify-end gap-4 md:mt-0 lg:w-1/3">
          <p className="text-Medium-Body-Large text-primary-10">Blog</p>
          <div className="relative">
            <img
              src="/images/bell.svg"
              alt="Notifications"
              className="h-6 w-6"
            />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent-60 text-xs text-white">
              0
            </span>
          </div>
        </div>
      </div>

      <PageTitle
        subTitle="Manage all the employers on Uwa here"
        tittle="User Management"
      >
        <Button className="flex">Export Data</Button>
      </PageTitle>

      {/* Filter Section */}
      <div className="w-full p-4">
        <div className="flex w-full flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search Employers"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded border border-neutral-90 bg-white p-2 pr-10"
            />
            <img
              src="/images/search.svg"
              className="absolute right-3 top-3 h-5 w-5 cursor-pointer"
              alt="Search"
            />
          </div>
          <StatusDropdown
            selected={selectedStatus}
            setSelected={setSelectedStatus}
          />
        </div>
      </div>

      {/* Employer Cards */}
      <div className="flex w-full flex-col gap-4">
        {filteredEmployers.map((employer) => (
          <EmployerCard
            key={employer.id}
            employer={employer}
            onDelete={() => setDeleteEmployerId(employer.id)}
          />
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteEmployerId && (
        <DeleteOverlay
          onCancel={() => setDeleteEmployerId(null)}
          onConfirm={() => {
            // Add delete logic here
            setDeleteEmployerId(null);
          }}
        />
      )}
    </div>
  );
}

const StatusDropdown = ({ selected, setSelected }) => {
  const [open, setOpen] = useState(false);
  const options = ["All Statuses", "Active", "Inactive"];

  return (
    <div className="relative w-full md:w-48">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded border border-neutral-90 bg-white p-2 text-Medium-Body-Medium text-neutral-60"
      >
        {selected}
        <ChevronDown className="h-5 w-5" />
      </button>
      {open && (
        <ul className="absolute left-0 z-10 mt-1 w-full border border-neutral-90 bg-white shadow-lg">
          {options.map((option) => (
            <li
              key={option}
              className="cursor-pointer p-2 text-Regular-Body-Medium hover:bg-neutral-50"
              onClick={() => {
                setSelected(option);
                setOpen(false);
              }}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const EmployerCard = ({ employer, onDelete }) => {
  return (
    <div className="flex w-full flex-col gap-4 rounded-xl bg-white p-4 shadow-md">
      <div className="flex flex-row items-start justify-between md:gap-4">
        <div className="flex items-center gap-4">
          <img
            src={employer.image}
            alt={employer.name}
            className="hidden h-12 w-12 sm:block"
          />
          <div className="flex flex-col gap-1">
            <h3 className="text-Semi-bold-Title-Small text-primary-10 md:text-Semi-bold-Title-Medium">
              {employer.name}
            </h3>
            <div className="flex flex-col gap-2 md:flex-row md:gap-4">
              <p className="flex items-center gap-2 text-Medium-Title-Small text-neutral-60">
                <Mail className="h-4 w-4" />
                {employer.email}
              </p>
              <p className="flex items-center gap-2 text-Medium-Title-Small text-neutral-60">
                <Phone className="h-4 w-4" />
                {employer.phone}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-nowrap items-center gap-1 md:gap-2">
          <span
            className={`rounded-full px-2 py-1 text-Regular-Body-Small md:text-Regular-Body-Medium ${
              employer.status === "Active"
                ? "bg-[#E5F7E9] text-success-30"
                : "bg-neutral-50 text-neutral-60"
            }`}
          >
            {employer.status}
          </span>
          <span className="rounded-full bg-success-90 px-2 py-1 text-Regular-Body-Small text-secondary-10 md:text-Regular-Body-Medium">
            {employer.type}
          </span>
        </div>
      </div>

      <div className="flex w-full flex-row justify-between gap-2 md:justify-end">
        <button className="rounded-full border border-neutral-50 px-4 py-2 text-Medium-Body-Small hover:bg-neutral-50 md:text-Medium-Body-Large">
          Deactivate
        </button>
        <button
          onClick={onDelete}
          className="rounded-full border border-error-50 px-4 text-Medium-Body-Small text-error-50 hover:bg-error-50/10 md:py-2 md:text-Medium-Body-Large"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

const DeleteOverlay = ({ onCancel, onConfirm }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/40 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-xl bg-white p-6">
        <div className="flex items-start gap-4">
          <TriangleAlert className="h-8 w-8 text-error-50" />
          <div className="flex flex-col gap-2">
            <h3 className="text-Semi-bold-Title-Large text-neutral-40">
              Delete User
            </h3>
            <p className="text-Regular-Body-Large text-neutral-40">
              Are you sure you want to delete this user?
            </p>
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-2 md:flex-row md:justify-end">
          <button
            onClick={onCancel}
            className="rounded-full border border-neutral-40 px-6 py-2 hover:bg-neutral-50 md:w-auto"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="hover:bg-error-600 rounded-full border border-error-50 bg-error-50 px-6 py-2 text-white md:w-auto"
          >
            Delete User
          </button>
        </div>
      </div>
    </div>
  );
};

export default Employers;
