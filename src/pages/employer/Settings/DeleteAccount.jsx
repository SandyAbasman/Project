/* eslint-disable react/prop-types */
import { TriangleAlert } from "lucide-react";

const DeleteAccount = ({ setIsOverlay, setIsProfileOverlay }) => {
  return (
    <div className="flex w-full flex-col gap-[1rem] md:gap-[1.5rem]">
      <div className="flex flex-col gap-[1rem] rounded-lg bg-white p-[1rem] shadow-md md:p-[1.5rem]">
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
            className="flex items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-error-50 px-[1.5rem] py-[0.75rem] text-white md:w-auto"
          >
            Delete Account
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-[1rem] rounded-lg bg-white p-[1rem] shadow-md md:p-[1.5rem]">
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
            className="flex w-full items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-error-50 px-[1.5rem] py-[0.75rem] text-white md:w-[15.1875rem]"
          >
            Deactivate Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteAccount;
