import { X } from "lucide-react";

const SuccessModal = ({ onClose, description }) => {
  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 p-4"
        onClick={onClose}
      ></div>

      <div className="fixed left-1/2 top-1/2 z-50 w-[98%] -translate-x-1/2 -translate-y-1/2 md:w-auto lg:pl-[12rem]">
        <div className="w-full rounded-xl bg-primary-20 p-4 md:p-[4rem] lg:mx-auto lg:w-[55rem]">
          <div className="mb-6 flex w-full items-start justify-end border-b border-b-[#B3B3B3] p-4 md:pb-4">
            <button onClick={onClose}>
              <X className="text-primary-100" />
            </button>
          </div>
          <div className="flex flex-col items-center gap-8">
            <h1 className="text-Medium-Display-Small text-primary-100">
              Congratulations!
            </h1>
            {/* <div className="h-auto w-full bg-black"> */}
            <img src="/images/success.png" alt="success" />
            {/* </div> */}

            <div className="flex flex-col">
              <p className="text-center text-Regular-Body-Large text-white">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SuccessModal;

// const SuccessModal = ({ jobData }) => {
//   return (
//     <>
//       <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 p-4"></div>

//       <div className="fixed left-1/2 top-1/2 z-50 w-[98%] -translate-x-1/2 -translate-y-1/2 md:w-auto lg:pl-[12rem]">
//         <div className="w-full rounded-xl bg-primary-20 md:p-[4rem] lg:mx-auto lg:w-[55rem]">
//           {/* <div className="mb-6 flex w-full items-start justify-end border-b border-b-[#B3B3B3] pb-4"> */}
//           {/* <button onClick={onClose}>
//               <X className="text-primary-100" />
//             </button> */}
//           {/* </div> */}
//           <div className="flex flex-col items-center gap-8">
//             <h1 className="text-Medium-Display-Small text-primary-100">
//               Congratulations!
//             </h1>
//             <img src="/images/success.png" alt="success" />
//             <div className="flex flex-col">
//               <p className="text-center text-Regular-Body-Large text-white">
//                 Your application for {jobData.title} been submitted
//                 successfully!
//               </p>
//               <p className="text-center text-Regular-Body-Large text-white">
//                 Our team will review your application, and you’ll be contacted
//                 via email or phone within 7 business days.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };
