import { useState } from "react";
import { UploadIcon, X } from "lucide-react";
import { MobileModalStackedCloseHeader } from "../MobileModalStackedCloseHeader";
import { useGetUserProfileQuery } from "../../redux/employerSlice";
import Loading from "../Loading";
import Button from "../Button";

const ContactItem = ({ label, value }) => (
  <div className="space-y-1">
    <p className="text-Regular-Body-Large text-neutral-40">{label}</p>
    <p className="text-Medium-Body-Large text-primary-10">{value}</p>
  </div>
);

const ResumeDetails = ({ user }) => {
  const getFileNameFromURL = (url) => url?.split("_").pop();

  if (!user) {
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  }
  return (
    <div className="mb-6 flex flex-col gap-4 overflow-y-auto rounded-xl bg-white p-4 md:flex-row md:px-8">
      <div className="flex w-full flex-col gap-6 p-4 md:w-[60%]">
        <div className="space-y-4">
          <div className="space-y-2">
            <h2 className="text-Semi-bold-Headline-Small text-primary-10">
              {user.name + " " + user.last_name}
            </h2>
            <p className="text-Regular-Title-Medium text-neutral-40">
              {user.current_role || "N/A"}
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-Semi-bold-Title-Large text-primary-40">Bio</h2>
            <p className="text-Regular-Body-Large text-neutral-40">
              {user.bio || "N/A"}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-Semi-bold-Title-Large text-primary-40">
            Job Experience
          </h2>
          {user.experience?.map((exp) => (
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
          {user.education?.map((edu) => (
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

      <div className="flex w-full flex-col gap-6 p-4 md:w-[40%]">
        <div className="space-y-6">
          <h2 className="text-Semi-bold-Headline-Small text-primary-10">
            Contact
          </h2>
          <div className="space-y-4">
            <ContactItem label="Email address" value={user.email || "N/A"} />
            <ContactItem label="Phone Number" value={user.phone || "N/A"} />
            <ContactItem label="Portfolio Website" value={user.website} />
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-Semi-bold-Headline-Small text-primary-10">
            Skills
          </h2>
          <div className="flex flex-row flex-wrap items-start gap-2">
            {user?.skills?.length > 0 ? (
              user.skills.map((skill) => (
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
              {getFileNameFromURL(user.cv)}
            </p>
          </div>

          <a
            href={user.cv}
            target="_blank"
            rel="noreferrer"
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

/**
 * Shared modal for viewing a candidate/talent profile and resume.
 * @param {{ application: { user: { id: string|number, name?: string, last_name?: string, ... } }, user: object|null, onClose: () => void }} props
 * When `user` is provided, it is used as the profile data (no API fetch). Otherwise fetches by application.user.id.
 */
const CandidateProfileModal = ({ application, user: userOverride, onClose }) => {
  const [viewResume, setViewResume] = useState(false);

  const { user: profile } = application || {};

  const { data: userFromApi } = useGetUserProfileQuery(
    { user_id: profile?.id },
    { skip: !profile?.id || !!userOverride }
  );

  const user = userOverride ?? userFromApi;

  if (!application && !userOverride) {
    return null;
  }

  if (!user) {
    return (
      <div className="mx-auto flex max-h-full w-full max-w-lg flex-col rounded-2xl bg-white md:max-w-5xl">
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
    <div className="mx-auto flex max-h-full w-full max-w-lg flex-col rounded-2xl bg-white md:max-w-5xl">
      <div className="flex flex-col gap-6 border-b border-neutral-80 p-[1.5rem] md:hidden">
        <MobileModalStackedCloseHeader
          hideTitleBlock
          onClose={onClose}
          closeIconClassName="h-6 w-6"
          closeButtonClassName="rounded-md p-2 text-neutral-600 hover:bg-neutral-95"
          className="!px-0 !pt-0"
        />
        <div className="w-full">
          <Button onClick={() => setViewResume(!viewResume)}>
            {viewResume ? "View Profile" : "View Resume"}
          </Button>
        </div>
      </div>
      <div className="hidden items-start justify-between border-b border-neutral-80 p-[1.5rem] md:flex">
        <Button onClick={() => setViewResume(!viewResume)}>
          {viewResume ? "View Profile" : "View Resume"}
        </Button>

        <button type="button" onClick={onClose} className="p-2">
          <X className="h-6 w-6 text-neutral-600" />
        </button>
      </div>
      {viewResume ? (
        <ResumeDetails user={user} />
      ) : (
        <div className="flex flex-col gap-6 overflow-y-auto p-4 md:px-8">
          <div className="flex flex-col items-center gap-4 md:flex-row md:items-center">
            <img
              src={
                user?.photo ||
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
              <h3 className="text-base font-medium text-primary-10">
                First Name
              </h3>
              <p className="text-sm text-neutral-60">{user.name}</p>
            </div>
            <div>
              <h3 className="text-base font-medium text-primary-10">
                Last Name
              </h3>
              <p className="text-sm text-neutral-60">{user.last_name}</p>
            </div>
            <div>
              <h3 className="text-base font-medium text-primary-10">Email</h3>
              <p className="text-sm text-neutral-60">{user.email}</p>
            </div>
            <div>
              <h3 className="text-base font-medium text-primary-10">Phone</h3>
              <p className="text-sm text-neutral-60">{user.phone || "N/A"}</p>
            </div>
            <div>
              <h3 className="text-base font-medium text-primary-10">
                Current Role
              </h3>
              <p className="text-sm text-neutral-60">
                {user.current_role || "N/A"}
              </p>
            </div>
            <div>
              <h3 className="text-base font-medium text-primary-10">
                Experience
              </h3>
              <p className="text-sm text-neutral-60">
                {user.years_of_experience || "N/A"}
              </p>
            </div>
            <div className="sm:col-span-2">
              <h3 className="text-base font-medium text-primary-10">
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
              <h3 className="text-base font-medium text-primary-10">Skills</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {user.skills?.length > 0 ? (
                  user.skills.map((s) => (
                    <Button
                      key={s.id}
                      className="rounded-full bg-[#3B6768] px-3.5 py-1.5 text-sm font-medium leading-tight text-white"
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
              <h3 className="text-base font-medium text-primary-10">
                Certifications
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {user.certifications?.length > 0 ? (
                  user.certifications.map((c) => (
                    <Button
                      key={c.id}
                      className="rounded-full bg-[#3B6768] px-3.5 py-1.5 text-sm font-medium leading-tight text-white"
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

export default CandidateProfileModal;
