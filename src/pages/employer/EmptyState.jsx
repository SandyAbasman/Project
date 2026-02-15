import { Link } from "react-router";
import { Plus } from "lucide-react";
import Button from "../../components/Button";

/**
 * Empty state for Bulk Labor Requests (and related employer flows).
 * Other features can define their own empty state components.
 * @param {string} title - Heading text
 * @param {string} description - Body text
 * @param {{ to: string, label: string }} [action] - Optional link + label for primary button
 */
export function EmptyState({ title, description, action }) {
  return (
    <div className="flex w-full max-w-[410px] min-h-[448px] shrink-0 flex-col items-center justify-center gap-6 rounded-3xl border border-dashed border-neutral-60 bg-primary-100 p-6 md:min-h-0 md:max-w-none md:gap-4 md:rounded-lg md:border-2 md:border-neutral-80 md:px-6 md:py-8">
      <img
        src="/images/folder-open.svg"
        alt=""
        className="h-8 w-8 shrink-0 text-neutral-60"
      />
      <div className="flex flex-col items-center gap-2 text-center">
        <h2 className="text-Semi-bold-Headline-Small text-primary-10">
          {title}
        </h2>
        <p className="max-w-md text-Regular-Body-Large text-neutral-40">
          {description}
        </p>
      </div>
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
