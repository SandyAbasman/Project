/* eslint-disable react/prop-types */
import { useState } from "react";
import {
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
} from "lucide-react";
import { MobileModalStackedCloseHeader } from "./MobileModalStackedCloseHeader";
import { formatDate } from "../utils/date-formatter";

function CheckListSection({ title, items, variant = "dark" }) {
  let listItems = [];
  if (!items) {
    return null;
  }
  if (typeof items === "string") {
    listItems = items.split("\n").filter((line) => line.trim() !== "");
  } else if (Array.isArray(items)) {
    listItems = items;
  }

  const isLight = variant === "light";

  return (
    <section className={isLight ? "checkListSection" : "checkListSection my-4"}>
      <h3
        className={`checkListTitle ${isLight ? "mb-1 text-Semi-bold-Title-Small" : "mb-2 text-Semi-bold-Title-Large"} ${isLight ? "text-primary-10" : "text-white"}`}
      >
        {title}
      </h3>
      <ul className={`ml-5 list-disc ${isLight ? "space-y-0.5" : "space-y-1"}`}>
        {listItems.map((item, index) => (
          <li
            key={index}
            className={`checkListItem ${isLight ? "text-Regular-Body-Medium leading-snug text-neutral-40" : "text-base text-neutral-80"}`}
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function JobSection({ title, children, content, variant = "dark" }) {
  const isLight = variant === "light";

  return (
    <section className={isLight ? "checkListSection" : "checkListSection my-4"}>
      <h3
        className={`checkListTitle ${isLight ? "mb-1 text-Semi-bold-Title-Small" : "mb-2 text-Semi-bold-Title-Large"} ${isLight ? "text-primary-10" : "text-white"}`}
      >
        {title}
      </h3>
      {content ? (
        <p
          className={`whitespace-pre-line text-wrap ${isLight ? "text-Regular-Body-Medium leading-snug text-neutral-40" : "text-sm text-neutral-80 sm:text-base"}`}
        >
          {content}
        </p>
      ) : (
        children
      )}
    </section>
  );
}

/** Full-screen notification detail — same layout for employer and admin. */
export function NotificationDetailModal({ notification, onClose }) {
  const [displayCheckList, setDisplayCheckList] = useState(false);

  if (!notification) return null;

  const hasJob = Boolean(notification?.job);

  const metaIconClass = "h-[1.25rem] w-[1.25rem] text-primary-90";
  const metaTextClass = "text-Regular-Body-Large text-neutral-90";

  const innerCardClass =
    "w-full rounded-[0.5rem] border border-[#ABABAB] bg-white p-4 md:p-[1.25rem]";
  const innerCardClassTight =
    "w-full rounded-[0.5rem] border border-[#ABABAB] bg-white p-[1.5rem]";

  const linkBtnClass =
    "flex items-center gap-2 text-Medium-Body-Large text-primary-10 transition-colors hover:text-primary-40";

  const jobDetailTitleClass = "text-Medium-Title-Medium text-primary-10";

  const headerBlock = (
    <>
      <MobileModalStackedCloseHeader
        variant="inverse"
        title={notification?.title ?? "Notification"}
        onClose={onClose}
        titleClassName="min-w-0 max-w-full text-wrap break-words text-white"
        closeIconClassName="h-8 w-8 md:h-6 md:w-6"
        className="!px-0 !pt-0"
      />
      <div className="hidden items-start justify-between gap-3 md:flex">
        <h2
          id="notification-detail-title"
          className="min-w-0 flex-1 text-wrap break-words text-Medium-Title-Medium text-white md:text-Medium-Headline-Small"
        >
          {notification?.title ?? "Notification"}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 rounded-md p-0 text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
          aria-label="Close"
        >
          <X className="h-[2rem] w-[2rem] md:h-[1.5rem] md:w-[1.5rem]" />
        </button>
      </div>

      <div className="mt-[0.5rem] flex flex-wrap items-center gap-[1rem]">
        {notification?.job?.user?.company_name && (
          <div className="flex items-center gap-[0.25rem]">
            <Briefcase className={metaIconClass} />
            <p className={metaTextClass}>{notification.job.user.company_name}</p>
          </div>
        )}

        <div className="flex items-center gap-[0.25rem]">
          <MapPin className={metaIconClass} />
          <p className={`${metaTextClass} capitalize`}>
            {notification?.job?.location ?? "Location not specified"}
          </p>
        </div>
        <div className="flex items-center gap-[0.5rem]">
          <Calendar className={metaIconClass} />
          <p className={metaTextClass}>
            {formatDate(notification?.created_at)}
          </p>
        </div>
      </div>
    </>
  );

  const bodyContent = hasJob ? (
    <div
      className={`${
        displayCheckList
          ? "max-h-[50vh] w-full overflow-y-scroll"
          : "h-auto w-full"
      } flex flex-col gap-[1rem]`}
    >
      {displayCheckList ? (
        <div className={innerCardClass}>
          <div className="mb-3 flex w-full justify-end">
            <button
              type="button"
              onClick={() => setDisplayCheckList(false)}
              className={linkBtnClass}
            >
              <ChevronLeft className="h-5 w-5 shrink-0" aria-hidden />
              Back
            </button>
          </div>
          <div className="flex flex-col gap-3 md:gap-4">
            <JobSection
              variant="light"
              title="Description"
              content={notification?.job?.description}
            />
            <CheckListSection
              variant="light"
              title="Responsibilities"
              items={notification?.job?.responsibilities}
            />
            <CheckListSection
              variant="light"
              title="Qualifications"
              items={notification?.job?.qualifications}
            />
            <CheckListSection
              variant="light"
              title="Compensation"
              items={notification?.job?.compensation}
            />
          </div>
        </div>
      ) : (
        <div className={innerCardClassTight}>
          <div className="flex w-full items-center justify-between">
            <h3 className={jobDetailTitleClass}>Application Details</h3>

            <button
              type="button"
              onClick={() => setDisplayCheckList(true)}
              className={linkBtnClass}
            >
              Next
              <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
            </button>
          </div>

          <div className="mt-3 flex flex-col gap-1 text-Regular-Body-Medium leading-snug normal-case text-neutral-40">
            <p>POSITION: {notification?.job?.title}</p>
            <p>
              TYPE:
              {notification?.job?.type === "part_time"
                ? " Part Time"
                : notification?.job?.type === "full_time"
                  ? " Full Time"
                  : " Contract"}{" "}
            </p>
          </div>
        </div>
      )}
    </div>
  ) : (
    <div className={innerCardClassTight}>
      <p className="whitespace-pre-line text-Regular-Body-Large text-neutral-40">
        {notification?.description ?? "No additional details."}
      </p>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 px-2 py-4 md:px-0 md:py-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="notification-detail-title"
    >
      <div
        className="my-[1rem] flex h-auto w-full max-w-[54.5rem] flex-col gap-12 rounded-[1rem] bg-primary-20 p-6 md:p-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-b-primary-70 pb-[1rem]">
          {headerBlock}
        </div>
        {bodyContent}
      </div>
    </div>
  );
}
