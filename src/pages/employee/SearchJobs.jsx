import { useState } from "react";

import { ChevronDown } from "lucide-react";
import Button from "../../components/Button";

// Import assets

import suitCase2icon from "../../assets/Suitcase2icon.svg";
import dotIcon from "../../assets/dotIcon.svg";
import mapPinicon from "../../assets/MapPinicon.svg";
import cock2icon from "../../assets/Clock2icon.svg";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";

// Mock data for jobs
const mockJobs = [
  {
    id: 1,
    title: "Senior Structural Engineer",
    company: "Zenith Constructions Ltd",
    rating: 4.8,
    location: "Lagos, Nigeria",
    type: "Full-time",
    salary: "N250,000 - N300,000",
    applicants: 32,
    description:
      "We are seeking a skilled Structural Engineer with 5+ years of experience...",
    posted: "2 days ago",
  },
  {
    id: 2,
    title: "Construction Project Manager",
    company: "SkyHigh Builders",
    rating: 4.5,
    location: "Abuja, Nigeria",
    type: "Contract",
    salary: "N350,000 - N400,000",
    applicants: 25,
    description:
      "Experienced project manager needed for high-rise construction...",
    posted: "1 day ago",
  },
];

const SearchJobs = () => {
  // State management
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All Location");
  const [selectedType, setSelectedType] = useState("All type");
  const [sortBy, setSortBy] = useState("Newest");

  // Filter jobs based on search and selections
  const filteredJobs = mockJobs.filter((job) => {
    const matchesSearch = job.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesLocation =
      selectedLocation === "All Location" || job.location === selectedLocation;
    const matchesType =
      selectedType === "All type" || job.type === selectedType;

    return matchesSearch && matchesLocation && matchesType;
  });

  // Sort jobs based on selection
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    return sortBy === "Newest" ? b.id - a.id : a.id - b.id;
  });

  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit md:px-4">
      {/* Header Section */}
      <EmployeeUpperLayout />

      {/* Main Title Section */}
      <div className="flex w-full flex-col justify-between gap-4 md:flex-row md:items-center">
        <h2 className="text-2xl font-bold text-primary-10 md:text-3xl">
          Find Jobs That Match Your Skills
        </h2>
        <p className="text-sm text-neutral-40 md:text-base">
          Thursday 20th November, 2024
        </p>
      </div>

      {/* Filters Section */}
      <FilterComponent
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
      />

      {/* Results Header */}
      <div className="flex w-full flex-col justify-between gap-4 md:flex-row md:items-center">
        <h4 className="text-lg text-primary-10">{`Showing: ${sortedJobs.length} Jobs`}</h4>
        <DropDown
          selected={sortBy}
          setSelected={setSortBy}
          options={["Newest", "Oldest"]}
        />
      </div>

      {/* Jobs List */}
      <div className="flex w-full flex-col gap-4">
        {sortedJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
};

// Job Card Component
const JobCard = ({ job }) => (
  <div className="flex w-full flex-col gap-4 rounded-xl bg-white p-[1.5rem] shadow-sm">
    {/* Job Header */}
    <div className="flex flex-col justify-between gap-4 md:flex-row">
      <div className="flex-1">
        <h2 className="text-xl font-semibold text-primary-10">{job.title}</h2>
        <div className="mt-2 flex items-center gap-2 text-neutral-40">
          <img src={suitCase2icon} alt="company" className="h-5 w-5" />
          <span>{job.company}</span>
        </div>
        <div className="mt-2 flex items-center gap-2 text-neutral-30">
          <img src={mapPinicon} alt="location" className="h-5 w-5" />
          <span>{job.location}</span>
          <img src={dotIcon} alt="dot" className="h-2 w-2" />
          <img src={cock2icon} alt="type" className="h-5 w-5" />
          <span>{job.type}</span>
        </div>
      </div>
      <p className="text-neutral-40">{`Posted ${job.posted}`}</p>
    </div>

    {/* Job Description */}
    <div className="flex h-auto w-full flex-col md:gap-[0.5rem]">
      <h2 className="text-Semi-bold-Title-Medium text-neutral-30 md:text-Semi-bold-Title-Large">
        Description:
      </h2>
      <p className="text-neutral-40">{job.description}</p>
    </div>

    {/* Job Footer */}
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
      <div className="flex items-center gap-2">
        <p className="font-medium text-primary-10">{job.salary}/month</p>
        <img src={dotIcon} alt="dot" className="hidden h-2 w-2 md:block" />
        <p className="text-neutral-40">{`${job.applicants} People Applied`}</p>
      </div>
      <div className="flex gap-2">
        <Button className="w-full px-[1.5rem]">Apply</Button>
        <Button className="w-full border border-primary-40 bg-white text-primary-40 md:w-auto">
          Save for Later
        </Button>
      </div>
    </div>
  </div>
);

// Dropdown Component
const DropDown = ({ selected, setSelected, options }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-48">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded border bg-white p-3"
      >
        {selected}
        <ChevronDown className="h-5 w-5" />
      </button>
      {open && (
        <ul className="absolute z-10 mt-1 w-full rounded border bg-white shadow-lg">
          {options.map((option) => (
            <li
              key={option}
              className="cursor-pointer p-3 hover:bg-gray-100"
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

// Filter Component
const FilterComponent = ({
  searchQuery,
  setSearchQuery,
  selectedLocation,
  setSelectedLocation,
  selectedType,
  setSelectedType,
}) => (
  <div className="flex w-full flex-col gap-4 md:flex-row">
    <div className="flex-1">
      <input
        type="text"
        placeholder="Search Jobs or keyword"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full rounded border p-3"
      />
    </div>
    <div className="flex gap-4">
      <DropDown
        selected={selectedLocation}
        setSelected={setSelectedLocation}
        options={["All Location", "Lagos, Nigeria", "Abuja, Nigeria"]}
      />
      <DropDown
        selected={selectedType}
        setSelected={setSelectedType}
        options={["All type", "Full-time", "Part-time", "Contract"]}
      />
    </div>
  </div>
);

export default SearchJobs;
