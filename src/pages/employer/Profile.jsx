import Button from "../../components/Button";
import PageTitle from "../../components/PageTitle";
import { Check, Edit } from "lucide-react";
import EditProfile from "./EditProfile";
import { useState } from "react";
import { useGetProfileQuery } from "../../redux/profileSlice";
import Upperlayout from "../../components/Upperlayout";

const Profile = () => {
  const [editProfile, setEditprofile] = useState(false);
  const { data: profileData } = useGetProfileQuery();

  return (
    <div className="flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit pb-8 md:pb-10">
      {/* edit profile */}
      <Upperlayout />
      <PageTitle
        tittle="My Profile"
        titleBlockClassName="min-w-0 shrink-0"
        className="max-md:px-4"
      >
        <Button
          type="button"
          variant="outline"
          onClick={() => setEditprofile(!editProfile)}
          disabled={editProfile}
          className={
            editProfile
              ? "flex shrink-0 gap-1.5 self-start !rounded-[6.25rem] !border-neutral-80 !bg-neutral-80 !px-3 !py-1.5 !text-xs !text-white transition-colors duration-200 hover:!cursor-not-allowed hover:!border-neutral-80 hover:!bg-neutral-80 hover:!text-white disabled:!opacity-100 md:!gap-2 md:!px-[0.7rem] md:!py-[0.4rem] md:!text-base"
              : "flex shrink-0 gap-1.5 self-start !rounded-[6.25rem] !border-primary-40 !bg-primary-100 !px-3 !py-1.5 !text-xs !text-primary-40 transition-colors duration-200 hover:!cursor-pointer hover:!border-primary-40 hover:!bg-primary-40 hover:!text-white md:!gap-2 md:!px-[0.7rem] md:!py-[0.4rem] md:!text-base"
          }
        >
          {editProfile ? (
            <Check
              className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4"
              aria-hidden
            />
          ) : (
            <Edit
              className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4"
              aria-hidden
            />
          )}
          {editProfile ? "Edit Mode" : "Edit Profile "}
        </Button>
      </PageTitle>

      {editProfile ? (
        <EditProfile
          profileData={profileData}
          setEditprofile={setEditprofile}
        />
      ) : (
        <ProfileData profileData={profileData} />
      )}
    </div>
  );
};

export default Profile;

const EMPLOYER_PROFILE_COMPLETION_CHECKS = [
  (profile) => String(profile?.name ?? "").trim() !== "",
  (profile) => String(profile?.last_name ?? "").trim() !== "",
  (profile) => String(profile?.email ?? "").trim() !== "",
  (profile) =>
    String(profile?.phone ?? profile?.phone_number ?? "").trim() !== "",
  (profile) => String(profile?.company_name ?? "").trim() !== "",
  (profile) => String(profile?.company_description ?? "").trim() !== "",
  (profile) => String(profile?.company_size ?? "").trim() !== "",
  (profile) => String(profile?.location ?? "").trim() !== "",
  (profile) => String(profile?.industry ?? "").trim() !== "",
  (profile) => String(profile?.linkedin ?? "").trim() !== "",
  (profile) => String(profile?.twitter ?? "").trim() !== "",
  (profile) => String(profile?.facebook ?? "").trim() !== "",
  (profile) => String(profile?.photo ?? "").trim() !== "",
];

function getEmployerProfileCompletionPercent(profile) {
  const total = EMPLOYER_PROFILE_COMPLETION_CHECKS.length;
  const completed = EMPLOYER_PROFILE_COMPLETION_CHECKS.filter((check) =>
    check(profile),
  ).length;
  return Math.round((completed / total) * 100);
}

const PLACEHOLDER_COMPANY_NAME = "No company name added yet";
const PLACEHOLDER_COMPANY_DESCRIPTION =
  "No company description yet. Edit your profile to share what your organization does, your mission, and the kind of talent you’re looking for.";

function previewText(value, placeholder) {
  const t = value == null ? "" : String(value).trim();
  return t ? t : placeholder;
}

const ProfileData = ({ profileData }) => {
  const companyName = previewText(
    profileData?.company_name,
    PLACEHOLDER_COMPANY_NAME,
  );
  const companyDescription = previewText(
    profileData?.company_description,
    PLACEHOLDER_COMPANY_DESCRIPTION,
  );
  const hasCompanyName = Boolean(profileData?.company_name?.trim());
  const hasCompanyDescription = Boolean(
    profileData?.company_description?.trim(),
  );
  const completionPercent = getEmployerProfileCompletionPercent(profileData);
  const ringSize = 120;
  const strokeWidth = 8;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (completionPercent / 100) * circumference;

  return (
    <div className="flex w-full flex-col items-start gap-4 rounded-xl border border-neutral-80 bg-[#F8FAF3] p-4 md:gap-6 md:rounded-2xl md:p-6">
      {/* Company Info Section */}
      <div className="flex w-full flex-col items-start gap-4 rounded-xl bg-white p-4 md:flex-row md:items-center md:gap-6 md:p-6">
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
                alt="Company logo"
              />
            </div>
          </div>
          <p className="text-[0.7rem] font-medium text-primary-20 md:text-xs">
            Profile {completionPercent}% complete
          </p>
        </div>

        <div className="flex min-w-0 flex-col gap-1 md:gap-2">
          <h2
            className={`text-[1.2rem] font-semibold leading-snug ${
              hasCompanyName ? "text-primary-10" : "italic text-neutral-50"
            }`}
          >
            {companyName}
          </h2>
          <p
            className={`text-sm md:text-base ${
              hasCompanyDescription
                ? "text-neutral-60"
                : "italic text-neutral-50"
            }`}
          >
            {companyDescription}
          </p>
        </div>
      </div>

      {/* Personal Information Section */}
      <div className="flex w-full flex-col gap-4 rounded-xl bg-white p-4 md:gap-6 md:p-6">
        <h2 className="text-[1.2rem] font-semibold leading-snug text-primary-10">
          Personal Information
        </h2>

        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              label: "First Name",
              value: profileData?.name,
              empty: "Not provided",
            },
            {
              label: "Last Name",
              value: profileData?.last_name,
              empty: "Not provided",
            },
            { label: "Email", value: profileData?.email, empty: "Not provided" },
            {
              label: "Phone Number",
              value: profileData?.phone,
              empty: "Not provided",
            },
            {
              label: "Industry",
              value: profileData?.industry,
              empty: "Not specified",
            },
            {
              label: "Website",
              value: profileData?.website,
              empty: "No website added yet",
            },
            {
              label: "Company Size",
              value: profileData?.company_size
                ? `${profileData.company_size} employees`
                : "",
              empty: "Company size not specified",
            },
            {
              label: "Location",
              value: profileData?.location,
              empty: "Not specified",
            },
          ].map((item, index) => {
            const hasVal = Boolean(item.value && String(item.value).trim());
            const display = hasVal ? item.value : item.empty;
            return (
              <div key={index} className="flex flex-col gap-1">
                <h3 className="text-sm font-medium text-primary-10 md:text-base">
                  {item.label}
                </h3>
                <p
                  className={`truncate text-sm md:text-base ${
                    hasVal ? "text-neutral-60" : "italic text-neutral-50"
                  }`}
                >
                  {display}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Social Media Section */}
      <div className="flex w-full flex-col gap-4 rounded-xl bg-white p-4 md:gap-6 md:p-6">
        <h2 className="text-[1.2rem] font-semibold leading-snug text-primary-10">
          Social Media Information
        </h2>

        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Linkedin", value: profileData?.linkedin },
            { label: "Twitter", value: profileData?.twitter },
            { label: "Facebook", value: profileData?.facebook },
          ].map((item, index) => {
            const hasVal = Boolean(item.value && String(item.value).trim());
            const display = hasVal
              ? item.value
              : "No link added yet";
            return (
              <div key={index} className="flex flex-col gap-1">
                <h3 className="text-sm font-medium text-primary-10 md:text-base">
                  {item.label}
                </h3>
                <p
                  className={`truncate text-sm md:text-base ${
                    hasVal ? "text-neutral-60" : "italic text-neutral-50"
                  }`}
                >
                  {display}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
