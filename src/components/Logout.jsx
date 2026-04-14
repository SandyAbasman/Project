import { useNavigate } from "react-router";
import { removeToken } from "../utils/token";
import { useState } from "react";
import { createPortal } from "react-dom";
import Loading from "./Loading";
import { TriangleAlert } from "lucide-react";

export default function Logout({ compact = false }) {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      removeToken();
      navigate("/");
    }, 100);
    setShowModal(false);
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 py-8"
      // className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
      onClick={() => !isLoggingOut && setShowModal(false)}
    >
      <div
        className="animate-fade-in-up w-[90%] max-w-md rounded-lg bg-white p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {isLoggingOut ? (
          <div className="flex flex-col items-center justify-center gap-4">
            <p className="text-Semi-bold-Title-Medium text-lg text-primary-40">
              Logging out...
            </p>
            <Loading />
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex gap-[1rem]">
              <TriangleAlert className="h-[1.5rem] w-[1.5rem] text-error-50 md:h-[2rem] md:w-[2rem]" />
              <div className="flex flex-col gap-[0.5rem]">
                <h3 className="text-Semi-bold-Title-Medium text-neutral-40 md:text-Semi-bold-Title-Large">
                  Log Out
                </h3>
                <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
                  Are you sure you want to log out?
                </p>
              </div>
            </div>
            <div className="flex justify-center gap-8">
              <button
                onClick={handleLogout}
                className="w-full rounded-[6.25rem] bg-error-50 px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-white hover:bg-error-40 hover:text-white md:w-auto"
              >
                Yes, Log out
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="w-full rounded-[6.25rem] border border-neutral-40 bg-white px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-neutral-40 hover:border-neutral-20 hover:text-neutral-20 md:w-auto"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <div
        onClick={() => setShowModal(true)}
        className={`flex cursor-pointer gap-[0.625rem] self-stretch rounded-[0.5rem] px-[1rem] py-[0.75rem] text-white hover:bg-primary-40/50 ${
          compact ? "md:justify-center md:px-2" : ""
        }`}
        title="Log out"
      >
        <img src="/images/logout.svg" alt="" className="shrink-0" />
        <p
          className={`text-Medium-Body-Large text-white ${
            compact ? "md:sr-only" : ""
          }`}
        >
          Log Out
        </p>
      </div>

      {showModal &&
        createPortal(modalContent, document.getElementById("modal-root"))}
    </>
  );
}
