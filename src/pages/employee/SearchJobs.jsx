import { useState, useEffect, useCallback } from "react";
import { Bookmark, ChevronDown, Search } from "lucide-react"; // Import Search icon
import Button from "../../components/Button"; // Assuming Button component path is correct
import suitCase2icon from "../../assets/Suitcase2icon.svg"; // Assuming asset paths are correct
import dotIcon from "../../assets/dotIcon.svg";
import mapPinicon from "../../assets/MapPinicon.svg";
import cock2icon from "../../assets/Clock2icon.svg";
import {
  useGetAppliedJobsQuery,
  useGetSearchJobsMutation,
  useLazySaveEmployeeJobsQuery,
} from "../../redux/employeeSlice"; // Assuming redux slice path is correct
import { useNavigate } from "react-router";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import Loading from "../../components/Loading";

/**
 * Utility function to format a date string into a relative time string (e.g., "2 days ago").
 * @param {string} dateString - An ISO 8601 date string.
 * @returns {string} A relative time string.
 */
const timeAgo = (dateString) => {
  // ... (timeAgo function remains the same)
  if (!dateString) return "Date unavailable";
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Invalid date";
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    if (diffInSeconds < 0) return "In the future";
    if (diffInSeconds < 5) return "Just now";
    const intervals = [
      { label: "year", seconds: 31536000 },
      { label: "month", seconds: 2592000 },
      { label: "week", seconds: 604800 },
      { label: "day", seconds: 86400 },
      { label: "hour", seconds: 3600 },
      { label: "minute", seconds: 60 },
    ];
    for (const interval of intervals) {
      const count = Math.floor(diffInSeconds / interval.seconds);
      if (count >= 1)
        return `${count} ${interval.label}${count !== 1 ? "s" : ""} ago`;
    }
    return `${diffInSeconds} second${diffInSeconds !== 1 ? "s" : ""} ago`;
  } catch (error) {
    console.error("Error parsing date in timeAgo:", error);
    return "Date error";
  }
};

// Mapping from user-facing dropdown values to API query parameter values
const typeMapping = {
  "All type": "",
  "Full-time": "full_time",
  "Part-time": "part_time",
  Contract: "contract",
};

// Mapping from API response values to user-facing display values
// const typeDisplay = {
//   full_time: "Full-time",
//   part_time: "Part-time",
//   contract: "Contract",
// };

// --- Main Search Component ---
const SearchJobs = () => {
  // --- State Management ---
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All Location");
  const [selectedType, setSelectedType] = useState("All type");
  const [sortBy, setSortBy] = useState("Newest");

  // --- API Interaction ---
  const [triggerSearch, { data: jobs, isLoading, isError, error }] =
    useGetSearchJobsMutation();

  // --- Search Trigger Function ---
  const handleSearch = useCallback(async () => {
    // ... (handleSearch function remains the same)
    const payload = {
      text: searchQuery,
      location: selectedLocation === "All Location" ? "" : selectedLocation,
      type: typeMapping[selectedType] || "",
    };
    console.log("Triggering search with payload:", payload);
    try {
      const res = await triggerSearch(payload).unwrap();
      console.log(res);
      console.log("Search successful");
    } catch (err) {
      console.error("Search error caught:", err);
    }
  }, [searchQuery, selectedLocation, selectedType, triggerSearch]);

  // --- Initial Data Load ---
  useEffect(() => {
    // ... (initial useEffect remains the same)
    console.log("Component mounted. Performing initial search...");
    handleSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only on mount

  // --- Sorting Logic ---
  const sortedJobs = [...(jobs || [])].sort((a, b) => {
    // ... (sorting logic remains the same)
    try {
      const dateA = new Date(a?.created_at);
      const dateB = new Date(b?.created_at);
      if (isNaN(dateA.getTime()) || isNaN(dateB.getTime())) return 0;
      return sortBy === "Newest" ? dateB - dateA : dateA - dateB;
    } catch (e) {
      console.error("Date parsing error during sort:", e);
      return 0;
    }
  });

  return (
    <div className="flex h-full w-full flex-col items-start gap-6 bg-inherit px-2 py-6 md:gap-8 md:py-2">
      <EmployeeUpperLayout />
      {/* Header Section - Title and Date */}
      <div className="flex w-full flex-col justify-between gap-2 md:flex-row md:items-center md:gap-4">
        <h1 className="text-xl font-bold text-primary-10 md:text-2xl lg:text-3xl">
          {" "}
          {/* Adjusted text sizes */}
          Find Jobs That Match Your Skills
        </h1>
        <p className="text-xs text-neutral-40 md:text-sm">
          {" "}
          {/* Adjusted text sizes */}
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Search and Filters Component */}
      <FilterComponent
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        onSearch={handleSearch}
      />

      {/* Results Header - Showing count and Sort Dropdown */}
      <div className="flex w-full flex-col justify-between gap-3 md:flex-row md:items-center md:gap-4">
        <h2 className="text-base font-semibold text-primary-10 md:text-lg">
          {" "}
          {/* Adjusted text sizes */}
          Showing: {sortedJobs.length} Jobs
        </h2>
        {/* Error display */}
        {isError && (
          <p className="text-xs text-red-600 md:text-sm">
            {" "}
            {/* Adjusted text sizes */}
            Failed to load jobs:{" "}
            {error?.data?.message || error?.error || "Please try again."}
          </p>
        )}
        {/* Sorting Dropdown */}
        <DropDown
          selected={sortBy}
          setSelected={setSortBy}
          options={["Newest", "Oldest"]}
        />
      </div>

      {/* Loading State Indicator */}
      {isLoading && (
        <div className="flex w-full items-center justify-center py-10">
          <Loading />
          <p className="text-lg text-primary-10 animate-pulse duration-200">Loading jobs...</p>
          {/* Optional: Add a spinner icon here */}
        </div>
      )}

      {/* No Results Message */}
      {!isLoading && !isError && sortedJobs.length === 0 && (
        <div className="w-full rounded border border-neutral-200 bg-white p-6 text-center text-neutral-500 shadow-sm">
          {`No jobs found matching your criteria. Try adjusting your filters and
          click "Find Jobs"`}
        </div>
      )}

      {/* Jobs List Container */}
      {/* Use a key on the container that changes when filters change? No, render based on state */}
      {!isLoading && sortedJobs.length > 0 && (
        <div className="flex w-full flex-col gap-4 md:gap-5">
          {" "}
          {/* Adjusted gap */}
          {sortedJobs.map((job) => (
            <JobCard key={job?.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
};

// --- Job Card Component ---
const JobCard = ({ job }) => {
  const [triggerSaveJob, { data, isLoading: isSaving }] =
    useLazySaveEmployeeJobsQuery();
  const { data: appliedJobs } = useGetAppliedJobsQuery();
  const hasApplied = appliedJobs?.some((appliedJob) => appliedJob === job.id);
  console.log(appliedJobs);

  const isSaved = data?.saved || job?.saved || false;
  const handleSaveJob = async (id) => {
    try {
      const result = await triggerSaveJob(id).unwrap();
      console.log(result.saved);
      console.log("Job saved:", result.saved);
    } catch (err) {
      console.error("Failed to save job:", err);
    }
  };

  // ... (JobCard data processing remains the same)
  const companyName = job?.user?.company_name;
  const jobLocation = job?.location || "Location not specified";
  const jobDesc = job?.description || "No description provided.";
  const salary = job?.salary || "Salary not specified";

  // const displayType =
  //   typeDisplay[job?.type] || job?.type || "Type not specified";
  // const salaryMin = job?.salary_range_min;
  // const salaryMax = job?.salary_range_max;
  // let salaryDisplay = "Salary not specified";
  // if (
  //   typeof salaryMin === "number" &&
  //   typeof salaryMax === "number" &&
  //   salaryMin > 0 &&
  //   salaryMax > 0
  // ) {
  //   salaryDisplay = `N${salaryMin.toLocaleString()} - N${salaryMax.toLocaleString()}`;
  // } else if (typeof salaryMin === "number" && salaryMin > 0) {
  //   salaryDisplay = `From N${salaryMin.toLocaleString()}`;
  // } else if (typeof salaryMax === "number" && salaryMax > 0) {
  //   salaryDisplay = `Up to N${salaryMax.toLocaleString()}`;
  // }
  const applicants = job?.applicants_count ?? 0;

  const navigate = useNavigate();

  return (
    // Added slight padding adjustments if needed: p-4 md:p-6 (or p-[1.5rem] is fine)
    <div className="flex w-full flex-col gap-4 rounded-xl bg-white p-4 shadow-sm md:p-6">
      {/* Job Header: Title, Company, Location, Type */}
      {/* Adjusted gap, ensure items-start on smaller screens */}
      <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-start md:gap-4">
        <div className="flex-1">
          {/* Job Title - Allow wrapping */}
          <h3 className="text-lg font-semibold capitalize text-primary-10 md:text-xl">
            {" "}
            {/* Adjusted sizes */}
            {job?.title || "Job Title Missing"}
          </h3>
          {/* Company Name */}
          {companyName && (
            <div className="mt-1 flex items-center gap-2 text-sm text-neutral-500 md:mt-2 md:text-base">
              {" "}
              {/* Adjusted sizes/colors */}
              <img
                src={suitCase2icon}
                alt="company"
                className="h-4 w-4 flex-shrink-0 md:h-5 md:w-5"
              />
              <span>{companyName}</span>
            </div>
          )}

          {/* Location & Type Row - Adjusted sizes/colors */}
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-400 md:gap-x-4 md:text-sm">
            <span className="flex items-center gap-1">
              <img
                src={mapPinicon}
                alt="location"
                className="h-4 w-4 flex-shrink-0"
              />
              <span className="capitalize">{jobLocation}</span>
            </span>
            <span className="flex items-center gap-1">
              <img
                src={dotIcon}
                alt="dot"
                className="h-1.5 w-1.5 flex-shrink-0"
              />{" "}
              {/* Smaller dot */}
            </span>
            <span className="flex items-center gap-1">
              <img
                src={cock2icon}
                alt="type"
                className="h-4 w-4 flex-shrink-0"
              />
              <span> {`₦${salary.toLocaleString()}`}</span>
            </span>
          </div>
        </div>
        {/* Posted Date (Relative Time) */}
        <p className="mt-1 flex-shrink-0 whitespace-nowrap text-xs text-neutral-400 md:mt-0 md:pt-1">
          {" "}
          {/* Adjusted size/color */}
          {timeAgo(job?.created_at)}
        </p>
      </div>

      {/* Job Description */}
      <div className="flex h-auto w-full flex-col pt-2 md:gap-1">
        {" "}
        {/* Added top padding */}
        <h4 className="text-sm font-semibold text-neutral-600 md:text-base">
          {" "}
          {/* Adjusted size/color */}
          Description:
        </h4>
        {/* Added line-clamp for potentially long descriptions */}
        <p className="mt-1 line-clamp-3 text-sm text-neutral-500 md:mt-0">
          {" "}
          {/* Adjusted size/color */}
          {jobDesc}
        </p>
        {/* Optional: Add a "Read More" button here if description is clamped */}
      </div>

      {/* Job Footer: Salary, Applicants, Action Buttons */}
      {/* Adjusted gap */}
      <div className="flex flex-col justify-between gap-4 border-t border-neutral-100 pt-4 md:flex-row md:items-center">
        {/* Salary & Applicants - Adjusted sizes/colors */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md:gap-x-4">
          <p className="text-sm font-medium text-primary-10 md:text-base">
            {`₦${salary.toLocaleString()}`}/month
          </p>
          <img
            src={dotIcon}
            alt="dot"
            className="hidden h-1.5 w-1.5 flex-shrink-0 md:block"
          />{" "}
          {/* Smaller dot */}
          <p className="text-xs text-neutral-400 md:text-sm">
            Applicant : {applicants}
          </p>
        </div>
        {/* Apply & Save Buttons */}
        <div className="flex flex-col gap-2 md:flex-row">
          <Button
            onClick={() => {
              navigate(`/employee/jobs/${job?.id}`);
            }}
            disabled={hasApplied}
            className={`${hasApplied ? "cursor-not-allowed bg-neutral-40/50 text-white" : ""} outline-none ring-0`}
            // className="w-full flex-shrink-0 px-4 py-2 text-sm md:w-auto md:px-5 md:text-base"
          >
            {hasApplied ? "Applied" : "Apply Now"}
          </Button>
          <Button
            onClick={() => handleSaveJob(job?.id)}
            className="flex w-full items-center justify-center md:w-auto"
          >
            <Bookmark
              disabled={isSaving}
              className={`h-[1.25rem] w-[1.25rem] ${isSaved ? "text-yellow-400" : "text-white"}`}
            />
            <span className="ml-[0.5rem]">
              {isSaved ? "Unsave Job" : "Save for later"}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

// --- Dropdown Component ---
// Reusable dropdown for selecting options.
const DropDown = ({ selected, setSelected, options }) => {
  const [open, setOpen] = useState(false);

  return (
    // Removed fixed width, allow flex parent to control size
    // Added min-width for better appearance
    <div className="relative min-w-[10rem] sm:min-w-[12rem]">
      <button
        onClick={() => setOpen(!open)}
        // Adjusted padding and text size for responsiveness
        className="flex w-full items-center justify-between rounded border border-neutral-300 bg-white px-3 py-2 text-left text-sm focus:border-primary-40 focus:outline-none focus:ring-1 focus:ring-primary-40 md:py-2.5 md:text-base"
      >
        <span className="truncate pr-1">{selected}</span>
        <ChevronDown
          className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 md:h-5 md:w-5 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {/* Dropdown list appears when open */}
      {open && (
        <ul className="absolute z-20 mt-1 max-h-60 w-full overflow-y-auto rounded border border-neutral-300 bg-white shadow-lg">
          {options.map((option) => (
            <li
              key={option}
              // Adjusted padding and text size
              className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100 md:text-base"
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

// --- Filter Component ---
// Contains search input, filter dropdowns, and the explicit "Find Jobs" button.
const FilterComponent = ({
  searchQuery,
  setSearchQuery,
  selectedLocation,
  setSelectedLocation,
  selectedType,
  setSelectedType,
  onSearch,
}) => (
  // Main container: stacks vertically, aligns button below on mobile
  <div className="flex w-full flex-col items-stretch gap-4 md:gap-3">
    {/* Row for inputs and dropdowns: stacks vertically, row on medium+ */}
    <div className="flex w-full flex-col gap-3 md:flex-row md:gap-4">
      {/* Search Input: takes up remaining space */}
      <div className="relative flex-1">
        <input
          type="text"
          placeholder="Search Jobs or keyword..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          // Adjusted padding, added padding-left for icon space
          className="w-full rounded border border-neutral-300 p-2 pl-8 text-sm focus:border-primary-40 focus:outline-none focus:ring-1 focus:ring-primary-40 md:p-2.5 md:pl-9 md:text-base"
          onKeyDown={(e) => e.key === "Enter" && onSearch()}
        />
        {/* Added Search Icon inside input field */}
        <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400 md:left-3 md:h-5 md:w-5" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
        <DropDown
          selected={selectedLocation}
          setSelected={setSelectedLocation}
          options={[
            "Abia",
            "Adamawa",
            "Akwa Ibom",
            "Anambra",
            "Bauchi",
            "Bayelsa",
            "Benue",
            "Borno",
            "Cross River",
            "Delta",
            "Ebonyi",
            "Edo",
            "Ekiti",
            "Enugu",
            "Federal Capital Territory",
            "Gombe",
            "Imo",
            "Jigawa",
            "Kaduna",
            "Kano",
            "Katsina",
            "Kebbi",
            "Kogi",
            "Kwara",
            "Lagos",
            "Nasarawa",
            "Niger",
            "Ogun",
            "Ondo",
            "Osun",
            "Oyo",
            "Plateau",
            "Rivers",
            "Sokoto",
            "Taraba",
            "Yobe",
            "Zamfara",
          ]}
        />
        <DropDown
          selected={selectedType}
          setSelected={setSelectedType}
          options={Object.keys(typeMapping)}
        />
      </div>
      <div className="flex">
        <Button
          onClick={onSearch}
          // Adjusted padding/text size, added icon next to text
          className="flex w-full items-center justify-center gap-2 px-4 py-2 text-sm md:w-auto md:px-5 md:py-2.5 md:text-base"
        >
          <Search className="h-4 w-4 md:h-5 md:w-5" />
          <span>Find Jobs</span>
        </Button>
      </div>
    </div>

    {/* <div className="flex w-full justify-end">
      <Button
        onClick={onSearch}
        // Adjusted padding/text size, added icon next to text
        className="flex w-full items-center justify-center gap-2 px-4 py-2 text-sm md:w-auto md:px-5 md:py-2.5 md:text-base"
      >
        <Search className="h-4 w-4 md:h-5 md:w-5" />
        <span>Find Jobs</span>
      </Button>
    </div> */}
  </div>
);

// Export the main component
export default SearchJobs;
