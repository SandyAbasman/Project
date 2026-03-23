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

const ProfileData = ({ profileData }) => {
  return (
    <div className="flex w-full flex-col items-start gap-4 rounded-xl border border-neutral-80 bg-[#F8FAF3] p-4 md:gap-6 md:rounded-2xl md:p-6">
      {/* Company Info Section */}
      <div className="flex w-full flex-col items-start gap-4 rounded-xl bg-white p-4 md:flex-row md:items-center md:gap-6 md:p-6">
        <div className="flex-shrink-0">
          <img
            src={
              profileData?.photo ||
              "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png"
            }
            className="h-16 w-16 rounded-full object-cover md:h-28 md:w-28"
            alt="Company logo"
          />
        </div>

        <div className="flex flex-col gap-1 md:gap-2">
          <h2 className="text-[1.2rem] font-semibold leading-snug text-primary-10">
            {profileData?.company_name}
          </h2>
          <p className="text-sm text-neutral-60 md:text-base">
            {profileData?.company_description}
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
            { label: "First Name", value: profileData?.name },
            { label: "Last Name", value: profileData?.last_name },
            { label: "Email", value: profileData?.email },
            { label: "Phone Number", value: profileData?.phone },
            { label: "Industry", value: profileData?.industry },
            { label: "Website", value: profileData?.website },
            {
              label: "Company Size",
              value: `${profileData?.company_size ? profileData?.company_size : "-"} employees`,
            },
            { label: "Location", value: profileData?.location },
          ].map((item, index) => (
            <div key={index} className="flex flex-col gap-1">
              <h3 className="text-sm font-medium text-primary-10 md:text-base">
                {item.label}
              </h3>
              <p className="truncate text-sm text-neutral-60 md:text-base">
                {item.value || "-"}
              </p>
            </div>
          ))}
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
          ].map((item, index) => (
            <div key={index} className="flex flex-col gap-1">
              <h3 className="text-sm font-medium text-primary-10 md:text-base">
                {item.label}
              </h3>
              <p className="truncate text-sm text-neutral-60 md:text-base">
                {item.value || "-"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
