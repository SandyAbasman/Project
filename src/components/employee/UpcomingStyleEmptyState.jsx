import { Link } from "react-router";
import { Plus } from "lucide-react";

/** Public asset: `public/images/upcoming _interviews.png` (space in filename). */
export const UPCOMING_STYLE_EMPTY_IMAGE = "/images/upcoming%20_interviews.png";

/**
 * Empty state matching Upcoming Interviews (Employee dashboard).
 * Figma: https://www.figma.com/design/crPWGkeRtJThpVKvaioToL/webapp-for-UWA?node-id=6085-33597&m=dev
 */
export default function UpcomingStyleEmptyState({
  title,
  description,
  ctaTo = "/employee/searchjobs",
  ctaLabel = "Find Jobs",
}) {
  return (
    <div className="mb-8 flex w-full flex-col items-center justify-center gap-8 px-2 py-4 md:gap-5 md:py-1">
      <img
        src={UPCOMING_STYLE_EMPTY_IMAGE}
        alt=""
        className="h-auto w-full max-w-[220px] object-contain md:max-w-[220px]"
        width={280}
        height={200}
        decoding="async"
      />
      <div className="flex max-w-[28rem] flex-col items-center gap-1 text-center md:gap-1.5">
        <h3 className="text-Semi-bold-Title-Medium text-secondary-10 md:text-Semi-bold-Title-Large">
          {title}
        </h3>
        <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
          {description}
        </p>
      </div>
      <Link
        to={ctaTo}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-40 px-6 py-3 text-Medium-Body-Large text-white transition-colors hover:bg-primary-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2"
      >
        <Plus className="size-5 shrink-0" strokeWidth={2.5} aria-hidden />
        {ctaLabel}
      </Link>
    </div>
  );
}
