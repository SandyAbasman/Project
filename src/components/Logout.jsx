import { useNavigate } from "react-router";
import { removeToken } from "../utils/token";
import { useState } from "react";
import { createPortal } from "react-dom";
import Loading from "./Loading";
import { toast } from "react-toastify";

export default function Logout() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      removeToken();
      navigate("/");
    }, 2000);
    toast.success("Logged out successfully");
    setShowModal(false);
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
      onClick={() => !isLoggingOut && setShowModal(false)}
    >
      <div
        className="bg-white p-6 rounded-lg shadow-lg w-[90%] max-w-md animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        {isLoggingOut ? (
          <div className="flex flex-col items-center justify-center gap-4">
            <p className="text-lg text-Semi-bold-Title-Medium text-primary-40">Logging out...</p>
            <Loading />
          </div>
        ) : (
          <>
            <p className="text-neutral-40 text-Semi-bold-Title-Large mb-16">
              Are you sure you want to log out?
            </p>
            <div className="flex justify-center gap-8">
              <button
                onClick={handleLogout}
                className="bg-error-50 text-white px-4 py-2 rounded-full hover:bg-error-40"
              >
                Yes, log out
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-200 text-neutral-40 px-4 py-2 border border-neutral-40 rounded-full hover:bg-neutral-95"
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );

  return (
    <>
      <div
        onClick={() => setShowModal(true)}
        className="flex cursor-pointer gap-[0.625rem] self-stretch rounded-[0.5rem] px-[1.5rem] py-[0.75rem] text-white hover:bg-primary-40/50"
      >
        <img src="/images/logout.svg" alt="logout icon" />
        <p className="text-Medium-Body-Large text-white">Log Out</p>
      </div>

      {showModal && createPortal(modalContent, document.getElementById("modal-root"))}
    </>
  );
}
