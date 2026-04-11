import { useEffect, useState } from "react";
import { useGetProfileQuery } from "../redux/profileSlice";

/** Exists in `public/` — `/no_photo.jpg` is not shipped, so avoid broken fallback. */
const AVATAR_FALLBACK = "/images/profileImage.svg";

function isExternalPhotoUrl(url) {
  return typeof url === "string" && /^https?:\/\//i.test(url.trim());
}

function toTitleCase(value) {
  if (value == null || value === "") return "";
  return String(value)
    .trim()
    .split(/[\s_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export default function Profile() {
  const { data: profileData } = useGetProfileQuery(undefined, {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });

  const [imgFailed, setImgFailed] = useState(false);
  const rawPhoto = profileData?.photo;
  const preferredSrc =
    rawPhoto == null || String(rawPhoto).trim() === ""
      ? null
      : String(rawPhoto).trim();
  const avatarSrc = imgFailed || !preferredSrc ? AVATAR_FALLBACK : preferredSrc;

  useEffect(() => {
    setImgFailed(false);
  }, [preferredSrc]);

  return (
    <div className="flex w-full items-center gap-3 text-white">
      <div className="flex-shrink-0">
        <img
          src={avatarSrc}
          alt="User avatar"
          className="h-11 w-11 rounded-full object-cover md:h-12 md:w-12"
          referrerPolicy={
            isExternalPhotoUrl(avatarSrc) ? "no-referrer" : undefined
          }
          onError={() => setImgFailed(true)}
        />
      </div>
      <div className="flex flex-1 flex-col">
        <p className="text-Regular-Body-Medium text-[#B3B3B3]">
          {toTitleCase(profileData?.user_class)}
        </p>
        <p className="text-Regular-Title-Medium">
          {profileData?.name} {profileData?.last_name}
        </p>
      </div>
    </div>
  );
}

//test
