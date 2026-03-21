import { Link } from "react-router";
import { Plus } from "lucide-react";
import Button from "../../components/Button";

/**
 * @param {string} [title] - Heading text (skipped when hideTitle is true)
 * @param {string} [description] - Primary body text
 * @param {string | import("react").ReactNode} [subDescription] - Secondary body
 * @param {string} [img] - Illustration URL (defaults to folder icon)
 * @param {{ to: string, label: string }} [action] - Optional link + label for primary button
 * @param {boolean} [hideTitle] - Hide the title heading (e.g. when PageTitle is above)
 * @param {import("react").ReactNode} [children] - Extra actions / content below copy
 */
export function EmptyState({
  title,
  description,
  action,
  hideTitle = false,
  img,
  subDescription,
  children,
}) {
  const imageSrc = img ?? "/images/folder-open.svg";

  return (
    <div className="flex w-full max-w-[410px] min-h-[448px] shrink-0 flex-col items-center justify-center gap-6 rounded-3xl border border-dashed border-neutral-60 bg-primary-100 p-6 md:min-h-0 md:max-w-none md:gap-4 md:rounded-lg md:border-2 md:border-neutral-80 md:px-6 md:py-8">
      <img
        src={imageSrc}
        alt=""
        className="h-8 w-8 shrink-0 text-neutral-60"
      />
      <div className="flex flex-col items-center gap-2 text-center">
        {!hideTitle && title != null && title !== "" && (
          <h2 className="text-Semi-bold-Headline-Small text-primary-10">
            {title}
          </h2>
        )}
        {description != null && description !== "" && (
          <p className="max-w-md text-Regular-Body-Large text-neutral-40">
            {description}
          </p>
        )}
        {subDescription != null && (
          <div className="max-w-md text-Regular-Body-Large text-neutral-40">
            {typeof subDescription === "string" ? (
              <p className="whitespace-pre-line">{subDescription}</p>
            ) : (
              subDescription
            )}
          </div>
        )}
      </div>
      {children}
      {action && (
        <Link to={action.to}>
          <Button className="flex items-center justify-center gap-[10px] !rounded-[100px] !bg-primary-40 !px-6 !py-3 text-Medium-Body-Large font-medium text-white hover:!bg-primary-50">
            <Plus size={20} />
            {action.label}
          </Button>
        </Link>
      )}
    </div>
  );
}
