import { X } from "lucide-react";
import { cn } from "../lib/cn";

const defaultClose =
  "rounded-md p-1 text-neutral-60 hover:bg-neutral-95 hover:text-neutral-20 focus:outline-none focus:ring-2 focus:ring-primary-40 shrink-0";

/** Mobile-only header (`md:hidden`); title size is 2rem on small screens. */
const defaultTitle =
  "font-inter text-[2rem] font-semibold leading-tight tracking-[0.15px] text-primary-10";

const defaultSubtitle =
  "font-inter text-Regular-Body-Small tracking-[0.5px] text-neutral-40";

const inverseClose =
  "rounded-md p-1.5 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 shrink-0";

const inverseTitle =
  "font-inter text-[2rem] font-semibold leading-[2.5rem] text-white";

const inverseSubtitle =
  "mt-1 font-inter text-base font-normal leading-6 tracking-[0.5px] text-white";

/**
 * Mobile-only (`md:hidden`): close (and optional actions) on the first row, end-aligned;
 * title and optional subtitle below, start-aligned. Same rhythm as PageTitle **mobile action first** (`mobileActionFirst` / `mobileActionFirstLayout`).
 */
export function MobileModalStackedCloseHeader({
  onClose,
  closeLabel = "Close",
  className = "",
  /** Extra controls before the close button on the top row (e.g. help icon). */
  headerActions,
  title,
  subTitle,
  titleClassName,
  subTitleClassName,
  closeButtonClassName,
  closeIconClassName = "h-5 w-5",
  /** Use white close styling on dark/colored headers. */
  variant = "default",
  /** Only the top close row (no title/subtitle block). */
  hideTitleBlock = false,
}) {
  const closeCls =
    closeButtonClassName ??
    (variant === "inverse" ? inverseClose : defaultClose);
  const titleCls = cn(
    variant === "inverse" ? inverseTitle : defaultTitle,
    titleClassName,
    "text-[2rem]",
  );
  const subCls =
    subTitleClassName ??
    (variant === "inverse" ? inverseSubtitle : defaultSubtitle);

  return (
    <div
      className={`flex flex-col gap-3 px-4 pt-0 md:hidden ${className}`.trim()}
    >
      <div className="flex w-full shrink-0 items-center justify-end gap-2 self-stretch">
        {headerActions}
        <button
          type="button"
          onClick={onClose}
          className={closeCls}
          aria-label={closeLabel}
        >
          <X className={closeIconClassName} aria-hidden />
        </button>
      </div>
      {!hideTitleBlock ? (
        <div className="flex min-w-0 flex-col items-start gap-[2px] self-start">
          {typeof title === "string" ? (
            <h2 className={titleCls}>{title}</h2>
          ) : (
            title
          )}
          {subTitle != null && subTitle !== "" ? (
            typeof subTitle === "string" ? (
              <p className={subCls}>{subTitle}</p>
            ) : (
              subTitle
            )
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
