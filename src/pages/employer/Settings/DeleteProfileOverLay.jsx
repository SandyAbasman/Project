/* eslint-disable react/prop-types */
import { useNavigate } from "react-router";
import { TriangleAlert } from "lucide-react";
import { toast } from "react-toastify";
import { useDeleteProfileMutation } from "../../../redux/profileSlice";

const DeleteProfileOverLay = ({ setIsProfileOverlay }) => {
  const [deleteProfile] = useDeleteProfileMutation();
  const navigate = useNavigate();

  const handleDelete = async () => {
    try {
      const response = await deleteProfile(true).unwrap();
      console.log(response);
      toast.success("Profile deleted successfully", {
        className: "bg-green-100 text-green-800",
      });
      if (response) {
        navigate("/");
      }
      setIsProfileOverlay(false);
    } catch (err) {
      toast.error(err.data?.message || "Failed to delete profile", {
        className: "bg-red-100 text-red-800",
      });
      console.error("Delete failed:", err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 p-4">
      <div className="mx-[1rem] w-full max-w-[27rem] rounded-[1rem] bg-white p-[1rem] md:p-[1.5rem]">
        <div className="flex gap-[1rem]">
          <TriangleAlert className="h-[1.5rem] w-[1.5rem] text-error-50 md:h-[2rem] md:w-[2rem]" />
          <div className="flex flex-col gap-[0.5rem]">
            <h3 className="text-Semi-bold-Title-Medium text-neutral-40 md:text-Semi-bold-Title-Large">
              Deactivate Account
            </h3>
            <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
              Are you sure you want to deactivate your Account?
            </p>
          </div>
        </div>
        <div className="mt-[1rem] flex flex-col gap-[1rem] md:flex-row md:justify-end">
          <button
            type="button"
            onClick={() => setIsProfileOverlay(false)}
            className="flex w-full items-center justify-center rounded-[6.25rem] border border-neutral-40 bg-white px-[1.5rem] py-[0.75rem] text-Regular-Body-Small text-neutral-40 hover:border-neutral-20 hover:text-neutral-20 md:w-[15.1875rem]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="flex w-full items-center justify-center gap-[0.625rem] text-nowrap rounded-[6.25rem] bg-error-50 px-[1.5rem] py-[0.75rem] text-Regular-Body-Small text-white hover:bg-error-40 hover:text-white md:w-[15.1875rem]"
          >
            Deactivate Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteProfileOverLay;
