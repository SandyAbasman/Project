import { useState, useEffect, useCallback } from "react";
import EmployeeUpperLayout from "../../../components/EmployeeUpperLayout";
import Loading from "../../../components/Loading";
import Button from "../../../components/Button";
import { useGetSearchJobsMutation } from "../../../redux/employeeSlice";
import { typeMapping } from "./constants";
import { SORT_OPTIONS } from "./constants";
import FilterComponent from "./FilterComponent";
import DropDown from "./DropDown";
import JobCard from "./JobCard";

const SEARCH_JOBS_PAGE_SIZE = 10;

const SearchJobs = () => {
  const [page, setPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All Location");
  const [selectedType, setSelectedType] = useState("All type");
  const [sortBy, setSortBy] = useState("Newest");

  const [triggerSearch, { data: jobsResponse, isLoading, isError, error }] =
    useGetSearchJobsMutation();

  const jobs = Array.isArray(jobsResponse)
    ? jobsResponse
    : (jobsResponse?.results ?? jobsResponse?.data ?? []);
  const totalCount =
    typeof jobsResponse?.count === "number"
      ? jobsResponse.count
      : typeof jobsResponse?.total === "number"
        ? jobsResponse.total
        : null;
  const totalPages =
    totalCount != null
      ? Math.max(1, Math.ceil(totalCount / SEARCH_JOBS_PAGE_SIZE))
      : null;
  const hasNextPage =
    totalPages != null ? page < totalPages - 1 : jobs.length >= SEARCH_JOBS_PAGE_SIZE;
  const hasPrevPage = page > 0;
  const showPagination = jobs.length > 0 && (hasNextPage || hasPrevPage);

  const handleSearch = useCallback(
    async (pageIndex = 0) => {
      const payload = {
        page: pageIndex,
        text: searchQuery,
        location: selectedLocation === "All Location" ? "" : selectedLocation,
        type: typeMapping[selectedType] || "",
      };
      try {
        await triggerSearch(payload).unwrap();
      } catch (err) {
        console.error("Search error caught:", err);
      }
    },
    [searchQuery, selectedLocation, selectedType, triggerSearch]
  );

  const onSearch = useCallback(() => {
    setPage(0);
    handleSearch(0);
  }, [handleSearch]);

  useEffect(() => {
    handleSearch(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goToPage = useCallback(
    (nextPage) => {
      setPage(nextPage);
      handleSearch(nextPage);
    },
    [handleSearch]
  );

  const sortedJobs = [...(jobs || [])].sort((a, b) => {
    try {
      const dateA = new Date(a?.created_at);
      const dateB = new Date(b?.created_at);
      if (Number.isNaN(dateA.getTime()) || Number.isNaN(dateB.getTime()))
        return 0;
      return sortBy === "Newest" ? dateB - dateA : dateA - dateB;
    } catch (e) {
      console.error("Date parsing error during sort:", e);
      return 0;
    }
  });

  return (
    <div className="flex h-full w-full flex-col items-start gap-6 bg-inherit px-2 py-6 md:gap-8 md:py-2">
      <EmployeeUpperLayout />
      <div className="flex w-full flex-col justify-between gap-2 md:flex-row md:items-center md:gap-4">
        <h1 className="text-xl font-bold text-primary-10 md:text-2xl lg:text-3xl">
          Find Jobs That Match Your Skills
        </h1>
        <p className="text-xs text-neutral-40 md:text-sm">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      <FilterComponent
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        onSearch={onSearch}
      />

      <div className="flex w-full flex-col justify-between gap-3 md:flex-row md:items-center md:gap-4">
        <h2 className="text-base font-semibold text-primary-10 md:text-lg">
          Showing: {sortedJobs.length} Jobs
        </h2>
        {isError && (
          <p className="text-xs text-red-600 md:text-sm">
            Failed to load jobs:{" "}
            {error?.data?.message || error?.error || "Please try again."}
          </p>
        )}
        <DropDown
          selected={sortBy}
          setSelected={setSortBy}
          options={SORT_OPTIONS}
        />
      </div>

      {isLoading && (
        <div className="flex w-full flex-col items-center justify-center gap-2 py-10">
          <Loading />
          <p className="text-lg text-primary-10 animate-pulse duration-200">
            Loading jobs...
          </p>
        </div>
      )}

      {!isLoading && !isError && sortedJobs.length === 0 && (
        <div className="w-full rounded border border-neutral-200 bg-white p-6 text-center text-neutral-500 shadow-sm">
          No jobs found matching your criteria. Try adjusting your filters and
          click &quot;Find Jobs&quot;
        </div>
      )}

      {!isLoading && sortedJobs.length > 0 && (
        <>
          <div className="flex w-full flex-col gap-4 md:gap-5">
            {sortedJobs.map((job) => (
              <JobCard key={job?.id} job={job} />
            ))}
          </div>
          {showPagination && (
            <div className="mt-4 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
              <Button
                type="button"
                disabled={!hasPrevPage}
                onClick={() => goToPage(Math.max(0, page - 1))}
                className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:opacity-50"
              >
                Previous
              </Button>
              <span className="font-inter text-Regular-Body-Small text-neutral-40">
                Page {page + 1}
                {totalPages != null ? ` of ${totalPages}` : ""}
              </span>
              <Button
                type="button"
                disabled={!hasNextPage}
                onClick={() => goToPage(page + 1)}
                className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:opacity-50"
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SearchJobs;
