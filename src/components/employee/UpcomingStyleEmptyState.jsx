import { Link } from "react-router";
import { Plus } from "lucide-react";

/** Public asset: `public/images/upcoming _interviews.png` (space in filename). */
export const UPCOMING_STYLE_EMPTY_IMAGE = "/images/upcoming%20_interviews.png";

/** Withdrawal / bank-account empty states — `public/images/empty-bank-account.svg`. */
export const WITHDRAWAL_EMPTY_IMAGE = "/images/empty-bank-account.svg";

/**
 * Empty state matching Upcoming Interviews (Employee dashboard).
 * Figma (upcoming): node 6085-33597.
 * Figma (boxed / payment tabs): node 6098-34670.
 * Figma (withdrawal bank empty): node 4959-29258; caption + CTA: 4959-29262.
 * Figma (support empty): node 6100-37200.
 */
export default function UpcomingStyleEmptyState({
  title,
  description,
  ctaTo = "/employee/searchjobs",
  ctaLabel = "Find Jobs",
  /** When false and `ctaSlot` is not passed, no button/link is shown. */
  showDefaultCta = true,
  /**
   * `true` — hairline border panel (payment tabs).
   * `"elevated"` — white card, 24px radius, soft shadow (withdrawal empty).
   */
  boxed = false,
  /** Single caption line + 8px gap to CTA (Figma 4959-29262). */
  captionOnly = false,
  /** Prefix icon on the default `Link` CTA (not used with `ctaSlot`). */
  showCtaIcon = true,
  /** Replaces default “Find Jobs” link (e.g. modal trigger). */
  ctaSlot = null,
  imageSrc = UPCOMING_STYLE_EMPTY_IMAGE,
}) {
  const elevated = boxed === "elevated";
  const isBoxed = boxed === true || elevated;

  const imgClass = elevated
    ? "h-auto w-full max-w-[min(100%,280px)] object-contain sm:max-w-[300px]"
    : isBoxed
      ? "h-auto w-full max-w-[160px] object-contain sm:max-w-[180px]"
      : "h-auto w-full max-w-[160px] object-contain md:max-w-[180px]";

  const textBlock = captionOnly ? (
    <div className="flex w-full max-w-md flex-col items-center gap-2 text-center">
      <p className="whitespace-pre-wrap text-Regular-Title-Medium leading-6 tracking-[0.15px] text-neutral-40">
        {title}
      </p>
      {ctaSlot != null ? (
        ctaSlot
      ) : showDefaultCta ? (
        <Link
          to={ctaTo}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-40 px-6 py-3 text-Medium-Body-Large tracking-[0.5px] text-white transition-colors hover:bg-primary-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2"
        >
          {showCtaIcon ? (
            <Plus className="size-5 shrink-0" strokeWidth={2.5} aria-hidden />
          ) : null}
          {ctaLabel}
        </Link>
      ) : null}
    </div>
  ) : (
    <>
      <div
        className={
          isBoxed
            ? "flex w-full max-w-md flex-col items-center gap-4 text-center"
            : "flex max-w-[28rem] flex-col items-center gap-1 text-center md:gap-1.5"
        }
      >
        <h3
          className={
            isBoxed
              ? "text-Semi-bold-Headline-Small text-neutral-20"
              : "text-Semi-bold-Title-Medium text-secondary-10 md:text-Semi-bold-Title-Large"
          }
        >
          {title}
        </h3>
        <p
          className={
            isBoxed
              ? "text-Regular-Body-Large tracking-[0.5px] text-neutral-40"
              : "text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large"
          }
        >
          {description}
        </p>
      </div>
      {ctaSlot != null ? (
        ctaSlot
      ) : showDefaultCta ? (
        <Link
          to={ctaTo}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-40 px-6 py-3 text-Medium-Body-Large tracking-[0.5px] text-white transition-colors hover:bg-primary-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2"
        >
          {showCtaIcon ? (
            <Plus className="size-5 shrink-0" strokeWidth={2.5} aria-hidden />
          ) : null}
          {ctaLabel}
        </Link>
      ) : null}
    </>
  );

  const body = (
    <>
      <img
        src={imageSrc}
        alt=""
        className={imgClass}
        width={elevated ? 300 : isBoxed ? 180 : 180}
        height={elevated ? 214 : isBoxed ? 129 : 129}
        decoding="async"
      />
      {textBlock}
    </>
  );

  if (isBoxed) {
    if (elevated) {
      return (
        <div className="w-full rounded-3xl bg-white p-12 shadow-[0px_4px_8px_0px_rgba(179,179,179,0.4)]">
          <div className="flex flex-col items-center justify-center gap-6">
            {body}
          </div>
        </div>
      );
    }
    return (
      <div className="w-full rounded-2xl border-[0.5px] border-neutral-80 bg-primary-100 p-8">
        <div className="flex flex-col items-center justify-center gap-6">
          {body}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8 flex w-full flex-col items-center justify-center gap-8 px-2 py-4 md:gap-5 md:py-1">
      {body}
    </div>
  );
}
