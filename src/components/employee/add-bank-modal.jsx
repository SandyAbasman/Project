import { useState } from "react";
import { AlertCircle, CircleCheck, Eye, EyeOff, X } from "lucide-react";
import { useCreateAccountMutation, useGetBankNamesQuery } from "../../redux/employeeSlice";
import { toast } from "react-toastify";
import Loading from "../Loading";

export function BankAccountModal({ onClose }) {
    const [createAccount] = useCreateAccountMutation();
    const { data: bankNames, isLoading: isLoadingBankNames } = useGetBankNamesQuery();
    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const bankName = formData.get("bank_name")?.trim();
        const accountNumber = formData.get("account_number")?.trim();
        const securityAnswer = formData.get("security_answer")?.trim();

        if (!bankName || !accountNumber || !securityAnswer) {
            toast.error("Please fill in all fields.");
            return;
        }

        try {
            await createAccount({
                bank_name: bankName,
                account_number: accountNumber,
                security_answer: securityAnswer,
            }).unwrap();
            toast.success("Bank account added successfully!");
            onClose();
            window.location.reload();
        } catch (error) {
            toast.error("Failed to add bank account. Please try again.");
            console.error("Error adding bank account:", error);
        }

    };
    if (isLoadingBankNames) {
        return (
            <div className="grid min-h-screen w-full place-items-center">
                <Loading />
            </div>
        );
    }
    return (
        <>
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
                onClick={onClose}
            ></div>
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-11/12 mx-auto max-w-lg lg:max-w-[800px] lg:pl-[12rem]">
                <div
                    className="bg-primary-20 rounded-xl p-3 text-white overflow-y-scroll scrollbar-hide"
                    style={{ maxHeight: "90vh" }}
                >
                    <div className="p-2">
                        <div className="flex items-start justify-between w-full border-b border-b-[#B3B3B3] mb-6">
                            <h2 className="text-Medium-Title-Large text-primary-95 text-left mb-4">
                                Add withdrawal bank account
                            </h2>
                            <button onClick={onClose}>
                                <X className="text-primary-100" />
                            </button>
                        </div>

                        <div className="bg-accent-95 text-[#663c00] p-3 rounded-md mb-6 flex items-start gap-2">
                            <AlertCircle className="w-5 h-5 text-accent-40 shrink-0 mt-0.5" />
                            <p className="text-sm">
                                Kindly ensure that the account number you&apos;re adding belongs to you.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label
                                    htmlFor="bank-name"
                                    className="block text-left text-sm mb-1.5 text-neutral-60"
                                >
                                    Bank Name
                                </label>
                                <select
                                    id="bank-name"
                                    name="bank_name"
                                    className="w-full p-3 rounded bg-white text-primary-10"
                                    defaultValue=""
                                >
                                    <option value="" disabled>
                                        Select your bank
                                    </option>
                                    {bankNames?.map((bank, index) => (
                                        <option key={index} value={bank}>
                                            {bank}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="account-number"
                                    className="block text-left text-sm mb-1.5 text-neutral-60"
                                >
                                    What Is Your Account Number?
                                </label>
                                <input
                                    type="text"
                                    id="account-number"
                                    name="account_number"
                                    placeholder="e.g., 1234567890"
                                    className="w-full p-3 rounded bg-white text-black"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="security-question"
                                    className="block text-left text-sm mb-1.5 text-neutral-60"
                                >
                                    Your Security Question: What is your favorite food?
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="security-question"
                                        name="security_answer"
                                        placeholder="Enter your answer here"
                                        className="w-full p-3 rounded bg-white text-black pr-10"
                                    />
                                    <button
                                        type="button"
                                        onClick={togglePasswordVisibility}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="w-5 h-5" />
                                        ) : (
                                            <Eye className="w-5 h-5" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-primary-40 hover:bg-[#5c8a10] text-primary-100 py-3 rounded-full !mt-[3rem] flex items-center justify-center gap-2 transition-colors"
                            >
                                <span>Save Bank Details</span>
                                <CircleCheck className="size-4" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
