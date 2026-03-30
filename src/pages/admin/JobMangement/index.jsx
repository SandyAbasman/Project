import { useState, useEffect } from "react";
import { Link } from "react-router";
import Button from "../../../components/Button";
import PageTitle from "../../../components/PageTitle";
import Loading from "../../../components/Loading";
import AdminUpperLayout from "../../../components/AdminUpperLayout";
import { toast } from "react-toastify";
import {
  useGetJobApplicantsMutation,
  useGetAllAdminJobsMutation,
  useGetExportMutation,
} from "../../../redux/adminSlice";
import {
  JOB_MANAGEMENT_PAGE_SIZE,
} from "./constants";
import JobRow from "./JobRow";
import { AdminEmptyState } from "../../../components/admin-empty-state";

function normalizeJobsResponse(response) {
  const list = Array.isArray(response)
    ? response
    : Array.isArray(response?.results)
      ? response.results
      : Array.isArray(response?.data)
        ? response.data
        : [];
  const totalCount =
    typeof response?.count === "number"
      ? response.count
      : typeof response?.total === "number"
        ? response.total
        : null;
  return { list, totalCount };
}

const JobManagement = () => {
  const [page, setPage] = useState(0);
  const [jobs, setJobs] = useState([]);
  const [jobsTotalCount, setJobsTotalCount] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [isFetchingCandidates, setIsFetchingCandidates] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [getAllAdminJobs] = useGetAllAdminJobsMutation();
  const [getJobApplicants] = useGetJobApplicantsMutation();
  const [getExport] = useGetExportMutation();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await getAllAdminJobs({
          page,
        }).unwrap();
        const { list, totalCount } = normalizeJobsResponse(response);
        setJobs(list);
        setJobsTotalCount(totalCount);
      } catch (error) {
        console.error("Error fetching jobs:", error);
        setJobs([]);
        setJobsTotalCount(null);
      } finally {
        setIsInitialLoad(false);
      }
    };
    fetchJobs();
  }, [getAllAdminJobs, page]);

  useEffect(() => {
    setSelectedJob(null);
    setCandidates([]);
  }, [page]);

  const filteredJobs = jobs.filter(
    (job) => job.user !== null && job.payment_complete === true
  );
  const totalPages =
    jobsTotalCount != null
      ? Math.max(1, Math.ceil(jobsTotalCount / JOB_MANAGEMENT_PAGE_SIZE))
      : null;
  /** Use raw page length so “Next” still works when this page has no payment-complete rows. */
  const hasNext =
    totalPages != null
      ? page < totalPages - 1
      : jobs.length >= JOB_MANAGEMENT_PAGE_SIZE;
  const hasPrev = page > 0;
  const showPagination = hasNext || hasPrev;

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const jobResponse = await getExport({ type: "job" }).unwrap();
      const jobLink = document.createElement("a");
      jobLink.href = jobResponse;
      jobLink.setAttribute("download", "jobs.csv");
      document.body.appendChild(jobLink);
      jobLink.click();
      document.body.removeChild(jobLink);
      window.URL.revokeObjectURL(jobResponse);

      const applicationResponse = await getExport({
        type: "application",
      }).unwrap();
      const applicationLink = document.createElement("a");
      applicationLink.href = applicationResponse;
      applicationLink.setAttribute("download", "applications.csv");
      document.body.appendChild(applicationLink);
      applicationLink.click();
      document.body.removeChild(applicationLink);
      window.URL.revokeObjectURL(applicationResponse);

      toast.success("Data exported successfully!");
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Failed to export data");
    } finally {
      setIsExporting(false);
    }
  };

  const fetchCandidates = async (jobId) => {
    setIsFetchingCandidates(true);
    try {
      const response = await getJobApplicants({ job_id: jobId, page }).unwrap();
      setCandidates(response || []);
      if (response.length === 0) {
        toast.error("No candidates found for this job.");
      }
    } catch (error) {
      console.error("Error fetching candidates:", error);
    }
    setIsFetchingCandidates(false);
  };

  const handleJobClick = (job) => {
    if (selectedJob?.id === job.id) {
      setSelectedJob(null);
    } else {
      setSelectedJob(job);
      fetchCandidates(job.id);
    }
  };

  if (isInitialLoad) {
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <AdminUpperLayout />
      <PageTitle
        subTitle="Receive and manage applications posted by talent seekers with ease"
        tittle="All Applications"
      >
        <Button className="flex" onClick={handleExport} disabled={isExporting}>
          {isExporting ? "Exporting..." : "Export Data"}
        </Button>
      </PageTitle>
      <div
        id="manage-applications"
        className="flex h-auto w-full scroll-mt-24 flex-col gap-2 self-stretch rounded-[2rem] border border-neutral-95 bg-white px-4 py-5 shadow-sm md:gap-3 md:px-6 md:py-6"
      >
        <div className="flex w-full items-center justify-between self-stretch border-b border-neutral-95 py-2">
          <h2 className="font-inter text-[1.5rem] font-semibold not-italic leading-[2rem] text-neutral-20">
            Manage Applications
          </h2>
          <Link
            to="/admin/jobmanagement#manage-applications-table"
            className="shrink-0 text-Regular-Body-Large tracking-wide text-primary-40 hover:underline"
          >
            View All
          </Link>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="w-full px-2 py-6 sm:px-4">
            <AdminEmptyState
              hideTitle
              img="/images/emptyJob.svg"
              description={
                jobs.length === 0
                  ? "No applications to show yet. Jobs with completed employer payment will appear here for candidate review."
                  : "No jobs on this page match the payment-complete filter. Try another page or check back later."
              }
            />
          </div>
        ) : (
          <>
            <div
              id="manage-applications-table"
              className="w-full max-md:overflow-x-visible md:overflow-x-auto"
            >
              {/* Table header — desktop Figma 1442:27122; mobile Figma 1442:30428 */}
              <table className="h-auto w-full min-w-0 table-fixed sm:min-w-[640px] md:min-w-[834px]">
                <thead className="w-full bg-primary-90">
                  <tr className="font-inter text-Semi-bold-Body-Large not-italic text-neutral-30">
                    <th className="w-2/5 py-4 pl-2 pr-2.5 text-start align-middle whitespace-nowrap sm:pl-4 md:w-[230px]">
                      COMPANIES
                    </th>
                    <th className="w-1/4 px-2.5 py-4 text-center align-middle whitespace-nowrap md:w-[124px]">
                      STATUS
                    </th>
                    <th className="hidden px-2.5 py-4 text-center align-middle whitespace-nowrap md:table-cell md:w-[116px]">
                      POSITION
                    </th>
                    <th className="hidden px-2.5 py-4 text-center align-middle whitespace-nowrap md:table-cell md:w-[131px]">
                      APPLICATIONS
                    </th>
                    <th className="hidden px-2.5 py-4 text-center align-middle whitespace-nowrap md:table-cell md:w-[123px]">
                      SUBMITTED
                    </th>
                    <th className="w-1/4 px-2.5 py-4 text-center align-middle whitespace-nowrap md:w-[110px]">
                      ACTIONS
                    </th>
                  </tr>
                </thead>
              </table>
            </div>

            {filteredJobs.map((job) => (
              <JobRow
                key={job.id}
                job={job}
                isOpen={selectedJob?.id === job.id}
                onClick={() => handleJobClick(job)}
                candidates={selectedJob?.id === job.id ? candidates : []}
                isLoadingCandidates={
                  selectedJob?.id === job.id && isFetchingCandidates
                }
              />
            ))}
          </>
        )}

        {showPagination ? (
          <div className="mt-4 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
            <Button
              type="button"
              disabled={!hasPrev}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              variant="outline"
            >
              Previous
            </Button>
            <span className="font-inter text-Regular-Body-Small text-neutral-40">
              Page {page + 1}
              {totalPages != null ? ` of ${totalPages}` : ""}
            </span>
            <Button
              type="button"
              disabled={!hasNext}
              onClick={() => setPage((p) => p + 1)}
              variant="outline"
            >
              Next
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default JobManagement;
