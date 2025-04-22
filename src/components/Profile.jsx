import { useGetProfileQuery } from "../redux/profileSlice";

export default function Profile() {
  // Force refetch on every mount (page reload) and on focus/reconnect as needed
  const { data: profileData } = useGetProfileQuery(undefined, {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });

  // If you need to manually trigger a refetch at any point, just call refetch()

  const avatarSrc =
    profileData?.photo ||
    "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png";

  return (
    <div className="flex w-full items-center gap-3 text-white">
      <div className="flex-shrink-0">
        <img
          src={avatarSrc}
          alt="User avatar"
          className="h-11 w-11 rounded-full object-cover md:h-12 md:w-12"
        />
      </div>
      <div className="flex flex-1 flex-col">
        <p className="text-Regular-Body-Medium text-[#B3B3B3]">
          {profileData?.user_class}
        </p>
        <p className="text-Regular-Title-Medium">
          {profileData?.name} {profileData?.last_name}
        </p>
      </div>
    </div>
  );
}
