import { Link } from "react-router";
import Button from "../../components/Button";
import { Check, Edit } from "lucide-react";
import { useState } from "react";
import { useGetProfileQuery } from "../../redux/profileSlice";
import EditEmployerprofile from "./EditEmployeeprofile";
import Loading from "../../components/Loading";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";

const EmployeeProfile = () => {
  const [editProfile, setEditprofile] = useState(false);
  const { data: profileData } = useGetProfileQuery();

  //   console.log(profileData);

  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit md:px-[1rem]">
      <EmployeeUpperLayout />

      {/* Edit profile toggle */}
      <div className="flex h-auto w-full items-center justify-between">
        <h2 className="text-Semi-bold-Headline-Medium text-primary-10 md:text-Semi-bold-Headline-Large">
          My Profile
        </h2>

        <Link to={"#"}>
          <Button
            onClick={() => setEditprofile(!editProfile)}
            className="flex bg-transparent text-primary-40"
            disabled={editProfile}
          >
            <span>{editProfile ? <Check /> : <Edit />}</span>
            {editProfile ? "Edit Mode" : "Edit Profile "}
          </Button>
        </Link>
      </div>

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

const ProfileData = ({ profileData }) => {
  if (!profileData) {
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  }
  // console.log(profileData);
  return (
    <div className="flex h-auto w-full flex-col items-start gap-[1rem] rounded-[1rem] border border-neutral-80 bg-[#F8FAF3] p-[1rem] md:p-[1.5rem]">
      <div className="flex w-full flex-row items-center gap-4 rounded-xl bg-white p-4 md:flex-row md:items-center md:gap-6 md:p-6">
        <div className="flex-shrink-0">
          <img
            src={
              profileData?.photo ||
              "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png"
            }
            className="h-16 w-16 rounded-full object-cover md:h-28 md:w-28"
            alt="User photo"
          />
        </div>

        <div className="flex flex-col items-start justify-center gap-[0.25rem]">
          <h2 className="text-Semi-bold-Title-Small text-primary-10 md:text-Semi-bold-Title-Large">
            {profileData?.name} {profileData?.last_name}
          </h2>
          <p className="text-Regular-Body-Small text-neutral-60">
            {profileData?.current_role || "No job title"}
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
              <h3 className="text-Medium-Title-Medium text-[#334F00]">
                First Name
              </h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {profileData?.name}
              </p>
            </div>
            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-nowrap text-Medium-Title-Medium text-[#334F00]">
                Last Name
              </h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {profileData?.last_name}
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-[1.5rem] self-stretch md:flex-row md:items-center">
            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-Medium-Title-Medium text-[#334F00]">Email</h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {profileData?.email}
              </p>
            </div>
            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-Medium-Title-Medium text-[#334F00]">
                Phone number
              </h3>
              <p className="text-Regular-Body-Small text-neutral-60">
                {profileData?.phone || "N/A"}
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-[1.5rem] self-stretch md:flex-row md:items-center">
            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-nowrap text-Medium-Title-Medium text-[#334F00]">
                Current role
              </h3>
              <p className="text-nowrap text-Regular-Body-Small text-neutral-60">
                {profileData?.current_role}
              </p>
            </div>

            <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
              <h3 className="text-nowrap text-Medium-Title-Medium text-[#334F00]">
                Years of experience
              </h3>
              <p className="text-nowrap text-Regular-Body-Small text-neutral-60">
                {profileData?.years_of_experience || "N/A"}
              </p>
            </div>
          </div>
          <div className="flex h-auto w-1/3 flex-col gap-[0.25rem]">
            <h3 className="text-Medium-Title-Medium text-[#334F00]">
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
            <h3 className="text-Medium-Title-Medium text-[#334F00]">Skills</h3>
            <div className="flex flex-wrap gap-[0.5rem]">
              {profileData?.skills?.length > 0 ? (
                profileData.skills.map((skill) => (
                  <Button
                    key={skill.id}
                    className="flex bg-[#3B6768] text-Regular-Body-Small text-white"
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
            <h3 className="text-Medium-Title-Medium text-[#334F00]">
              Certifications
            </h3>
            <div className="flex flex-wrap gap-[0.5rem]">
              {profileData?.certifications?.length > 0 ? (
                profileData.certifications.map((certification) => (
                  <Button
                    key={certification.id}
                    className="flex bg-[#3B6768] text-Regular-Body-Small text-white"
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

// const ProfileData = ({ profileData }) => {
//   return (
//     <div className="flex w-full flex-col items-start gap-4 rounded-xl border border-neutral-80 bg-[#F8FAF3] p-4 md:gap-6 md:rounded-2xl md:p-6">
//       {/* Company Info Section */}
//       <div className="flex w-full flex-col items-start gap-4 rounded-xl bg-white p-4 md:flex-row md:items-center md:gap-6 md:p-6">
//         <div className="flex-shrink-0">
//           <img
//             src={
//               profileData?.photo ||
//               "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png"
//             }
//             className="h-16 w-16 rounded-full object-cover md:h-28 md:w-28"
//             alt="Company logo"
//           />
//         </div>

//         <div className="flex flex-col gap-1 md:gap-2">
//           <h2 className="text-lg font-semibold text-primary-10 md:text-2xl">
//             {profileData?.company_name}
//           </h2>
//           <p className="text-sm text-neutral-60 md:text-base">
//             {profileData?.company_description}
//           </p>
//         </div>
//       </div>

//       {/* Personal Information Section */}
//       <div className="flex w-full flex-col gap-4 rounded-xl bg-white p-4 md:gap-6 md:p-6">
//         <h2 className="text-xl font-semibold text-primary-10 md:text-2xl">
//           Personal Information
//         </h2>

//         <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//           {[
//             { label: "Email", value: profileData?.email },
//             { label: "Phone Number", value: profileData?.phone },
//             { label: "Industry", value: profileData?.industry },
//             { label: "Website", value: profileData?.website },
//             {
//               label: "Company Size",
//               value: `${profileData?.company_size} employees`,
//             },
//             { label: "Location", value: profileData?.location },
//           ].map((item, index) => (
//             <div key={index} className="flex flex-col gap-1">
//               <h3 className="text-sm font-medium text-[#334F00] md:text-base">
//                 {item.label}
//               </h3>
//               <p className="truncate text-sm text-neutral-60 md:text-base">
//                 {item.value || "-"}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Social Media Section */}
//       <div className="flex w-full flex-col gap-4 rounded-xl bg-white p-4 md:gap-6 md:p-6">
//         <h2 className="text-xl font-semibold text-primary-10 md:text-2xl">
//           Social Media Information
//         </h2>

//         <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//           {[
//             { label: "Linkedin", value: profileData?.linkedin },
//             { label: "Twitter", value: profileData?.twitter },
//             { label: "Facebook", value: profileData?.facebook },
//           ].map((item, index) => (
//             <div key={index} className="flex flex-col gap-1">
//               <h3 className="text-sm font-medium text-[#334F00] md:text-base">
//                 {item.label}
//               </h3>
//               <p className="truncate text-sm text-neutral-60 md:text-base">
//                 {item.value || "-"}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };
