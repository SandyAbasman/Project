import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { useGetProfileQuery } from "../redux/profileSlice";

function profileHrefForPathname(pathname) {
  const role = pathname.split("/")[1]?.toLowerCase() ?? "";
  if (role === "employer" || role === "employee") return `/${role}/profile`;
  return null;
}

/** Match app-wide placeholder used in profile screens. */
const AVATAR_FALLBACK =
  "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png";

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

export default function Profile({ compact = false }) {
  const { pathname } = useLocation();
  const profileTo = profileHrefForPathname(pathname);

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

  const linkClass =
    "outline-none transition-opacity hover:opacity-95 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-primary-80 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-10";

  if (compact) {
    const frame = (
      <div className="flex min-w-0 justify-start text-white">
        <div className="shrink-0">
          <img
            src={avatarSrc}
            alt="User avatar"
            className="h-10 w-10 rounded-full object-cover md:h-11 md:w-11"
            referrerPolicy={
              isExternalPhotoUrl(avatarSrc) ? "no-referrer" : undefined
            }
            onError={() => setImgFailed(true)}
          />
        </div>
      </div>
    );

    if (!profileTo) return frame;

    return (
      <NavLink
        to={profileTo}
        className={({ isActive }) =>
          `relative z-0 inline-flex w-fit min-w-0 max-w-full rounded-full ${linkClass} ${isActive ? "opacity-100" : ""}`
        }
        aria-label="Go to your profile"
      >
        {frame}
      </NavLink>
    );
  }

  const body = (
    <>
      <div className="shrink-0">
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
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="truncate text-Regular-Body-Medium text-[#B3B3B3]">
          {toTitleCase(profileData?.user_class)}
        </p>
        <p className="truncate text-Regular-Title-Medium">
          {profileData?.name} {profileData?.last_name}
        </p>
      </div>
    </>
  );

  if (!profileTo) {
    return (
      <div className="flex w-full min-w-0 items-center gap-3 text-white">
        {body}
      </div>
    );
  }

  return (
    <NavLink
      to={profileTo}
      className={({ isActive }) =>
        `flex w-full min-w-0 items-center gap-3 rounded-xl text-white ${linkClass} ${isActive ? "opacity-100" : ""}`
      }
      aria-label="Go to your profile"
    >
      {body}
    </NavLink>
  );
}
