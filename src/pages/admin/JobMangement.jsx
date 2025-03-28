import { ChevronDown, ChevronUp, Mail, Phone, X } from "lucide-react";
import Button from "../../components/Button";
import PageTitle from "../../components/PageTitle";
import { useState } from "react";
import SuccessModal from "../employer/SuccessModal";
import Search from "../../components/Search";

// Mock data structure
const mockJobs = [
  {
    id: 1,
    company: {
      name: "Buildpro",
      email: "work@buildpro.com",
      logo: "/images/avatar.svg",
    },
    status: "Under Review",
    position: "Architect",
    applications: 8,
    submitted: "2024-03-15",
    candidates: [
      {
        id: 101,
        name: "John Smith",
        photo: "/images/candidatephoto.svg",
        position: "Architect",
        salary: "N300,000/Month",
        status: "Interview",
        dateApplied: "18/11/2024",
        contact: {
          email: "johnsmith@gmail.com",
          phone: "+234 708 000 0000",
        },
      },
      // Add more candidates as needed
    ],
  },
  {
    id: 2,
    company: {
      name: "TechCorp",
      email: "hr@techcorp.com",
      logo: "/images/avatar.svg",
    },
    status: "New",
    position: "Software Engineer",
    applications: 5,
    submitted: "2024-03-16",
    candidates: [
      {
        id: 102,
        name: "Sarah Johnson",
        photo: "/images/candidatephoto.svg",
        position: "Senior Developer",
        salary: "N450,000/Month",
        status: "Screening",
        dateApplied: "19/11/2024",
        contact: {
          email: "sarah.j@example.com",
          phone: "+234 708 111 1111",
        },
      },
    ],
  },
  {
    id: 2,
    company: {
      name: "TechCorp",
      email: "hr@techcorp.com",
      logo: "/images/avatar.svg",
    },
    status: "New",
    position: "Software Engineer",
    applications: 5,
    submitted: "2024-03-16",
    candidates: [
      {
        id: 102,
        name: "Sarah Johnson",
        photo: "/images/candidatephoto.svg",
        position: "Senior Developer",
        salary: "N450,000/Month",
        status: "Screening",
        dateApplied: "19/11/2024",
        contact: {
          email: "sarah.j@example.com",
          phone: "+234 708 111 1111",
        },
      },
    ],
  },
];

const JobMangement = () => {
  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <div className="hidden h-auto w-full flex-col items-start justify-between self-stretch bg-white p-[1rem] md:flex md:flex-row md:items-center">
        {/* Search bar */}
        <div className="lg:w-2/3">
          <Search />
        </div>

        <div className="mt-4 flex h-auto flex-col items-center justify-center gap-[1.5rem] md:mt-0 md:flex-row md:justify-end lg:w-1/3">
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

      <PageTitle
        subTitle="Receive and manage applications posted by talents seekers with ease"
        tittle="All Applications"
      >
        <Button className="flex">Export Data</Button>
      </PageTitle>

      <div className="flex h-auto w-full flex-col items-start gap-[1rem] self-stretch rounded-[1rem] bg-white py-[1rem] md:px-[1rem]">
        <div className="flex h-auto w-full flex-row items-center justify-between self-stretch px-[1rem]">
          <h2 className="text-Medium-Title-Medium text-neutral-20">
            Manage Applications
          </h2>
          <p className="text-center text-Regular-Body-Large text-primary-40 hover:underline hover:opacity-80">
            View All
          </p>
        </div>

        {/* Table head */}
        <div className="w-full">
          <table className="h-auto w-full">
            <thead className="w-full">
              <tr className="h-auto w-full bg-[#DDE7C7] text-Semi-bold-Title-Medium text-[#5F5F5F]">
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

        {/* Job Rows - Mapped from mock data */}
        {mockJobs.map((job) => (
          <JobRow key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
};

const JobRow = ({ job }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full border-gray-200">
      <table className="h-auto w-full">
        <tbody>
          <tr className="h-auto w-full border-b text-Medium-Body-Small text-[#777] sm:text-Medium-Body-Medium">
            <td className="w-2/5 pl-2 text-start sm:w-1/4 sm:pl-4 md:w-1/5">
              <div className="flex items-center gap-3">
                <img
                  src={job.company.logo}
                  className="hidden h-[2.75rem] w-[2.75rem] sm:block"
                />
                <div className="flex flex-col gap-1">
                  <h3 className="text-Medium-Title-Small text-primary-10 sm:text-Medium-Title-Medium">
                    {job.company.name}
                  </h3>
                  <p className="text-Regular-Body-Small text-neutral-40 sm:text-Regular-Body-Medium">
                    {job.company.email}
                  </p>
                </div>
              </div>
            </td>
            <td className="w-1/4 text-center text-Regular-Body-Small sm:w-1/6 sm:text-Regular-Body-Medium">
              {job.status}
            </td>
            <td className="hidden text-center text-Regular-Body-Small sm:table-cell sm:w-1/6 sm:text-Regular-Body-Medium">
              <span className="rounded-[6.25rem] text-center text-Medium-Body-Small">
                {job.position}
              </span>
            </td>
            <td className="hidden text-center sm:table-cell sm:w-1/6">
              {job.applications}
            </td>
            <td className="hidden text-center sm:table-cell sm:w-1/5">
              {job.submitted}
            </td>
            <td className="w-1/4 text-center sm:w-1/6">
              <span
                onClick={() => setIsOpen(!isOpen)}
                className="flex h-auto w-full cursor-pointer justify-center"
              >
                {isOpen ? <ChevronUp /> : <ChevronDown />}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
      {isOpen && <CandidateTable candidates={job.candidates} />}
    </div>
  );
};

const CandidateTable = ({ candidates }) => {
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  return (
    <div className="relative w-full border-gray-200 px-4">
      <table className="h-auto w-full">
        <tbody>
          <tr className="h-auto w-full bg-white text-Semi-bold-Title-Small text-[#5F5F5F]">
            <th className="w-1/2 py-4 pl-4 text-start sm:w-1/3 md:w-1/5">
              CANDIDATES
            </th>
            <th className="hidden text-center sm:table-cell sm:w-1/6">
              STATUS
            </th>
            <th className="hidden text-center sm:table-cell sm:w-1/6">
              DATE APPLIED
            </th>
            <th className="w-1/2 text-center sm:w-1/3 md:w-1/5">ACTIONS</th>
          </tr>
          {candidates.map((candidate) => (
            <tr
              key={candidate.id}
              className="h-auto w-full border-b text-Medium-Body-Small text-[#777]"
            >
              <td className="w-1/2 py-4 pl-4 text-start sm:w-1/3 md:w-1/5">
                <div className="flex items-center gap-3">
                  <img
                    src={candidate.photo}
                    className="hidden h-11 w-11 sm:block"
                  />
                  <div className="flex flex-col gap-1">
                    <h3 className="text-Medium-Title-Small text-primary-10">
                      {candidate.name}
                    </h3>
                    <p className="flex flex-row text-Regular-Body-Small text-neutral-40">
                      {candidate.position}{" "}
                      <span className="mx-1 border-l border-neutral-40 px-1">
                        {candidate.salary}
                      </span>
                    </p>
                  </div>
                </div>
              </td>
              <td className="hidden text-center  sm:table-cell sm:w-1/6">
                {candidate.status}
              </td>
              <td className="hidden text-center sm:table-cell sm:w-1/6">
                <span className="rounded-full px-4 py-2 text-sm font-semibold">
                  {candidate.dateApplied}
                </span>
              </td>
              <td className="w-1/2 text-center sm:w-1/3 md:w-1/5">
                <button
                  onClick={() => setSelectedCandidate(candidate)}
                  className="w-24 text-nowrap rounded-full bg-primary-40 py-1.5 text-white sm:w-36"
                >
                  View Profile
                </button>
              </td>
            </tr>
          ))}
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
        <div className="flex flex-col items-start gap-[1.5rem] self-stretch rounded-[0.5rem]">
          <div className="flex items-center gap-3">
            <img src={candidate.photo} className="h-11 w-11 sm:block" />
            <div className="flex flex-col gap-[0.5rem]">
              <h3 className="text-Medium-Title-Small text-primary-100">
                {candidate.name}
              </h3>
              <p className="flex flex-row text-Regular-Body-Small text-neutral-80">
                {candidate.position}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-start gap-[1rem] self-stretch">
            <h3 className="text-Medium-Body-Large text-neutral-80">
              Contact Information
            </h3>
            <p className="flex gap-[0.5rem] text-Regular-Body-Large text-white">
              <Mail className="h-[1.25rem] w-[1.25rem]" />{" "}
              {candidate.contact.email}
            </p>
            <p className="flex gap-[0.5rem] text-Regular-Body-Large text-white">
              <Phone className="h-[1.25rem] w-[1.25rem]" />{" "}
              {candidate.contact.phone}
            </p>
          </div>
          <div className="flex h-auto w-full flex-row items-center justify-between gap-[1rem] md:flex-nowrap">
            <button
              onClick={() => setSheduleInterview(true)}
              className="w-[8.875rem] text-nowrap rounded-full bg-white px-[0.5rem] py-1.5 text-Medium-Body-Small text-primary-40 sm:w-36"
            >
              Schedule Interview
            </button>
            <button className="w-[8.875rem] text-nowrap rounded-full bg-primary-40 px-[0.5rem] py-1.5 text-Medium-Body-Small text-white sm:w-36">
              Hire
            </button>
            <button className="w-[8.875rem] text-nowrap rounded-full bg-white px-[0.5rem] py-1.5 text-Medium-Body-Small text-primary-40 sm:w-36">
              Reject
            </button>
          </div>
        </div>
      </div>
      {sheduleInterview && (
        <InterviewInviteModal
          setSuccess={setSuccess}
          setSheduleInterview={setSheduleInterview}
          candidate={{ name: "John Smith", position: "Architect" }}
        />
      )}
      {success && (
        <SuccessModal
          setSuccess={setSuccess}
          onClose={() => setSuccess(false)}
          description={
            "Candidate has been invited to an interview successfully"
          }
        />
      )}
    </>
  );
};

const InterviewInviteModal = ({
  candidate,
  setSheduleInterview,
  setSuccess,
}) => {
  const [message, setMessage] = useState(
    "Hello!\n\nI'd like to invite you for an interview with BuildPro for the position of an Architect.",
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setSheduleInterview(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-[98%] rounded-[1rem] border border-[#757575] bg-primary-20 p-[1rem] md:ml-[10rem] md:w-[46.625rem] md:p-[2rem]">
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
            src="/images/candidatephoto.svg"
            className="h-11 w-11 sm:block"
          />
          <div className="flex flex-col gap-[0.5rem]">
            <h3 className="text-Medium-Title-Small text-primary-100">
              {candidate.name}
            </h3>
            <p className="flex flex-row text-Regular-Body-Small text-neutral-80">
              {candidate.position}
            </p>
          </div>
        </div>

        <hr className="my-4" />

        <form>
          <div className="mb-4">
            <label className="mb-2 block text-Medium-Body-Large text-white">
              Message
            </label>
            <textarea
              className="w-full rounded-[0.5rem] border border-primary-70 bg-inherit p-[1rem] text-white"
              rows="5"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <div className="flex justify-end">
            <Button type="button" onClick={handleSubmit}>
              Schedule Interview
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Example usage:
{
  /* <InterviewInviteModal
  candidate={{ name: "John Smith", position: "Architect" }}
  onClose={() => setIsModalOpen(false)}
  onSchedule={(details) => console.log(details)}
/>; */
}

export default JobMangement;
