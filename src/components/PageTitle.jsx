import { Children } from "react";

/**
 * **Mobile action first** — reusable page header layout for `PageTitle`:
 * below `md`, the action row (`children`, e.g. “Back to Jobs”) renders first and is end-aligned;
 * the title + subtitle sit below, start-aligned (`gap-6` between). From `md` up, layout matches the default row (title left, action right).
 *
 * Enable with either `mobileActionFirst` or `mobileActionTop`, or spread `mobileActionFirstLayout`.
 */
export const mobileActionFirstLayout = Object.freeze({
  mobileActionFirst: true,
});

const PageTitle = ({
  tittle,
  subTitle,
  children,
  titleClassName,
  subTitleClassName,
  number,
  className,
  titleBlockClassName,
  /** @deprecated Prefer `mobileActionFirst` — same behavior. */
  mobileActionTop = false,
  /** “Mobile action first”: action (`children`) row above title on small screens; desktop unchanged. */
  mobileActionFirst = false,
}) => {
  const hasAction = Children.count(children) > 0;

  const useMobileActionFirst = mobileActionTop || mobileActionFirst;

  const rootClass = useMobileActionFirst
    ? "flex h-auto w-full flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-4"
    : "flex h-auto w-full flex-row items-start justify-between gap-x-3 gap-y-2 md:items-center md:gap-0";

  const titleBlockClass = useMobileActionFirst
    ? `flex min-w-0 flex-1 flex-col items-start gap-[2px] self-start order-2 w-full md:order-1 md:max-w-[60%] md:flex-none md:w-fit`
    : `flex min-w-0 flex-1 flex-col items-start gap-[2px] self-start md:max-w-[60%] md:flex-none md:w-fit`;

  const actionWrapClass = useMobileActionFirst
    ? "flex shrink-0 items-start order-1 w-full justify-end self-stretch md:order-2 md:w-auto md:justify-start md:self-center"
    : "flex shrink-0 items-start self-start";

  return (
    <div className={`${rootClass} ${className ?? ""}`}>
      <div
        className={`${titleBlockClass} ${titleBlockClassName ?? ""}`}
      >
        <h2
          className={`text-Semi-bold-Title-Large text-primary-10 ${titleClassName ?? ""}`.trim()}
        >
          {tittle}
        </h2>

        {((subTitle != null && subTitle !== "") || number != null) && (
          <p
            className={`flex flex-wrap items-baseline gap-x-2 text-wrap text-Regular-Body-Small text-neutral-40 md:w-fit md:text-nowrap md:text-Regular-Body-Large ${subTitleClassName ?? ""}`}
          >
            {subTitle != null && subTitle !== "" ? (
              <span>{subTitle}</span>
            ) : null}
            {number != null && number !== "" ? (
              <span className="text-Semi-bold-Body-Medium text-primary-40">
                {number}
              </span>
            ) : null}
          </p>
        )}
      </div>
      {hasAction ? (
        <div className={actionWrapClass}>{children}</div>
      ) : null}
    </div>
  );
};

export default PageTitle;
