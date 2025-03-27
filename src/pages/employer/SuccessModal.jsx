import { X } from "lucide-react";

const SuccessModal = ({ onClose, description }) => {
  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black bg-opacity-50"
        onClick={onClose}
      ></div>

      <div className="fixed left-1/2 top-1/2 z-50 w-[98%] -translate-x-1/2 -translate-y-1/2 md:w-fit lg:pl-[12rem]">
        <div className="w-full rounded-xl bg-primary-20 p-6 lg:mx-auto lg:w-[600px]">
          <div className="mb-6 flex w-full items-start justify-end border-b border-b-[#B3B3B3] pb-4">
            <button onClick={onClose}>
              <X className="text-primary-100" />
            </button>
          </div>
          <div className="flex flex-col items-center gap-8">
            <h1 className="text-Medium-Title-Large text-primary-100">
              Congratulations!
            </h1>
            <img src="/images/success.png" alt="success" />
            <p className="text-Regular-Body-Large text-primary-100">
              {description}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SuccessModal;
