/* eslint-disable react/prop-types */
import { TriangleAlert } from "lucide-react";
import { SETTINGS_PANEL_SURFACE } from "../../employee/EmployeeSettings/constants";

const DeleteAccount = ({ setIsOverlay, setIsProfileOverlay }) => {
  return (
    <div className="flex w-full flex-col gap-[1.5rem]">
      <div className={`flex flex-col gap-[1rem] ${SETTINGS_PANEL_SURFACE}`}>
        <div className="flex items-end gap-[1rem]">
          <TriangleAlert className="h-[1.5rem] w-[1.5rem] text-error-50 md:h-[2rem] md:w-[2rem]" />
          <h4 className="text-Semi-bold-Title-Medium text-neutral-40 md:text-Semi-bold-Title-Large">
            Delete Account
          </h4>
        </div>
        <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
          Once you delete your account, all data will be permanently removed.
        </p>
        <div className="flex w-full justify-start">
          <button
            type="button"
            onClick={() => setIsOverlay(true)}
            className="inline-flex items-center justify-center gap-1 rounded-[6.25rem] bg-error-50 px-2 py-1 text-Medium-Body-Small text-white md:gap-[0.625rem] md:px-[1.5rem] md:py-[0.75rem] md:text-Medium-Body-Medium"
          >
            Delete Account
          </button>
        </div>
      </div>

      <div className={`flex flex-col gap-[1rem] ${SETTINGS_PANEL_SURFACE}`}>
        <div className="flex items-end gap-[1rem]">
          <TriangleAlert className="h-[1.5rem] w-[1.5rem] text-error-50 md:h-[2rem] md:w-[2rem]" />
          <h4 className="text-Semi-bold-Title-Medium text-neutral-40 md:text-Semi-bold-Title-Large">
            Deactivate Account
          </h4>
        </div>
        <p className="text-wrap text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
          Deactivating your profile will permanently remove your account and all
          associated data after 30 days. <br /> Are you sure you want to
          continue?
        </p>
        <div className="flex w-full justify-start">
          <button
            type="button"
            onClick={() => setIsProfileOverlay(true)}
            className="inline-flex w-auto max-w-full items-center justify-center gap-1 rounded-[6.25rem] bg-error-50 px-2 py-1 text-Medium-Body-Small text-white md:w-[15.1875rem] md:max-w-none md:gap-[0.625rem] md:px-[1.5rem] md:py-[0.75rem] md:text-Medium-Body-Medium"
          >
            Deactivate Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteAccount;
