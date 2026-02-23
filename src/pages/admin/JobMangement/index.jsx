import { useState, useEffect } from "react";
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
import { DEFAULT_JOB_STATUS } from "./constants";
import JobRow from "./JobRow";

const JobManagement = () => {
  const [page] = useState(0);
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [getAllAdminJobs] = useGetAllAdminJobsMutation();
  const [getJobApplicants] = useGetJobApplicantsMutation();
  const [getExport] = useGetExportMutation();

  useEffect(() => {
    const fetchJobs = async () => {
      setIsLoading(true);
      try {
        const response = await getAllAdminJobs({
          page,
          status: DEFAULT_JOB_STATUS,
        }).unwrap();
        setJobs(response || []);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
      setIsLoading(false);
    };
    fetchJobs();
  }, [getAllAdminJobs, page]);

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
    setIsLoading(true);
    try {
      const response = await getJobApplicants({ job_id: jobId, page }).unwrap();
      setCandidates(response || []);
      if (response.length === 0) {
        toast.error("No candidates found for this job.");
      }
    } catch (error) {
      console.error("Error fetching candidates:", error);
    }
    setIsLoading(false);
  };

  const handleJobClick = (job) => {
    if (selectedJob?.id === job.id) {
      setSelectedJob(null);
    } else {
      setSelectedJob(job);
      fetchCandidates(job.id);
    }
  };

  if (isLoading) {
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
      <div className="flex h-auto w-full flex-col items-start gap-[1rem] self-stretch rounded-[1rem] bg-white py-[1rem] md:px-[1rem]">
        <div className="flex h-auto w-full flex-row items-center justify-between self-stretch px-[1rem]">
          <h2 className="text-Medium-Title-Medium text-neutral-20">
            Manage Applications
          </h2>
        </div>

        <div className="w-full">
          <table className="h-auto w-full ">
            <thead className="w-full">
              <tr className="h-auto w-full bg-[#DDE7C7] text-Semi-bold-Title-Medium text-[#5F5F5F] overflow-x-scroll">
                <th className="w-2/5 py-4 pl-2 text-start sm:w-1/4 sm:pl-4 md:w-1/5">
                  COMPANIES
                </th>
                <th className="w-1/4 text-center sm:w-1/6">STATUS</th>
                <th className="hidden text-center sm:table-cell sm:w-1/6">
                  POSITION
                </th>
                <th className="hidden text-center sm:table-cell sm:w-1/6">
                  APPLICATIONS
                </th>
                <th className="hidden text-center sm:table-cell sm:w-1/5">
                  SUBMITTED
                </th>
                <th className="w-1/4 text-center sm:w-1/6">ACTIONS</th>
              </tr>
            </thead>
          </table>
        </div>

        {jobs
          .filter((job) => job.user !== null)
          .map((job) => (
            <JobRow
              key={job.id}
              job={job}
              isOpen={selectedJob?.id === job.id}
              onClick={() => handleJobClick(job)}
              candidates={selectedJob?.id === job.id ? candidates : []}
            />
          ))}
      </div>
    </div>
  );
};

export default JobManagement;
