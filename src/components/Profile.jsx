import { useGetProfileQuery } from "../redux/profileSlice";

export default function Profile() {
  const { data: profileData } = useGetProfileQuery();

  return (
    <div className="flex w-full flex-row items-center justify-start gap-[0.75rem] self-start text-white">
      <div className="h-auto w-fit">
        <img
          src={
            profileData?.photo
              ? profileData?.photo
              : "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png"
          }
          className="h-[2.75rem] w-[2.75rem] rounded-[2.26381rem]"
        />
      </div>

      <div className="flex flex-1 flex-col items-start justify-start">
        <p className="text-Regular-Body-Medium text-[#B3B3B3]">
          {profileData?.user_class ? profileData?.user_class : "admin"}
        </p>
        <p className="text-Regular-Title-Medium text-white">
          {profileData?.name ? profileData?.name : "admin"}
        </p>
      </div>
    </div>
  );
}
