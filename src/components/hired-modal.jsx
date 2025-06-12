import { Bell, X } from "lucide-react";
import { useActOnJobOfferMutation } from "../redux/employeeSlice";
import { toast } from "react-toastify";

export const HiredModal = ({ closeModal, setShowModal, applicationId }) => {
  const [actOnJob, { isLoading }] = useActOnJobOfferMutation();

  console.log(applicationId);

  const handleAction = async (status) => {
    try {
      const res = await actOnJob({
        application_id: applicationId,
        status: status,
      }).unwrap();
      // toast.error(`${res}`);
      toast.error(`${res.detail}`);
      setShowModal(false);
      closeModal(true);
    } catch (error) {
      console.error("Failed to update job status:", error);
      toast.error(`${error.detail}`);

      // Optionally handle error here (e.g. show toast)
    }
  };

  return (
    <div
      onClick={() => setShowModal(false)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
    >
      <div
        className="w-full max-w-md space-y-4 rounded-2xl bg-white shadow-lg"
        onClick={(e) => e.stopPropagation()} // Prevent closing on modal click
      >
        <div className="flex items-center justify-between rounded-tl-2xl rounded-tr-2xl bg-PrimaryColor p-4">
          <div className="flex items-center gap-2">
            <Bell className="text-success-100" />
            <p className="text-Regular-Title-Large text-neutral-100">
              You&apos;ve been hired
            </p>
          </div>
          <button
            onClick={() => {
              closeModal(true);
              setShowModal(false);
            }}
            className="text-success-100"
          >
            <X />
          </button>
        </div>
        <div className="mt-8 flex flex-col space-y-6 p-4">
          <h2 className="flex gap-2">
            <img src="/images/gratulations.svg" alt="congratulations-icon" />
            <span className="text-Regular-Title-Large text-neutral-40">
              Congratulations,
            </span>
            <span className="text-Semi-bold-Title-Large text-neutral-20">
              John!
            </span>
          </h2>
          <div className="space-y-2 text-Regular-Body-Large text-neutral-40">
            <p>
              You&apos;ve been selected for the job{" "}
              <span className="text-Medium-Body-Large text-neutral-20">
                Construction Manager
              </span>{" "}
              by ABC Builders.
            </p>
            <p>Please review the job details and confirm your availability.</p>
          </div>
          <div className="space-y-2 text-Regular-Body-Large text-neutral-40">
            <p className="flex items-center gap-2">
              Start Date:
              <span className="text-Medium-Body-Large text-neutral-20">
                May 10, 2025
              </span>
            </p>
            <p className="flex items-center gap-2">
              Location:
              <span className="text-Medium-Body-Large text-neutral-20">
                Lekki, Lagos
              </span>
            </p>
          </div>
          <p className="text-Regular-Body-Large text-neutral-40">
            Tap Accept to confirm or Reject if you&apos;re unavailable.
          </p>
          <div className="flex items-center justify-between">
            <button
              onClick={() => handleAction("accepted")}
              disabled={isLoading}
              className="w-2/5 rounded-full bg-PrimaryColor px-4 py-3 text-success-100"
            >
              {isLoading ? "Loading..." : "Accept"}
            </button>
            <button
              onClick={() => handleAction("rejected")}
              disabled={isLoading}
              className="w-2/5 rounded-full bg-red-600 px-4 py-3 text-success-100"
            >
              {isLoading ? "Loading..." : "Reject"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
