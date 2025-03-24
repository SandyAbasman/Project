
import { X } from "lucide-react";


const SuccessModal = ({ onClose }) => {
    return (
        <>

            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
                onClick={onClose}
            ></div>


            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 lg:pl-[12rem]">
                <div className="bg-primary-20 rounded-xl p-6 w-full lg:w-[600px] lg:mx-auto">

                    <div className="flex items-start justify-end w-full border-b border-b-[#B3B3B3] mb-6 pb-4">

                        <button onClick={onClose}>
                            <X className="text-primary-100" />
                        </button>
                    </div>
                    <div className="flex flex-col gap-8 items-center">
                        <h1 className="text-Medium-Title-Large text-primary-100">Congratulations!</h1>
                        <img src="/images/success.png" alt="success" />
                        <p className="text-primary-100 text-Regular-Body-Large">Payment Approved Successfully!</p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SuccessModal;