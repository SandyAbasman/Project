import { createPortal } from "react-dom";
import { TriangleAlert } from "lucide-react";

const BulkRequestDeleteOverlay = ({ onConfirm, onCancel, isDeleting }) => {
  const overlay = (
    <div className="fixed inset-0 z-[130] flex items-center justify-center bg-[#93939380]/80 p-4">
      <div className="mx-[1rem] w-full max-w-[27rem] rounded-[1rem] bg-white p-[1rem] md:p-[1.5rem]">
        <div className="flex gap-[1rem]">
          <TriangleAlert className="h-[1.5rem] w-[1.5rem] text-error-50 md:h-[2rem] md:w-[2rem]" />
          <div className="flex flex-col gap-[0.5rem]">
            <h3 className="text-Semi-bold-Title-Medium text-neutral-40 md:text-Semi-bold-Title-Large">
              Delete Request
            </h3>
            <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
              Are you sure you want to permanently delete this bulk labour request?
            </p>
          </div>
        </div>
        <div className="mt-[1rem] flex flex-col gap-[1rem] md:flex-row md:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="w-full rounded-[6.25rem] border border-neutral-40 bg-white px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-neutral-40 hover:border-neutral-20 hover:text-neutral-20 md:w-[10.1875rem]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="w-full rounded-[6.25rem] bg-error-50 px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-white hover:bg-error-40 hover:text-white disabled:opacity-60 md:w-auto"
          >
            Delete Request
          </button>
        </div>
      </div>
    </div>
  );

  if (typeof document === "undefined") {
    return overlay;
  }

  return createPortal(overlay, document.body);
};

export default BulkRequestDeleteOverlay;

