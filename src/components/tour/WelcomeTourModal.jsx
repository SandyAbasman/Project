import { X, Play } from "lucide-react";

export default function WelcomeTourModal({
  open,
  onSkip,
  onStart,
  onClose,
  title = "Welcome to Uwa",
  description = "Would you like a quick tour to help you get started? We'll show you the key features and how to make the most of our platform.",
  titleId = "tour-welcome-title",
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[10050] flex items-center justify-center bg-[rgba(147,147,147,0.5)] px-4 py-6"
      role="presentation"
      aria-hidden={!open}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex w-full max-w-[30rem] flex-col gap-8 rounded-2xl border border-primary-70 bg-white p-6 shadow-[0px_4px_4px_rgba(147,147,147,0.4)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex w-full flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <h2
              id={titleId}
              className="text-Semi-bold-Title-Large leading-7 text-neutral-10"
            >
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 p-1 text-neutral-40 transition-colors hover:text-neutral-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-70"
              aria-label="Close"
            >
              <X className="size-6" aria-hidden />
            </button>
          </div>
          <p className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
            {description}
          </p>
        </div>

        <div className="flex w-full flex-wrap items-center justify-end gap-4">
          <button
            type="button"
            onClick={onSkip}
            className="flex min-h-[3rem] min-w-[10rem] flex-1 items-center justify-center rounded-[100px] border border-[#1d2939] bg-white px-6 py-3 text-Medium-Body-Large font-medium text-[#1d2939] transition hover:bg-neutral-95 sm:flex-initial"
          >
            Skip for now
          </button>
          <button
            type="button"
            onClick={onStart}
            className="flex min-h-[3rem] min-w-[10rem] flex-1 items-center justify-center gap-2.5 rounded-[100px] bg-primary-40 px-6 py-3 text-Medium-Body-Large font-medium text-white transition hover:bg-primary-50 sm:flex-initial"
          >
            <Play className="size-5 shrink-0" aria-hidden strokeWidth={2} />
            Start Tour
          </button>
        </div>
      </div>
    </div>
  );
}
