import { Link } from "react-router";
import Button from "../../components/Button";

import { useState } from "react";
import { useGetProfileQuery } from "../../redux/profileSlice";
import EditEmployerprofile from "./EditEmployeeprofile";
import Loading from "../../components/Loading";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import PageTitle from "../../components/PageTitle";

// import { VerificationButton } from "../../components/VerificationButton";

const EmployeeProfile = () => {
  const [editProfile, setEditprofile] = useState(false);
  const { data: profileData } = useGetProfileQuery();

  //   console.log(profileData);

  return (
    <div className="flex w-full min-w-0 flex-col items-start gap-8 bg-inherit pb-8 max-md:pt-6 md:gap-[1.69rem] md:pt-0 md:pb-10">
      <EmployeeUpperLayout />

      <PageTitle
        tittle="My Profile"
        titleBlockClassName="min-w-0 shrink-0"
        className="max-md:px-4"
      >
        <div className="flex min-w-0 flex-shrink-0 flex-wrap items-start gap-3 sm:gap-[0.5rem] md:justify-end">
          {/* <VerificationButton status={profileData?.id_verification_status} /> */}
          <Link to={"#"} className="inline-flex shrink-0">
            <button
              onClick={() => setEditprofile(!editProfile)}
              className={`${editProfile ? "border-neutral-80 bg-neutral-80 text-white hover:cursor-not-allowed" : "border-primary-40 bg-white text-primary-40 hover:bg-primary-40 hover:text-white"} flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[6.25rem] border !px-3 !py-1.5 !text-xs font-medium md:gap-2 md:!px-[0.7rem] md:!py-[0.4rem] md:!text-base`}
              disabled={editProfile}
            >
              {/* <span>{editProfile ? <Check /> : <Edit />}</span> */}
              {editProfile ? "Edit Mode" : "Edit Profile "}
            </button>
          </Link>
        </div>
      </PageTitle>

      {editProfile ? (
        <EditEmployerprofile
          profileData={profileData}
          setEditprofile={setEditprofile}
        />
      ) : (
        <ProfileData profileData={profileData} />
      )}
    </div>
  );
};

export default EmployeeProfile;

const PROFILE_COMPLETION_CHECKS = [
  (profile) => String(profile?.name ?? "").trim() !== "",
  (profile) => String(profile?.last_name ?? "").trim() !== "",
  (profile) => String(profile?.email ?? "").trim() !== "",
  (profile) =>
    String(profile?.phone ?? profile?.phone_number ?? "").trim() !== "",
  (profile) => String(profile?.current_role ?? "").trim() !== "",
  (profile) =>
    profile?.years_of_experience !== null &&
    profile?.years_of_experience !== undefined &&
    String(profile?.years_of_experience ?? "").trim() !== "",
  (profile) => typeof profile?.can_start_immediately === "boolean",
  (profile) => Array.isArray(profile?.skills) && profile.skills.length > 0,
  (profile) =>
    Array.isArray(profile?.certifications) && profile.certifications.length > 0,
  (profile) => String(profile?.photo ?? "").trim() !== "",
];

function getProfileCompletionPercent(profile) {
  const total = PROFILE_COMPLETION_CHECKS.length;
  const completed = PROFILE_COMPLETION_CHECKS.filter((check) => check(profile)).length;
  return Math.round((completed / total) * 100);
}

export const ProfileData = ({ profileData }) => {
  if (!profileData) {
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  }

  const completionPercent = getProfileCompletionPercent(profileData);
  const ringSize = 120;
  const strokeWidth = 8;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (completionPercent / 100) * circumference;

  return (
    <div className="flex h-auto w-full flex-col items-start gap-[1rem] rounded-[1rem] border border-neutral-80 bg-[#F8FAF3] p-[1rem] md:p-[1.5rem]">
      <div className="flex w-full flex-row items-center gap-4 rounded-xl bg-white p-4 md:flex-row md:items-center md:gap-6 md:p-6">
        <div className="flex shrink-0 flex-col items-center gap-2">
          <div className="relative h-20 w-20 md:h-[9rem] md:w-[9rem]">
            <svg
              viewBox={`0 0 ${ringSize} ${ringSize}`}
              className="absolute inset-0 h-full w-full -rotate-90"
              aria-hidden
            >
              <circle
                cx={ringSize / 2}
                cy={ringSize / 2}
                r={radius}
                fill="none"
                stroke="#E5E7EB"
                strokeWidth={strokeWidth}
              />
              <circle
                cx={ringSize / 2}
                cy={ringSize / 2}
                r={radius}
                fill="none"
                stroke="#90AF52"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-[stroke-dashoffset] duration-500"
              />
            </svg>
            <div className="absolute inset-[0.45rem] overflow-hidden rounded-full md:inset-[0.75rem]">
              <img
                src={
                  profileData?.photo ||
                  "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png"
                }
                className="h-full w-full object-cover"
                alt="User photo"
              />
            </div>
          </div>
          <p className="text-[0.7rem] font-medium text-primary-20 md:text-xs">
            Profile {completionPercent}% complete
          </p>
        </div>

        <div className="flex flex-col items-start justify-center gap-[0.25rem]">
          <div className="flex items-center gap-[0.2rem]">
            <h2 className="text-Semi-bold-Title-Small text-primary-10 md:text-Semi-bold-Title-Large">
              {profileData?.name} {profileData?.last_name}
            </h2>
            {/* ID verified badge — disabled
            {profileData?.id_verification_status === "success" && (
              <img src="/images/blueTick.svg" alt="" />
            )}
            */}
          </div>

          <p className="text-Regular-Body-Small text-neutral-60">
            {profileData?.current_role?.trim()
              ? profileData.current_role.trim()
              : "N/A"}
          </p>
        </div>
      </div>

      {/* Personal Info */}
      <div className="flex w-full flex-col items-start gap-[1.5rem] self-stretch rounded-[1rem] bg-white p-[1.5rem]">
        <h2 className="self-stretch text-Semi-bold-Title-Large text-primary-10">
          Personal Information
        </h2>

        <div className="flex h-auto w-full flex-col items-start gap-[1rem] self-stretch">
          <div className="flex w-full flex-col gap-[1.5rem] self-stretch md:flex-row md:items-center">
            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-Medium-Title-Medium text-primary-10">
                First Name
              </h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {profileData?.name}
              </p>
            </div>
            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-nowrap text-Medium-Title-Medium text-primary-10">
                Last Name
              </h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {profileData?.last_name}
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-[1.5rem] self-stretch md:flex-row md:items-center">
            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-Medium-Title-Medium text-primary-10">Email</h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {profileData?.email}
              </p>
            </div>
            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-Medium-Title-Medium text-primary-10">
                Phone number
              </h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {profileData?.phone || "N/A"}
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-[1.5rem] self-stretch md:flex-row md:items-center">
            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-nowrap text-Medium-Title-Medium text-primary-10">
                Current role
              </h3>
              <p className="text-nowrap text-Regular-Body-Small text-neutral-60">
                {profileData?.current_role?.trim()
                  ? profileData.current_role.trim()
                  : "N/A"}
              </p>
            </div>

            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-nowrap text-Medium-Title-Medium text-primary-10">
                Years of experience
              </h3>
              <p className="text-nowrap text-Regular-Body-Small text-neutral-60">
                {profileData?.years_of_experience || "N/A"}
              </p>
            </div>
          </div>
          <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
            <h3 className="text-Medium-Title-Medium text-primary-10">
              Available to start immediately
            </h3>
            <p className="text-Regular-Body-Small text-neutral-60">
              {profileData?.can_start_immediately ? "Yes" : "No"}
            </p>
          </div>
        </div>
      </div>

      {/* Skills & Certifications */}
      <div className="flex h-auto w-full flex-col items-start gap-[1.5rem] self-stretch rounded-[1rem] bg-white p-[1.5rem]">
        <div className="flex h-auto w-full flex-col items-start gap-[1rem] self-stretch">
          {/* Skills */}
          <div className="flex h-auto w-full flex-col items-start gap-[0.2rem]">
            <h3 className="text-Medium-Title-Medium text-primary-10">Skills</h3>
            <div className="flex flex-wrap items-start gap-x-2 gap-y-[0.4rem] md:flex-col md:flex-nowrap md:gap-x-0 md:gap-y-2">
              {profileData?.skills?.length > 0 ? (
                profileData.skills.map((skill) => (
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

          {/* Certifications */}
          <div className="flex h-auto w-full flex-col items-start gap-[0.2rem]">
            <h3 className="text-Medium-Title-Medium text-primary-10">
              Certifications
            </h3>
            <div className="flex flex-wrap items-start gap-x-2 gap-y-[0.4rem] md:flex-col md:flex-nowrap md:gap-x-0 md:gap-y-2">
              {profileData?.certifications?.length > 0 ? (
                profileData.certifications.map((certification) => (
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
