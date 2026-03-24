import { useState, useRef, useEffect } from "react";
import { Calendar, ChevronDown, Clock, Video, X } from "lucide-react";
import Button from "../../../components/Button";

const INTERVIEW_OPTIONS = [
  { value: "virtual", label: "Virtual Interview" },
  { value: "onsite", label: "Onsite Interview" },
];

const fieldShellClass =
  "rounded-lg border border-primary-70 p-3 [color-scheme:dark]";

/** Message field shell — Figma 1442:31587 (mobile): p-4, min height ~186px. */
const messageFieldShellClass =
  "rounded-lg border border-primary-70 py-3 px-0 [color-scheme:dark] max-md:min-h-[186px] max-md:p-4";

const inputInCardClass =
  "min-w-0 flex-1 border-0 bg-transparent p-0 font-inter text-Regular-Body-Large tracking-wide text-white placeholder:text-primary-80 focus:outline-none focus:ring-0";

const InterviewInviteModal = ({
  candidate,
  setSheduleInterview,
  onScheduleInterview,
}) => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [interviewType, setInterviewType] = useState("virtual");
  const [interviewLink, setInterviewLink] = useState("");
  const [message, setMessage] = useState(
    `Hello!\n\nI'd like to invite you for an interview for the position of ${candidate?.job?.title ?? "the role"}.`,
  );
  const [interviewMenuOpen, setInterviewMenuOpen] = useState(false);
  const interviewTypeMenuRef = useRef(null);

  useEffect(() => {
    const onPointerDown = (e) => {
      if (
        interviewTypeMenuRef.current &&
        !interviewTypeMenuRef.current.contains(e.target)
      ) {
        setInterviewMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onScheduleInterview({
      date,
      time,
      interviewType,
      interviewLink,
      message,
    });
  };

  const profileSubtitle =
    candidate?.job?.title ||
    candidate?.user?.current_role ||
    candidate?.user?.job ||
    candidate?.user?.email ||
    "—";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">
      <div
        className="scrollbar-hide flex max-h-[95vh] w-full max-w-[min(100%,35rem)] flex-col gap-8 overflow-y-auto rounded-[16px] border border-[#757575] bg-primary-20 p-8 shadow-lg max-md:max-w-[min(100%,21rem)] sm:max-w-[37rem] md:gap-4 md:rounded-2xl md:p-5 md:max-w-[41rem] lg:max-w-[45rem]"
        role="dialog"
        aria-labelledby="interview-invite-title"
      >
        {/* Header — desktop 1442:29143; mobile 1442:31573 */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#b3b3b3] pb-4 max-md:pb-6">
          <h2
            id="interview-invite-title"
            className="font-inter text-Semi-bold-Headline-Small text-white max-md:text-Semi-bold-Title-Large"
          >
            Invite to interview
          </h2>
          <button
            type="button"
            onClick={() => setSheduleInterview(false)}
            className="rounded-md p-1 text-white transition-colors hover:bg-white/10 hover:text-primary-95"
            aria-label="Close"
          >
            <X className="size-6" strokeWidth={2} />
          </button>
        </div>

        <div className="flex flex-col gap-6 md:gap-5">
          {/* Candidate — desktop 1442:29148; mobile 1442:31578 */}
          <div className="flex items-center gap-4">
            <img
              src={candidate?.user?.photo || "/no_photo.jpg"}
              className="size-12 shrink-0 rounded-full object-cover ring-2 ring-white/20 md:size-20"
              alt=""
            />
            <div className="flex min-w-0 flex-col gap-1">
              <p className="truncate font-inter text-Semi-bold-Title-Medium text-primary-100">
                {candidate?.user?.name ?? "Candidate"}
              </p>
              <p className="truncate font-inter text-Regular-Body-Large tracking-wide text-primary-95">
                {profileSubtitle}
              </p>
            </div>
          </div>

          <form className="flex flex-col gap-6 md:gap-4" onSubmit={handleSubmit}>
            {/* Message — desktop 1442:29157; mobile 1442:31585–31587 */}
            <div className="flex flex-col gap-4">
              <label
                htmlFor="interview-message"
                className="font-inter text-Medium-Body-Large tracking-wide text-white"
              >
                Message
              </label>
              <div className={messageFieldShellClass}>
                <textarea
                  id="interview-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="min-h-[6.25rem] w-full resize-y bg-transparent px-2 py-0 font-inter text-Regular-Body-Large tracking-wide text-white placeholder:text-primary-80 focus:outline-none focus:ring-2 focus:ring-primary-70 focus:ring-offset-0 max-md:min-h-[8rem] max-md:px-0 max-md:font-inter max-md:text-Regular-Body-Medium max-md:leading-5 md:px-2"
                  placeholder="Write your invitation message…"
                />
              </div>
            </div>

            {/* Date / Time / Interview — Figma 3924:15053, 3924:15063, 3924:15088 */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-4">
              <div
                className={`${fieldShellClass} flex min-h-[5rem] flex-col justify-center gap-1.5`}
              >
                <span className="font-inter text-Medium-Body-Large tracking-wide text-white">
                  Date
                </span>
                <div className="flex items-center gap-2">
                  <Calendar
                    className="size-5 shrink-0 text-white"
                    aria-hidden
                  />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={inputInCardClass}
                  />
                </div>
              </div>

              <div
                className={`${fieldShellClass} flex min-h-[5rem] flex-col justify-center gap-1.5`}
              >
                <span className="font-inter text-Medium-Body-Large tracking-wide text-white">
                  Time
                </span>
                <div className="flex items-center gap-2">
                  <Clock className="size-5 shrink-0 text-white" aria-hidden />
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className={inputInCardClass}
                  />
                </div>
              </div>

              <div
                className={`${fieldShellClass} flex min-h-[5rem] flex-col justify-center gap-1.5`}
              >
                <span className="font-inter text-Medium-Body-Large tracking-wide text-white">
                  Interview
                </span>
                <div className="flex items-center gap-2">
                  <Video className="size-5 shrink-0 text-white" aria-hidden />
                  <div
                    className="relative min-w-0 flex-1"
                    ref={interviewTypeMenuRef}
                  >
                    <button
                      type="button"
                      onClick={() => setInterviewMenuOpen((o) => !o)}
                      className="flex w-full min-w-0 cursor-pointer items-center gap-2 rounded-sm text-left font-inter text-Regular-Body-Large text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-70"
                      aria-expanded={interviewMenuOpen}
                      aria-haspopup="listbox"
                      aria-label="Interview type"
                    >
                      <span className="min-w-0 flex-1 truncate">
                        {
                          INTERVIEW_OPTIONS.find((o) => o.value === interviewType)
                            ?.label
                        }
                      </span>
                      <ChevronDown
                        className={`size-4 shrink-0 text-white transition-transform ${interviewMenuOpen ? "rotate-180" : ""}`}
                        aria-hidden
                      />
                    </button>
                    {interviewMenuOpen ? (
                      <ul
                        role="listbox"
                        className="absolute left-0 right-0 top-full z-[60] mt-1 max-h-60 overflow-auto rounded-lg border border-neutral-200 bg-white py-1 shadow-lg"
                      >
                        {INTERVIEW_OPTIONS.map((opt) => (
                          <li key={opt.value} role="presentation">
                            <button
                              type="button"
                              role="option"
                              aria-selected={interviewType === opt.value}
                              className={`w-full px-4 py-2.5 text-left font-inter text-Regular-Body-Large text-primary-10 hover:bg-primary-98 ${
                                interviewType === opt.value
                                  ? "bg-primary-98 font-medium"
                                  : ""
                              }`}
                              onClick={() => {
                                setInterviewType(opt.value);
                                setInterviewMenuOpen(false);
                              }}
                            >
                              {opt.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>

            {interviewType === "virtual" ? (
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="interview-link"
                  className="font-inter text-Medium-Body-Large tracking-wide text-white"
                >
                  Interview Link
                </label>
                <div className={fieldShellClass}>
                  <input
                    id="interview-link"
                    type="url"
                    value={interviewLink}
                    onChange={(e) => setInterviewLink(e.target.value)}
                    placeholder="https://…"
                    className="w-full bg-transparent font-inter text-Regular-Body-Large tracking-wide text-white placeholder:text-primary-80 focus:outline-none focus:ring-2 focus:ring-primary-70 focus:ring-offset-0"
                  />
                </div>
              </div>
            ) : null}

            <div className="flex justify-end pt-1 max-md:pt-0">
              <Button
                type="submit"
                className="!rounded-full !border-transparent !bg-primary-40 !px-6 !py-2.5 !font-inter !text-Medium-Body-Large !tracking-wide !text-white hover:!bg-primary-50 max-md:!w-[10.5625rem] max-md:!py-1.5 max-md:!text-Medium-Body-Small max-md:!leading-4"
              >
                Schedule Interview
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default InterviewInviteModal;
