import { useState } from "react";
import { Download, X } from "lucide-react";
import { MobileModalStackedCloseHeader } from "../MobileModalStackedCloseHeader";
import { useGetUserProfileQuery } from "../../redux/employerSlice";
import Loading from "../Loading";
import Button from "../Button";

const normalizeWebHref = (value) => {
  const t = String(value ?? "").trim();
  if (!t) return null;
  try {
    if (/^https?:\/\//i.test(t)) return new URL(t).href;
    return new URL(`https://${t.replace(/^\/+/, "")}`).href;
  } catch {
    return null;
  }
};

const ResumeSectionHeader = ({ children }) => (
  <div className="flex w-full min-w-0 max-w-full flex-col self-stretch">
    <h2 className="pb-2 text-Semi-bold-Headline-Small text-primary-10">
      {children}
    </h2>
    <div
      className="h-[0.5px] w-full max-w-full shrink-0 bg-black"
      aria-hidden
    />
  </div>
);

const ResumeContactItem = ({ label, value, truncate: doTruncate, link }) => {
  const raw =
    value != null && String(value).trim() !== "" ? String(value) : "N/A";
  const href = link && raw !== "N/A" ? normalizeWebHref(raw) : null;
  const valueClass = `block w-full text-Medium-Body-Large font-medium tracking-wide text-primary-10 ${
    doTruncate ? "truncate" : ""
  }`;

  return (
    <div className="flex min-w-0 flex-col items-start gap-0">
      <p className="whitespace-nowrap text-Regular-Body-Large tracking-wide text-neutral-40">
        {label}
      </p>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${valueClass} underline-offset-2 hover:underline`}
          title={raw}
        >
          {raw}
        </a>
      ) : (
        <p className={valueClass}>{raw}</p>
      )}
    </div>
  );
};

const formatExpRange = (exp) => {
  const start = new Date(exp.start_date).toLocaleString("default", {
    month: "short",
    year: "numeric",
  });
  const end = exp.currently_working_here
    ? "Present"
    : new Date(exp.end_date).toLocaleString("default", {
        month: "short",
        year: "numeric",
      });
  return `${start} – ${end}`;
};

const getFileNameFromURL = (url) => (url ? String(url).split("_").pop() : "");

/** Resume preview — mirrors `/employee/resume` Preview (`ResumeDetails`) layout. */
const CandidateResumeModalBody = ({ user }) => {
  const experienceData = user?.experience ?? [];
  const educationData = user?.education ?? [];

  if (!user) {
    return (
      <div className="grid min-h-[200px] w-full place-items-center p-8">
        <Loading />
      </div>
    );
  }

  return (
    <div className="mt-4 w-full max-w-full rounded-3xl bg-primary-100 px-0 py-2 sm:px-2 md:px-2 md:py-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-stretch lg:gap-5">
        <div className="flex min-h-0 min-w-0 w-full max-w-full flex-1 flex-col gap-10 overflow-hidden rounded-2xl bg-white px-2 pt-0">
          <section className="flex flex-col gap-2 rounded-b-lg rounded-t-2xl bg-secondary-95 p-6">
            <ResumeSectionHeader>Personal Details</ResumeSectionHeader>
            <div className="flex flex-col items-start">
              <p className="text-Semi-bold-Title-Medium text-primary-10">
                {`${user.name ?? ""} ${user.last_name ?? ""}`.trim() || "N/A"}
              </p>
              <p className="text-Regular-Title-Small text-neutral-40 tracking-wide">
                {user.current_role || "N/A"}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-Semi-bold-Title-Large text-primary-10">Bio</h3>
              <p className="whitespace-pre-wrap text-Regular-Body-Large leading-6 tracking-wide text-neutral-40">
                {user.bio || "N/A"}
              </p>
            </div>
          </section>

          <section className="flex flex-col gap-4 rounded-lg bg-secondary-95 p-6">
            <ResumeSectionHeader>Job Experience</ResumeSectionHeader>
            <div className="flex flex-col gap-6">
              {experienceData.length > 0 ? (
                experienceData.map((exp) => (
                  <div key={exp.id} className="flex flex-col gap-4">
                    <div>
                      <p className="text-Medium-Title-Medium text-neutral-20">
                        {exp.job_title}
                      </p>
                      <p className="text-Regular-Body-Large tracking-wide text-neutral-40">
                        {exp.company} | {formatExpRange(exp)}
                      </p>
                    </div>
                    {exp?.job_description?.trim() ? (
                      <ul className="list-disc space-y-2 pl-6 text-Regular-Body-Large leading-6 tracking-wide text-neutral-40">
                        {exp.job_description
                          .split("\n")
                          .map((line) => line.trim())
                          .filter(Boolean)
                          .map((line, i) => (
                            <li key={i}>{line}</li>
                          ))}
                      </ul>
                    ) : null}
                  </div>
                ))
              ) : (
                <p className="text-Regular-Body-Medium text-neutral-60">
                  No experience added yet.
                </p>
              )}
            </div>
          </section>

          <section className="flex flex-col gap-4 rounded-lg bg-secondary-95 p-6">
            <ResumeSectionHeader>
              Education and Certifications
            </ResumeSectionHeader>
            <div className="flex flex-col gap-4">
              {educationData.length > 0 ? (
                educationData.map((edu) => (
                  <div key={edu.id}>
                    <p className="text-base font-semibold leading-8 text-primary-10">
                      {edu.degree} in {edu.field_of_study}
                    </p>
                    <p className="text-Regular-Body-Large text-neutral-40">
                      {edu.university},{" "}
                      {edu.currently_in_school
                        ? "Present"
                        : new Date(edu.end_date).getFullYear()}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-Regular-Body-Medium text-neutral-60">
                  No education added yet.
                </p>
              )}
            </div>
          </section>
        </div>

        <aside className="flex w-full max-w-full shrink-0 flex-col justify-between gap-6 self-stretch rounded-2xl bg-secondary-95 p-4 sm:p-6 lg:min-h-0 lg:w-[min(100%,20.75rem)]">
          <div className="flex flex-col items-start justify-center gap-4 rounded-lg bg-white p-6">
            <ResumeSectionHeader>Contact</ResumeSectionHeader>
            <div className="flex w-full flex-col gap-4">
              <ResumeContactItem
                label="Email address"
                value={user.email || "N/A"}
              />
              <ResumeContactItem
                label="Phone Number"
                value={user.phone || "N/A"}
              />
              <ResumeContactItem
                label="Portfolio Website"
                value={user.website}
                truncate
                link
              />
            </div>
          </div>

          <div className="flex flex-col gap-[0.2rem] rounded-lg bg-white p-6 md:gap-4">
            <ResumeSectionHeader>Skills</ResumeSectionHeader>
            <div className="flex max-md:mt-2 flex-wrap items-start gap-x-2 gap-y-[0.4rem] md:mt-0 md:min-h-[155px] md:flex-col md:flex-nowrap md:gap-x-0 md:gap-y-3">
              {user?.skills?.length > 0 ? (
                user.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex h-9 w-fit items-center justify-center rounded-full bg-secondary-60 px-3 py-2 text-Regular-Body-Medium text-white"
                  >
                    <span className="whitespace-nowrap">{skill.name}</span>
                  </div>
                ))
              ) : (
                <p className="text-Regular-Body-Medium text-neutral-60">
                  No skills added yet.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col items-stretch gap-4 rounded-lg bg-white p-6 opacity-80">
            <ResumeSectionHeader>Documents</ResumeSectionHeader>
            <div className="flex flex-col gap-2">
              <p className="text-Regular-Body-Large tracking-wide text-neutral-40">
                Uploaded CV:
              </p>
              <p className="text-Medium-Body-Large font-medium tracking-wide text-primary-10">
                {getFileNameFromURL(user.cv) || "—"}
              </p>
            </div>
            <a
              href={user.cv || undefined}
              target="_blank"
              rel="noopener noreferrer"
              download
              className={`group flex w-full items-center justify-center gap-[0.62rem] rounded-full border border-primary-40 bg-transparent px-6 py-3 text-Medium-Body-Large tracking-wide text-primary-40 transition-colors duration-200 hover:!bg-primary-40 hover:text-white md:justify-start ${
                !user.cv ? "pointer-events-none opacity-50" : ""
              }`}
            >
              Download Resume
              <Download
                className="size-5 shrink-0 transition-colors duration-200 group-hover:text-white"
                aria-hidden
              />
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
};

const togglePillClass = (active) =>
  [
    "rounded-full border border-primary-40 px-[0.80rem] py-2 text-Medium-Body-Large transition-colors duration-200 md:px-[1rem]",
    active
      ? "!border-primary-40 !bg-primary-40 !text-white"
      : "bg-transparent text-primary-40 hover:!border-primary-40 hover:!bg-primary-40 hover:text-white",
  ].join(" ");

/** Profile view — mirrors `/employee/profile` `ProfileData` (read-only). */
const CandidateProfileModalBody = ({ user }) => {
  if (!user) {
    return (
      <div className="grid min-h-[200px] w-full place-items-center p-8">
        <Loading />
      </div>
    );
  }

  return (
    <div className="flex h-auto w-full flex-col items-start gap-[1rem] rounded-[1rem] border border-neutral-80 bg-[#F8FAF3] p-[1rem] md:p-[1.5rem]">
      <div className="flex w-full flex-row items-center gap-4 rounded-xl bg-white p-4 md:flex-row md:items-center md:gap-6 md:p-6">
        <div className="flex-shrink-0">
          <img
            src={
              user?.photo ||
              "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png"
            }
            className="h-16 w-16 rounded-full object-cover md:h-28 md:w-28"
            alt=""
          />
        </div>

        <div className="flex flex-col items-start justify-center gap-[0.25rem]">
          <div className="flex items-center gap-[0.2rem]">
            <h2 className="text-Semi-bold-Title-Small text-primary-10 md:text-Semi-bold-Title-Large">
              {user?.name} {user?.last_name}
            </h2>
            {user?.id_verification_status === "success" ? (
              <img src="/images/blueTick.svg" alt="" className="size-5 md:size-6" />
            ) : null}
          </div>

          <p className="text-Regular-Body-Small text-neutral-60">
            {user?.current_role || "No job title"}
          </p>
        </div>
      </div>

      <div className="flex w-full flex-col items-start gap-[1.5rem] self-stretch rounded-[1rem] bg-white p-[1.5rem]">
        <h2 className="self-stretch text-Semi-bold-Title-Large text-primary-10">
          Personal Information
        </h2>

        <div className="flex h-auto w-full flex-col items-start gap-[1rem] self-stretch">
          <div className="flex w-full flex-col gap-[1.5rem] self-stretch md:flex-row md:items-center">
            <div className="flex h-auto w-full flex-col gap-[0.25rem] md:w-1/3">
              <h3 className="text-Medium-Title-Medium text-primary-10">
                First Name
              </h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {user?.name}
              </p>
            </div>
            <div className="flex h-auto w-full flex-col gap-[0.25rem] md:w-1/3">
              <h3 className="text-nowrap text-Medium-Title-Medium text-primary-10">
                Last Name
              </h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {user?.last_name}
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-[1.5rem] self-stretch md:flex-row md:items-center">
            <div className="flex h-auto w-full flex-col gap-[0.25rem] md:w-1/3">
              <h3 className="text-Medium-Title-Medium text-primary-10">Email</h3>
              <p className="break-all text-Regular-Body-Small text-neutral-60">
                {user?.email}
              </p>
            </div>
            <div className="flex h-auto w-full flex-col gap-[0.25rem] md:w-1/3">
              <h3 className="text-Medium-Title-Medium text-primary-10">
                Phone number
              </h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {user?.phone || "N/A"}
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-[1.5rem] self-stretch md:flex-row md:items-center">
            <div className="flex h-auto w-full flex-col gap-[0.25rem] md:w-1/3">
              <h3 className="text-nowrap text-Medium-Title-Medium text-primary-10">
                Current role
              </h3>
              <p className="text-nowrap text-Regular-Body-Small text-neutral-60">
                {user?.current_role || "N/A"}
              </p>
            </div>

            <div className="flex h-auto w-full flex-col gap-[0.25rem] md:w-1/3">
              <h3 className="text-nowrap text-Medium-Title-Medium text-primary-10">
                Years of experience
              </h3>
              <p className="text-nowrap text-Regular-Body-Small text-neutral-60">
                {user?.years_of_experience ?? "N/A"}
              </p>
            </div>
          </div>
          <div className="flex h-auto w-full flex-col gap-[0.25rem] md:w-1/3">
            <h3 className="text-Medium-Title-Medium text-primary-10">
              Available to start immediately
            </h3>
            <p className="text-Regular-Body-Small text-neutral-60">
              {user?.can_start_immediately ? "Yes" : "No"}
            </p>
          </div>
        </div>
      </div>

      <div className="flex h-auto w-full flex-col items-start gap-[1.5rem] self-stretch rounded-[1rem] bg-white p-[1.5rem]">
        <div className="flex h-auto w-full flex-col items-start gap-[1rem] self-stretch">
          <div className="flex h-auto w-full flex-col items-start gap-[0.2rem]">
            <h3 className="text-Medium-Title-Medium text-primary-10">Skills</h3>
            <div className="flex flex-wrap items-start gap-x-2 gap-y-[0.4rem] md:flex-col md:flex-nowrap md:gap-x-0 md:gap-y-2">
              {user?.skills?.length > 0 ? (
                user.skills.map((skill) => (
                  <Button
                    key={skill.id}
                    className="flex h-9 !min-h-0 whitespace-nowrap !px-3.5 !py-0 !text-sm !font-medium !leading-tight bg-primary-40 text-white hover:!bg-primary-30 md:!py-0 lg:!py-0"
                  >
                    {skill.name}
                  </Button>
                ))
              ) : (
                <p className="text-sm text-neutral-60">No skills added yet.</p>
              )}
            </div>
          </div>

          <div className="flex h-auto w-full flex-col items-start gap-[0.2rem]">
            <h3 className="text-Medium-Title-Medium text-primary-10">
              Certifications
            </h3>
            <div className="flex flex-wrap items-start gap-x-2 gap-y-[0.4rem] md:flex-col md:flex-nowrap md:gap-x-0 md:gap-y-2">
              {user?.certifications?.length > 0 ? (
                user.certifications.map((certification) => (
                  <Button
                    key={certification.id}
                    className="flex h-9 !min-h-0 whitespace-nowrap !px-3.5 !py-0 !text-sm !font-medium !leading-tight bg-primary-40 text-white hover:!bg-primary-30 md:!py-0 lg:!py-0"
                  >
                    {certification.name}
                  </Button>
                ))
              ) : (
                <p className="text-sm text-neutral-60">
                  No certifications added yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Employer job candidates: profile matches employee ProfileData; resume matches employee Resume preview.
 */
const CandidateProfileModal = ({ application, user: userOverride, onClose }) => {
  const [viewResume, setViewResume] = useState(false);

  const { user: profile } = application || {};

  const { data: userFromApi } = useGetUserProfileQuery(
    { user_id: profile?.id },
    { skip: !profile?.id || !!userOverride },
  );

  const user = userOverride ?? userFromApi;

  if (!application && !userOverride) {
    return null;
  }

  if (!user) {
    return (
      <div className="mx-auto flex max-h-[min(90vh,100dvh-1rem)] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white md:max-w-5xl">
        <MobileModalStackedCloseHeader
          hideTitleBlock
          onClose={onClose}
          closeIconClassName="h-6 w-6"
          closeButtonClassName="rounded-md p-2 text-neutral-600 hover:bg-neutral-95"
          className="border-b border-neutral-80 !px-6 !pt-6"
        />
        <div className="hidden justify-end border-b border-neutral-80 p-[1.5rem] md:flex">
          <button type="button" onClick={onClose} className="p-2">
            <X className="h-6 w-6 text-neutral-600" />
          </button>
        </div>
        <div className="grid min-h-[200px] w-full place-items-center p-8">
          <Loading />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-h-[min(90vh,100dvh-1rem)] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white md:max-w-5xl">
      <div className="flex flex-col gap-4 border-b border-neutral-80 p-[1.5rem] md:hidden">
        <MobileModalStackedCloseHeader
          hideTitleBlock
          onClose={onClose}
          closeIconClassName="h-6 w-6"
          closeButtonClassName="rounded-md p-2 text-neutral-600 hover:bg-neutral-95"
          className="!px-0 !pt-0"
        />
        <div className="flex w-full flex-wrap gap-2">
          <button
            type="button"
            className={togglePillClass(!viewResume)}
            onClick={() => setViewResume(false)}
          >
            View Profile
          </button>
          <button
            type="button"
            className={togglePillClass(viewResume)}
            onClick={() => setViewResume(true)}
          >
            View Resume
          </button>
        </div>
      </div>

      <div className="hidden items-center justify-between gap-4 border-b border-neutral-80 p-[1.5rem] md:flex">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={togglePillClass(!viewResume)}
            onClick={() => setViewResume(false)}
          >
            View Profile
          </button>
          <button
            type="button"
            className={togglePillClass(viewResume)}
            onClick={() => setViewResume(true)}
          >
            View Resume
          </button>
        </div>
        <button type="button" onClick={onClose} className="p-2">
          <X className="h-6 w-6 text-neutral-600" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 md:px-8 md:pb-8 md:pt-4">
        {viewResume ? (
          <CandidateResumeModalBody user={user} />
        ) : (
          <CandidateProfileModalBody user={user} />
        )}
      </div>
    </div>
  );
};

export default CandidateProfileModal;
