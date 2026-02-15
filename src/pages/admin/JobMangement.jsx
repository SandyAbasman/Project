import { ChevronDown, ChevronUp, Mail, Phone, X } from "lucide-react";
import Button from "../../components/Button";
import PageTitle from "../../components/PageTitle";
import { useState, useEffect } from "react";
import SuccessModal from "../employer/SuccessModal";
import {
  useGetJobApplicantsMutation,
  useGetAllAdminJobsMutation,
  useUpdateApplicationMutation,
  useGetExportMutation,
} from "../../redux/adminSlice";
import Loading from "../../components/Loading";
import { formatDate } from "../../utils/date-formatter";
import { toast } from "react-toastify";
import AdminUpperLayout from "../../components/AdminUpperLayout";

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

  const defaultStatus = "active";

  useEffect(() => {
    const fetchJobs = async () => {
      setIsLoading(true);
      try {
        const response = await getAllAdminJobs({
          page,
          status: defaultStatus,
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

      // Second export - Applications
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

const JobRow = ({ job, isOpen, onClick, candidates }) => {
  const shortTitle = job.title.split(" ").slice(0, 3).join(" ");

  return (
    <div className="w-full border-gray-200">
      <table className="h-auto w-full">
        <tbody>
          <tr className="h-auto w-full border-b text-Medium-Body-Small text-[#777] sm:text-Medium-Body-Medium">
            <td className="w-2/5 pl-2 text-start sm:w-1/4 sm:pl-4 md:w-1/5">
              <div className="flex items-center gap-3">
                <img
                  src={job.user?.photo || "/no_photo.jpg"}
                  className="hidden h-[2.75rem] w-[2.75rem] rounded-[6.25rem] sm:block"
                  alt="Company logo"
                />
                <div className="flex flex-col gap-1">
                  <h3 className="text-Medium-Title-Small text-primary-10 sm:text-Medium-Title-Medium">
                    {job.user?.company_name || "N/A"}
                  </h3>
                  <p className="flex flex-col gap-1 text-Regular-Body-Small text-neutral-40 sm:text-Regular-Body-Medium">
                    <span>{job.user?.email || "N/A"}</span>
                    <span className="">
                      {job?.salary
                        ? `₦${job.salary.toLocaleString() || "---"}/Month`
                        : "N/A"}
                    </span>
                  </p>
                </div>
              </div>
            </td>
            <td className="w-1/4 text-center text-Regular-Body-Small capitalize sm:w-1/6 sm:text-Regular-Body-Medium">
              {job.status || "N/A"}
            </td>
            <td className="hidden text-center text-Regular-Body-Small sm:table-cell sm:w-1/6 sm:text-Regular-Body-Medium">
              <span className="rounded-[6.25rem] text-center text-Medium-Body-Small">
                {shortTitle || "N/A"}
              </span>
            </td>
            <td className="hidden text-center sm:table-cell sm:w-1/6">
              {job.applicants_count || 0}
            </td>
            <td className="hidden text-center sm:table-cell sm:w-1/5">
              {job.created_at ? formatDate(job.created_at) : "N/A"}
            </td>
            <td className="w-1/4 text-center sm:w-1/6">
              <span
                onClick={onClick}
                className="flex h-auto w-full cursor-pointer justify-center"
              >
                {isOpen ? <ChevronUp /> : <ChevronDown />}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
      {isOpen && <CandidateTable candidates={candidates} />}
    </div>
  );
};

const CandidateTable = ({ candidates }) => {
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  return (
    <div className="relative mt-6 w-full border-gray-200 px-4">
      <table className="h-auto w-full">
        <tbody>
          <tr className="h-auto w-full bg-white text-Semi-bold-Title-Small text-[#5F5F5F]">
            <th className="w-1/2 py-4 pl-4 text-start sm:md:w-1/3 md:w-1/5">
              CANDIDATES
            </th>
            <th className="hidden text-center sm:table-cell sm:w-1/6">
              STATUS
            </th>
            <th className="hidden text-center sm:table-cell sm:w-1/6">
              DATE APPLIED
            </th>
            <th className="w-1/2 text-center sm:md:w-1/3 md:w-1/5">
              ACTIONS
            </th>
          </tr>
          {candidates.map((candidate) => {
            const shortTitle = candidate.user?.email
              .split(" ")
              .slice(0, 3)
              .join(" ");
            return (
              <tr
                key={candidate.id}
                className="h-auto w-full border-b text-Medium-Body-Small text-[#777]"
              >
                <td className="w-1/2 py-4 pl-4 text-start sm:md:w-1/3 md:w-1/5">
                  <div className="flex items-center gap-3">
                    <img
                      src={candidate.user?.photo || "/no_photo.jpg"}
                      className="hidden h-11 w-11 rounded-[6.25rem] sm:block"
                      alt="Candidate"
                    />
                    <div className="flex flex-col gap-1">
                      <h3 className="text-Medium-Title-Small text-primary-10">
                        {candidate.user?.name || "N/A"}
                      </h3>
                      <p className="flex flex-row text-Regular-Body-Small text-neutral-40">
                        {shortTitle || "N/A"}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="hidden text-center sm:table-cell sm:w-1/6">
                  {candidate.status || "N/A"}
                </td>
                <td className="hidden text-center sm:table-cell sm:w-1/6">
                  <span className="rounded-full px-4 py-2 text-sm font-semibold">
                    {candidate.created_at
                      ? new Date(candidate.created_at).toLocaleDateString()
                      : "N/A"}
                  </span>
                </td>
                <td className="w-1/2  text-center sm:md:w-1/3 md:w-1/5">
                  <button
                    onClick={() => setSelectedCandidate(candidate)}
                    className="w-24 text-nowrap rounded-full bg-primary-40 py-1.5 text-white sm:w-36"
                  >
                    View Profile
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
        {selectedCandidate && (
          <ViewProfileModel
            candidate={selectedCandidate}
            setViewProfile={() => setSelectedCandidate(null)}
          />
        )}
      </table>
    </div>
  );
};

const ViewProfileModel = ({ candidate, setViewProfile }) => {
  const [sheduleInterview, setSheduleInterview] = useState(false);
  const [success, setSuccess] = useState(false);
  const [updateApplication] = useUpdateApplicationMutation();

  // const shortTitle = candidate?.user.title.split(" ").slice(0, 3).join(" ");

  const handleScheduleInterview = async (data) => {
    const { date, time, interviewType, interviewLink, message } = data;
    const interviewDate = new Date(`${date}T${time}:00`).toISOString();
    try {
      const res = await updateApplication({
        application_id: candidate.id,
        status: "shortlisted",
        interview_date: interviewDate,
        interview_link: interviewType === "virtual" ? interviewLink : "",
        message,
      }).unwrap();

      toast.success(`${res.status}`);

      setSheduleInterview(false);
      setSuccess(true);
    } catch (error) {
      toast.error(`${error.detail}`);
      console.log(error.message);
    }
  };

  const handleHire = async () => {
    try {
      const res = await updateApplication({
        application_id: candidate.id,
        status: "hired",
        message: "Candidate hired!",
      }).unwrap();
      window.location.reload();
      toast.success(`${res.message}`);
    } catch (error) {
      toast.error(`${error.detail}`);
      console.log();
    }
  };

  const handleReject = async () => {
    try {
      const res = await updateApplication({
        application_id: candidate.id,
        status: "rejected",
        message: "Candidate rejected .",
      }).unwrap();
      window.location.reload();
      toast.success(`${res.message}`);
    } catch (error) {
      toast.error(`${error.detail}`);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/50 md:hidden"
        onClick={() => setViewProfile(false)}
      ></div>

      <div className="fixed left-1/2 top-1/2 z-50 w-[95%] -translate-x-1/2 -translate-y-1/2 transform gap-[1.5rem] rounded-[1rem] bg-primary-30 p-[1.5rem] md:absolute md:left-auto md:right-14 md:top-28 md:w-[27.625rem] md:transform-none md:gap-[0rem]">
        <div className="mb-[1.5rem] flex w-full items-center justify-between border-b border-b-primary-40 pb-[1.5rem] text-white md:mb-0">
          <h3 className="text-Semi-bold-Title-Medium text-white">
            Application Details
          </h3>
          <X className="cursor-pointer" onClick={() => setViewProfile(false)} />
        </div>
        <div className="mt-4 flex flex-col items-start gap-[1.5rem] self-stretch rounded-[0.5rem]">
          <div className="flex items-center gap-3">
            <img
              src={candidate.user?.photo || "/no_photo.jpg"}
              className="h-11 w-11 rounded-[6.25rem] sm:block"
              alt="Candidate"
            />

            <div className="flex flex-col gap-[0.5rem]">
              <h3 className="text-Medium-Title-Small text-primary-100">
                {candidate?.user.name}
              </h3>
              <p className="flex flex-row text-Regular-Body-Small text-neutral-80">
                {candidate.user.email}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-[1rem] self-stretch">
            <h3 className="text-Medium-Body-Large text-neutral-80">
              Contact Information
            </h3>
            <p className="flex gap-[0.5rem] text-Regular-Body-Large text-white">
              <Mail className="h-[1.25rem] w-[1.25rem]" />{" "}
              {candidate.user?.email || "N/A"}
            </p>
            <p className="flex gap-[0.5rem] text-Regular-Body-Large text-white">
              <Phone className="h-[1.25rem] w-[1.25rem]" />{" "}
              {candidate.user?.phone || "N/A"}
            </p>
          </div>
          <div className="flex h-auto w-full flex-row items-center justify-between gap-[1rem] md:flex-nowrap">
            <button
              onClick={() => setSheduleInterview(true)}
              className="w-[8.875rem] text-nowrap rounded-full bg-white px-[0.5rem] py-1.5 text-Medium-Body-Small text-primary-40 sm:w-36"
            >
              Schedule Interview
            </button>
            <button
              onClick={handleHire}
              className="w-[8.875rem] text-nowrap rounded-full bg-primary-40 px-[0.5rem] py-1.5 text-Medium-Body-Small text-white sm:w-36"
            >
              Hire
            </button>
            <button
              onClick={handleReject}
              className="w-[8.875rem] text-nowrap rounded-full bg-white px-[0.5rem] py-1.5 text-Medium-Body-Small text-primary-40 sm:w-36"
            >
              Reject
            </button>
          </div>
        </div>
      </div>
      {sheduleInterview && (
        <InterviewInviteModal
          setSuccess={setSuccess}
          setSheduleInterview={setSheduleInterview}
          candidate={candidate}
          onScheduleInterview={handleScheduleInterview}
        />
      )}
      {success && (
        <SuccessModal
          setSuccess={setSuccess}
          onClose={() => {
            setSuccess(false);
            window.location.reload();
          }}
          description="Candidate has been invited to an interview successfully"
        />
      )}
    </>
  );
};

const InterviewInviteModal = ({
  candidate,
  setSheduleInterview,
  // setSuccess,
  onScheduleInterview,
}) => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [interviewType, setInterviewType] = useState("virtual");
  const [interviewLink, setInterviewLink] = useState("");
  const [message, setMessage] = useState(
    `Hello!\n\nI'd like to invite you for an interview for the position of ${candidate?.job?.title}.`,
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const interviewData = {
      date,
      time,
      interviewType,
      interviewLink,
      message,
    };
    onScheduleInterview(interviewData);
  };

  // console.log(candidate);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="h-auto w-[98%] rounded-[1rem] border border-[#757575] bg-primary-20 p-[1rem] md:ml-[10rem] md:w-[46.625rem] md:p-[2rem] max-h-[95vh] overflow-y-scroll scrollbar-hide">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-Semi-bold-Headline-Small text-white">
            Invite to interview
          </h2>
          <button
            onClick={() => setSheduleInterview(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="cursor-pointer text-white" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <img
            src={candidate?.user?.photo || "/no_photo.jpg"}
            className="h-11 w-11 rounded-[6.25rem] sm:block"
            alt="Candidate"
          />
          <div className="flex flex-col gap-[0.25rem]">
            <h3 className="text-Medium-Title-Large text-primary-100">
              {candidate?.user.name}
            </h3>
            <p className="flex flex-row text-Regular-Body-Medium text-neutral-80">
              {candidate.user.email}
            </p>
          </div>
        </div>

        <div className="my-2 border-b-[0.1px] border-primary-50 md:my-4" />

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col md:mb-2">
            <div>
              <label className="block text-Medium-Body-Large text-white md:mb-2">
                Message
              </label>
              <textarea
                className="calendar-white h-20 w-full rounded-[0.5rem] border border-primary-50 bg-inherit bg-white p-[1rem] text-neutral-40 md:h-32"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="flex flex-col md:mb-2">
              <div className="flex w-full flex-col items-center justify-between gap-[0.5rem] md:flex-row">
                <div className="flex w-full flex-col md:w-1/3 md:gap-[0.5rem] md:py-[2rem]">
                  <label className="text-Medium-Body-Large text-white">
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="calendar-white w-full rounded-[0.5rem] border border-primary-50 bg-inherit bg-white p-[0.5rem] text-neutral-40 md:p-[1rem]"
                  />
                </div>
                <div className="flex w-full flex-col md:w-1/3 md:gap-[0.5rem] md:py-[2rem]">
                  <label className="text-Medium-Body-Large text-white">
                    Time
                  </label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="calendar-white w-full rounded-[0.5rem] border border-primary-50 bg-inherit bg-white p-[0.5rem] text-neutral-40 md:p-[1rem]"
                  />
                </div>
                <div className="flex w-full flex-col md:w-1/3 md:gap-[0.5rem] md:py-[2rem]">
                  <label className="text-Medium-Body-Large text-white">
                    Interview Type
                  </label>
                  <select
                    value={interviewType}
                    onChange={(e) => setInterviewType(e.target.value)}
                    className="select-arrow calendar-white w-full rounded-[0.5rem] border border-primary-50 bg-inherit bg-white p-[0.5rem] text-neutral-40 md:p-[1rem]"
                  >
                    <option value="virtual">
                      <span className="text-black/50">Virtual</span>
                    </option>
                    <option value="onsite">
                      <span className="text-black/50">Onsite</span>
                    </option>
                  </select>
                </div>
              </div>
              {interviewType === "virtual" && (
                <div className="my-1 flex flex-col gap-[0.5rem]">
                  <label className="text-Medium-Body-Large text-white">
                    Interview Link
                  </label>
                  <input
                    type="text"
                    value={interviewLink}
                    onChange={(e) => setInterviewLink(e.target.value)}
                    placeholder="Interview Link"
                    className="calendar-white w-full rounded-[0.5rem] border border-primary-50 bg-inherit bg-white p-[0.5rem] text-neutral-40 md:p-[1rem]"
                  />
                </div>
              )}
            </div>
          </div>
          <div className="my-4 flex justify-end">
            <Button type="submit">Schedule Interview</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobManagement;
