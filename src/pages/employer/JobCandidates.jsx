import { Link, useLocation, useParams } from "react-router";
import Upperlayout from "../../components/Upperlayout";

import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  Mail,
  Phone,
  UploadIcon,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useGetJobApplicationQuery } from "../../redux/employerSlice";
import Loading from "../../components/Loading";
import Button from "../../components/Button";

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
        <div className="mb-4 flex h-auto w-full flex-col items-start gap-4 bg-inherit md:gap-[1.69rem] md:px-[2rem]">
          <Upperlayout />

          <div className="flex w-full flex-col justify-between gap-4 md:flex-row-reverse md:items-start">
            <Link
              className="flex items-center gap-2 text-primary-40"
              to="/employer/jobs"
            >
              <ArrowLeft className="h-5 w-5" />
              <p className="text-Medium-Body-Medium md:text-Medium-Body-Large">
                Back to Jobs
              </p>
            </Link>
            <div>
              <h2 className="text-Semi-bold-Headline-Medium text-primary-10 md:text-Semi-bold-Headline-Large">
                Candidates for {name} Job
              </h2>
              <p className="text-wrap text-Regular-Body-Small text-neutral-40 md:w-fit md:text-nowrap md:text-Regular-Body-Large">
                Manage candidates and track their application status
              </p>
            </div>
          </div>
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
              <ProfileData
                setViewProfile={() => {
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
            <div className="flex h-auto w-full flex-row items-center justify-start md:items-center md:justify-between">
              <div className="item-start flex w-[60%] flex-shrink-0 flex-col gap-[0.5rem] md:w-fit md:gap-[0.6875rem]">
                <h2 className="text-Semi-bold-Headline-Small text-primary-10 md:text-Semi-bold-Headline-Large">
                  Candidates for {name} Job
                </h2>
              </div>
              <Link
                className="flex items-center gap-2 text-primary-40"
                to="/employer/jobs"
              >
                <ArrowLeft className="h-5 w-5" />
                <p className="text-Medium-Body-Medium md:text-Medium-Body-Large">
                  Back to Jobs
                </p>
              </Link>
            </div>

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
                    Looks like you have no candidates yet for this job. Your
                    candidates will appear here when you do.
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

// Filter component remains the same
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
            statusColor={statusStyles[application.status]}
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
              {application.status.charAt(0).toUpperCase() +
                application.status.slice(1)}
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

const ProfileData = ({ application, setViewProfile }) => {
  const [viewResume, setViewResume] = useState(false);
  const { user } = application;
  console.log(user);
  return (
    <div className="mx-auto flex max-h-full w-full max-w-lg flex-col overflow-y-auto rounded-2xl bg-white md:max-w-5xl">
      <div className="flex items-start justify-between border-b border-neutral-80 p-[1.5rem]">
        <Button onClick={() => setViewResume(!viewResume)}>
          {" "}
          {viewResume ? "View Profile" : "View Resume"}
        </Button>

        <button onClick={setViewProfile} className="p-2">
          <X className="h-6 w-6 text-neutral-600" />
        </button>
      </div>
      {viewResume ? (
        <ResumeDetails />
      ) : (
        <div className="flex flex-col gap-6 p-4 md:p-6">
          <div className="flex flex-col items-center gap-4 md:flex-row md:items-center">
            <img
              src={
                user.photo ||
                "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png"
              }
              alt="User photo"
              className="h-24 w-24 rounded-full object-cover md:h-28 md:w-28"
            />
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-primary-10 md:text-xl">
                {user.name} {user.last_name}
              </h2>
              <p className="text-sm text-neutral-60 md:text-base">
                {user.current_role || "No job title"}
              </p>
            </div>
          </div>

          {/* Personal Info */}
          <section className="grid grid-cols-1 gap-4 rounded-xl bg-white p-4 sm:grid-cols-2">
            <div>
              <h3 className="text-base font-medium text-[#334F00]">
                First Name
              </h3>
              <p className="text-sm text-neutral-60">{user.name}</p>
            </div>
            <div>
              <h3 className="text-base font-medium text-[#334F00]">
                Last Name
              </h3>
              <p className="text-sm text-neutral-60">{user.last_name}</p>
            </div>
            <div>
              <h3 className="text-base font-medium text-[#334F00]">Email</h3>
              <p className="text-sm text-neutral-60">{user.email}</p>
            </div>
            <div>
              <h3 className="text-base font-medium text-[#334F00]">Phone</h3>
              <p className="text-sm text-neutral-60">{user.phone || "N/A"}</p>
            </div>
            <div>
              <h3 className="text-base font-medium text-[#334F00]">
                Current Role
              </h3>
              <p className="text-sm text-neutral-60">
                {user.current_role || "N/A"}
              </p>
            </div>
            <div>
              <h3 className="text-base font-medium text-[#334F00]">
                Experience
              </h3>
              <p className="text-sm text-neutral-60">
                {user.years_of_experience || "N/A"}
              </p>
            </div>
            <div className="sm:col-span-2">
              <h3 className="text-base font-medium text-[#334F00]">
                Available to Start
              </h3>
              <p className="text-sm text-neutral-60">
                {user.can_start_immediately ? "Yes" : "No"}
              </p>
            </div>
          </section>

          {/* Skills & Certifications */}
          <section className="flex flex-col gap-4 rounded-xl bg-white p-4">
            <div>
              <h3 className="text-base font-medium text-[#334F00]">Skills</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {user.skills?.length > 0 ? (
                  user.skills.map((s) => (
                    <Button
                      key={s.id}
                      className="rounded-full bg-[#3B6768] px-3 py-1 text-sm text-white"
                    >
                      {s.name}
                    </Button>
                  ))
                ) : (
                  <p className="text-sm text-neutral-60">No skills added.</p>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-base font-medium text-[#334F00]">
                Certifications
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {user.certifications?.length > 0 ? (
                  user.certifications.map((c) => (
                    <Button
                      key={c.id}
                      className="rounded-full bg-[#3B6768] px-3 py-1 text-sm text-white"
                    >
                      {c.name}
                    </Button>
                  ))
                ) : (
                  <p className="text-sm text-neutral-60">No certifications.</p>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

const ResumeDetails = () => {
  const profileData = {
    id: 1,
    name: "Jane",
    last_name: "Doe",
    current_role: "Senior Frontend Engineer",
    bio: "Passionate about building performant, accessible web apps with React and TypeScript. In my free time I mentor junior devs and contribute to open-source.",
    email: "jane.doe@example.com",
    phone: "+1 (555) 123-4567",
    website: "https://janedoe.dev",
    skills: [
      { id: 1, name: "React" },
      { id: 2, name: "TypeScript" },
      { id: 3, name: "Tailwind CSS" },
      { id: 4, name: "GraphQL" },
    ],
    cv: "https://cdn.yoursite.com/resumes/jane_doe_cv_2025.pdf",
  };

  const experienceData = [
    {
      id: 101,
      job_title: "Senior Frontend Engineer",
      company: "Acme Corp",
      start_date: "2021-06-01T00:00:00.000Z",
      end_date: null,
      currently_working_here: true,
      job_description: [
        "Led front-end team of 5 engineers building a design-system-driven React component library.",
        "Reduced bundle size by 20% through code-splitting and lazy loading.",
        "Introduced end-to-end testing with Cypress and improved CI coverage to 85%.",
      ].join("\n"),
    },
    {
      id: 102,
      job_title: "Frontend Engineer",
      company: "BetaTech LLC",
      start_date: "2019-02-15T00:00:00.000Z",
      end_date: "2021-05-31T00:00:00.000Z",
      currently_working_here: false,
      job_description: [
        "Built customer-facing dashboards with React and D3.js.",
        "Optimized performance by migrating to virtualized lists.",
        "Collaborated with UX designers to implement accessible UI patterns.",
      ].join("\n"),
    },
  ];

  const educationData = [
    {
      id: 201,
      degree: "MSc Computer Science",
      field_of_study: "Human-Computer Interaction",
      university: "University of Somewhere",
      start_date: "2017-09-01T00:00:00.000Z",
      end_date: "2019-06-30T00:00:00.000Z",
      currently_in_school: false,
    },
    {
      id: 202,
      degree: "BSc Information Technology",
      field_of_study: "Software Engineering",
      university: "Tech State University",
      start_date: "2013-09-01T00:00:00.000Z",
      end_date: "2017-06-30T00:00:00.000Z",
      currently_in_school: false,
    },
  ];

  const getFileNameFromURL = (url) => url?.split("_").pop();

  if (!profileData || !experienceData || !educationData) {
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  }
  return (
    <div className="mt-4 flex flex-col gap-4 rounded-xl bg-white p-4 md:flex-row">
      {/* Main Content */}
      <div className="flex w-full flex-col gap-6 p-4 md:w-2/3">
        <div className="space-y-4">
          <div className="space-y-2">
            <h2 className="text-Semi-bold-Headline-Small text-primary-10">
              {profileData.name + " " + profileData.last_name}
            </h2>
            <p className="text-Regular-Title-Medium text-neutral-40">
              {profileData.current_role || "N/A"}
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-Semi-bold-Title-Large text-primary-40">Bio</h2>
            <p className="text-Regular-Body-Large text-neutral-40">
              {profileData.bio || "N/A"}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-Semi-bold-Title-Large text-primary-40">
            Job Experience
          </h2>
          {experienceData?.map((exp) => (
            <div key={exp.id} className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-Medium-Title-Medium text-neutral-20">
                  {exp.job_title}
                </h3>
                <p className="text-Medium-Title-Medium text-neutral-40">
                  {exp.company} |{" "}
                  {new Date(exp.start_date).toLocaleString("default", {
                    month: "short",
                    year: "numeric",
                  })}{" "}
                  –{" "}
                  {exp.currently_working_here
                    ? "Present"
                    : new Date(exp.end_date).toLocaleString("default", {
                        month: "short",
                        year: "numeric",
                      })}
                </p>
              </div>
              <ul className="space-y-2 text-Regular-Body-Large text-neutral-40">
                {exp?.job_description?.split("\n").map((line, i) => (
                  <li key={i}>• {line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h2 className="text-Semi-bold-Title-Large text-primary-40">
            Education & Certification
          </h2>
          {educationData?.map((edu) => (
            <div key={edu.id} className="space-y-1">
              <h3 className="text-Medium-Title-Medium text-neutral-20">
                {edu.degree} in {edu.field_of_study}
              </h3>
              <p className="text-Medium-Title-Medium text-neutral-40">
                {edu.university},{" "}
                {edu.currently_in_school
                  ? "Present"
                  : new Date(edu.end_date).getFullYear()}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Sidebar */}
      <div className="flex w-full flex-col gap-6 p-4 md:w-1/3">
        <div className="space-y-6">
          <h2 className="text-Semi-bold-Headline-Small text-primary-10">
            Contact
          </h2>
          <div className="space-y-4">
            <ContactItem
              label="Email address"
              value={profileData.email || "N/A"}
            />
            <ContactItem
              label="Phone Number"
              value={profileData.phone || "N/A"}
            />
            <ContactItem
              label="Portfolio Website"
              value={profileData.website}
            />
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-Semi-bold-Headline-Small text-primary-10">
            Skills
          </h2>
          <div className="flex flex-row flex-wrap items-start gap-2">
            {profileData?.skills?.length > 0 ? (
              profileData.skills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex h-9 w-fit items-center justify-start rounded-full bg-secondary-60 px-4 text-start text-Regular-Body-Medium text-white"
                >
                  {skill.name}
                </div>
              ))
            ) : (
              <p className="text-sm text-neutral-60">No skills added yet.</p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-Semi-bold-Headline-Small text-primary-10">
            Document
          </h2>
          <div>
            <h2 className="text-Semi-bold-Body-Medium text-neutral-20">
              Uploaded CV:
            </h2>
            <p className="text-Regular-Body-Medium text-neutral-60">
              {" "}
              {getFileNameFromURL(profileData.cv)}
            </p>
          </div>

          <a
            href={profileData.cv}
            target="_blank"
            download
            className="flex w-full items-center justify-center gap-2 rounded-full border border-primary-40 bg-white px-4 py-2 text-primary-40 hover:bg-primary-40/10"
          >
            Download Resume
            <UploadIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </div>
  );
};

const ContactItem = ({ label, value }) => (
  <div className="space-y-1">
    <p className="text-Regular-Body-Large text-neutral-40">{label}</p>
    <p className="text-Medium-Body-Large text-primary-10">{value}</p>
  </div>
);
