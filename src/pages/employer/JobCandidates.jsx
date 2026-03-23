import { Link, useLocation, useParams } from "react-router";
import Upperlayout from "../../components/Upperlayout";

import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  Mail,
  Phone,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useGetJobApplicationQuery } from "../../redux/employerSlice";
import CandidateProfileModal from "../../components/employer/CandidateProfileModal";
import Loading from "../../components/Loading";
import PageTitle, { mobileActionFirstLayout } from "../../components/PageTitle";

/** Matches employer Projects → “Audit clock-In” (PageTitle action). */
const BACK_TO_JOBS_PILL_CLASS =
  "inline-flex items-center justify-center gap-1.5 self-start border border-solid font-medium !rounded-[6.25rem] !border-primary-40 !bg-primary-100 !px-3 !py-1.5 !text-xs !text-primary-40 transition-colors duration-200 hover:!cursor-pointer hover:!border-primary-40 hover:!bg-primary-40 hover:!text-white md:self-center md:!gap-2 md:!px-[0.7rem] md:!py-[0.4rem] md:!text-base";

/** UI label: backend still uses `hired`; we show "Completed" on cards. */
function applicationStatusLabel(status) {
  const key = String(status ?? "").toLowerCase();
  if (key === "hired") return "Completed";
  const s = String(status ?? "");
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}

function JobCandidatesHeader({ jobName }) {
  return (
    <PageTitle
      {...mobileActionFirstLayout}
      titleClassName="max-md:text-Semi-bold-Title-Medium max-md:leading-snug"
      subTitleClassName="max-md:!flex-nowrap max-md:!whitespace-nowrap max-md:overflow-x-auto max-md:w-full max-md:max-w-full max-md:[scrollbar-width:thin]"
      tittle={`Candidates for ${jobName} Job`}
      subTitle="Manage candidates and track their application status"
    >
      <Link className={BACK_TO_JOBS_PILL_CLASS} to="/employer/jobs">
        <ArrowLeft
          className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4"
          aria-hidden
        />
        Back to Jobs
      </Link>
    </PageTitle>
  );
}

export default function JobCandidates() {
  const { id } = useParams();
  const { data: applications, isLoading } = useGetJobApplicationQuery({
    job_id: id,
  });

  const location = useLocation();
  const { name } = location.state || {};

  // Filter and sort state
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [selectedSort, setSelectedSort] = useState("Sort By Date");
  const [filteredData, setFilteredData] = useState([]);

  // Modal state: which application to view
  const [selectedApp, setSelectedApp] = useState(null);
  const [viewProfile, setViewProfile] = useState(false);

  useEffect(() => {
    if (applications) {
      let filtered = applications;

      // Apply status filter
      if (selectedStatus !== "All Status") {
        filtered = filtered.filter(
          (app) => app.status.toLowerCase() === selectedStatus.toLowerCase(),
        );
      }

      // Apply sorting
      if (selectedSort === "Sort By Date") {
        filtered = [...filtered].sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at),
        );
      } else {
        filtered = [...filtered].sort((a, b) =>
          `${a.user.name} ${a.user.last_name}`.localeCompare(
            `${b.user.name} ${b.user.last_name}`,
          ),
        );
      }

      setFilteredData(filtered);
    }
  }, [applications, selectedStatus, selectedSort]);

  if (isLoading)
    return (
      <div className="flex justify-center p-8">
        <Loading />
      </div>
    );

  return (
    <>
      {filteredData?.length > 0 ? (
        <div className="mb-4 flex h-auto w-full flex-col items-start gap-4 bg-inherit md:gap-[1.69rem]">
          <Upperlayout />

          <JobCandidatesHeader jobName={name} />
          {/* 
          <Filter
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
            selectedSort={selectedSort}
            setSelectedSort={setSelectedSort}
          /> */}

          <CandidatesList
            data={filteredData}
            onSelect={(app) => {
              setSelectedApp(app);
              setViewProfile(true);
            }}
          />

          {viewProfile && selectedApp && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 p-2">
              <CandidateProfileModal
                onClose={() => {
                  setViewProfile(false);
                  setSelectedApp(null);
                }}
                application={selectedApp}
              />
            </div>
          )}
        </div>
      ) : (
        <div className="h-auto w-full md:p-[2rem]">
          <div className="flex h-full w-full flex-col items-start gap-4 bg-inherit md:gap-[1.69rem]">
            <Upperlayout />
            <JobCandidatesHeader jobName={name} />

            <div className="hidden">
              <Filter
                selectedStatus={selectedStatus}
                setSelectedStatus={setSelectedStatus}
                selectedSort={selectedSort}
                setSelectedSort={setSelectedSort}
              />
            </div>

            <div className="flex h-auto w-full flex-col items-center justify-start gap-[1rem]">
              <div className="flex flex-shrink-0 flex-col content-center items-center justify-start gap-[0.5rem] rounded-[1rem] border-neutral-80 bg-none p-[4rem]">
                <img
                  src="/images/emptyJob.svg"
                  className="h-[10.625rem] w-[10.625rem]"
                />

                <div className="flex flex-col items-center gap-[1rem] self-stretch">
                  <p className="w-full text-center text-Regular-Body-Large text-neutral-40 md:w-1/2">
                    We have not yet selected a candidate for this job. When we
                    do, the candidate will appear here.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const Filter = ({
  selectedStatus,
  setSelectedStatus,
  selectedSort,
  setSelectedSort,
}) => {
  const [openStatus, setOpenStatus] = useState(false);
  const [openSort, setOpenSort] = useState(false);

  const statusOptions = [
    "All Status",
    "Pending",
    "Shortlisted",
    "Hired",
    "Rejected",
  ];
  const sortOptions = ["Sort By Date", "Sort By Name"];

  return (
    <div className="w-full bg-white p-4 md:px-6 md:py-6">
      <div className="flex flex-col gap-3 text-primary-40 md:flex-row md:gap-6">
        {/* Status Filter */}
        <div className="relative w-fit">
          <button
            onClick={() => setOpenStatus(!openStatus)}
            className="flex w-full items-center justify-between rounded-full border border-green-800 bg-white px-4 py-2 text-Medium-Body-Medium md:px-6 md:py-3 md:text-Medium-Body-Large"
          >
            {selectedStatus}
            <ChevronDown className="h-5 w-5" />
          </button>
          {openStatus && (
            <ul className="absolute left-0 z-10 mt-2 w-full rounded-lg border border-green-800 bg-white shadow-lg md:w-[200px]">
              {statusOptions.map((option) => (
                <li
                  key={option}
                  className="cursor-pointer px-4 py-2 hover:bg-green-100"
                  onClick={() => {
                    setSelectedStatus(option);
                    setOpenStatus(false);
                  }}
                >
                  {option}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Sort Filter */}
        <div className="relative w-fit">
          <button
            onClick={() => setOpenSort(!openSort)}
            className="flex w-full items-center justify-between rounded-full border border-green-800 bg-white px-4 py-2 text-Medium-Body-Medium md:px-6 md:py-3 md:text-Medium-Body-Large"
          >
            {selectedSort}
            <ChevronDown className="h-5 w-5" />
          </button>
          {openSort && (
            <ul className="absolute left-0 z-10 mt-2 w-full rounded-lg border border-green-800 bg-white shadow-lg md:w-[200px]">
              {sortOptions.map((option) => (
                <li
                  key={option}
                  className="cursor-pointer px-4 py-2 hover:bg-green-100"
                  onClick={() => {
                    setSelectedSort(option);
                    setOpenSort(false);
                  }}
                >
                  {option}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

const CandidatesList = ({ data, onSelect }) => {
  const statusStyles = {
    hired: "text-[#008C3C]",
    rejected: "text-[#FF5341]",
    pending: "text-[#484848]",
    shortlisted: "text-[#466804]",
  };

  return (
    <div className="flex w-full flex-col gap-2 rounded-lg bg-white p-2 shadow-md md:gap-4 md:p-6">
      {data.map((application) => (
        <div
          key={application.id}
          className="cursor-pointer"
          onClick={() => onSelect(application)}
        >
          <CandidateCard
            statusColor={
              statusStyles[String(application.status ?? "").toLowerCase()] ??
              statusStyles.pending
            }
            application={application}
          />
        </div>
      ))}
    </div>
  );
};

const CandidateCard = ({ statusColor, application }) => {
  const date = new Date(application.created_at);
  const formattedDate = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex flex-col items-start justify-between gap-4 border-b border-neutral-90 bg-white p-4 md:flex-row md:items-center md:gap-6 md:px-6 md:pb-8 md:pt-6">
      {/* Candidate Info */}
      <div className="flex w-full flex-1 items-start gap-4">
        <img
          src={application.user.photo || "/images/candidatephoto.svg"}
          className="hidden h-12 w-12 rounded-full md:block md:h-14 md:w-14"
          alt="Candidate"
        />

        <div className="flex w-full flex-col gap-1 md:gap-2">
          <div className="flex w-full items-start justify-between md:items-center">
            <h3 className="text-Medium-Title-Medium text-primary-10 md:text-Semi-bold-Title-Medium">
              {application.user.name} {application.user.last_name}
            </h3>
            <span
              className={`text-Medium-Body-Small font-medium md:text-Medium-Body-Large ${statusColor}`}
            >
              {applicationStatusLabel(application.status)}
            </span>
          </div>

          <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-neutral-40 md:h-5 md:w-5" />
              <span className="text-Regular-Title-Small text-neutral-40">
                {application.user.email}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-neutral-40 md:h-5 md:w-5" />
              <span className="text-Regular-Title-Small text-neutral-40">
                {application.user.phone}
              </span>
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <Calendar className="h-4 w-4 text-neutral-40 md:h-5 md:w-5" />
              <span className="text-Regular-Title-Small text-neutral-40">
                Applied on {formattedDate}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

