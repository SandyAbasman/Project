import { Link } from "react-router";
import Upperlayout from "../../components/Upperlayout";
import Button from "../../components/Button";
import { Check, Edit } from "lucide-react";
import EditProfile from "./EditProfile";
import { useState } from "react";
import { useGetProfileQuery } from "../../redux/profileSlice";

const Profile = () => {
  const [editProfile, setEditprofile] = useState(false);
  const { data: profileData } = useGetProfileQuery();

  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <Upperlayout />

      {/* edit profile */}
      <div className="flex h-auto w-full items-center justify-between">
        <h2 className="text-Semi-bold-Title-Large text-primary-10">
          My Profile
        </h2>

        <Link to={"#"}>
          <Button
            onClick={() => setEditprofile(!editProfile)}
            className="flex bg-transparent text-primary-40"
          >
            <span>{editProfile ? <Check /> : <Edit />}</span>
            {editProfile ? "Done" : "Edit Profile "}
          </Button>
        </Link>
      </div>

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
    <div className="flex h-auto w-full flex-col items-start gap-[1rem] rounded-[1rem] border border-neutral-80 bg-[#F8FAF3] p-[1rem] md:p-[1.5rem]">
      <div className="flex items-start gap-[1rem] self-stretch rounded-[1rem] bg-white p-[1.5rem] md:items-center">
        <div className="h-fit w-fit">
          <img
            src={
              profileData?.photo
                ? profileData?.photo
                : "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png"
            }
            className="h-[2rem] w-[1.98181rem] rounded-[6.25rem] bg-center md:h-[6.875rem] md:w-[6.8125rem]"
          />
        </div>

        <div className="flex flex-col items-start justify-center gap-[0.25rem]">
          <h2 className="text-Semi-bold-Title-Small text-primary-10 md:text-Semi-bold-Title-Large">
            {profileData?.company_name}
          </h2>
          <p className="text-Regular-Body-Small text-neutral-60">
            {profileData?.company_description}
          </p>
        </div>
      </div>

      <div className="flex w-full flex-col items-start gap-[1.5rem] self-stretch rounded-[1rem] bg-white p-[1.5rem]">
        <h2 className="self-stretch text-Semi-bold-Title-Large text-primary-10 md:text-Semi-bold-Title-Large">
          Personal Information
        </h2>

        <div className="flex h-auto w-full flex-col items-start gap-[1rem] self-stretch">
          <div className="flex w-full flex-col gap-[1.5rem] self-stretch md:flex-row md:items-center">
            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-Medium-Title-Medium text-[#334F00]">Email</h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {profileData?.email}
              </p>
            </div>
            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-nowrap text-Medium-Title-Medium text-[#334F00]">
                Phone Number
              </h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {profileData?.phone}
              </p>
            </div>
            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-Medium-Title-Medium text-[#334F00]">
                Industry
              </h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {profileData?.industry}
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-[1.5rem] self-stretch md:flex-row md:items-center">
            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-Medium-Title-Medium text-[#334F00]">
                Website
              </h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {profileData?.website}
              </p>
            </div>
            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-nowrap text-Medium-Title-Medium text-[#334F00]">
                Company Size
              </h3>
              <p className="text-nowrap text-Regular-Body-Small text-neutral-60">
                {profileData?.company_size} employees
              </p>
            </div>
            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-Medium-Title-Medium text-[#334F00]">
                Location
              </h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {profileData?.location}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-auto w-full flex-col items-start gap-[1.5rem] self-stretch rounded-[1rem] bg-white p-[1.5rem]">
        <h2 className="self-stretch text-Semi-bold-Title-Large text-primary-10 md:text-Semi-bold-Title-Large">
          Social Media Information
        </h2>
        <div className="flex h-auto w-full flex-col items-start gap-[1rem] self-stretch">
          <div className="flex h-auto w-full flex-col items-start gap-[0.2rem]">
            <h3 className="text-Medium-Title-Medium text-[#334F00]">
              Linkedin
            </h3>
            <p className="text-Regular-Body-Small text-neutral-60">
              {profileData?.linkedin}
            </p>
          </div>
          <div className="flex h-auto w-full flex-col items-start gap-[0.2rem]">
            <h3 className="text-Medium-Title-Medium text-[#334F00]">Twitter</h3>
            <p className="text-Regular-Body-Small text-neutral-60">
              {profileData?.twitter}
            </p>
          </div>
          <div className="flex h-auto w-full flex-col items-start gap-[0.2rem]">
            <h3 className="text-Medium-Title-Medium text-[#334F00]">
              Facebook
            </h3>
            <p className="text-Regular-Body-Small text-neutral-60">
              {profileData?.facebook}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
