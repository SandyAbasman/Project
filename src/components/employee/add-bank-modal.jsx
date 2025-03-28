import { useState } from "react"
import { AlertCircle, ChevronDown, CircleCheck, Eye, EyeOff, X } from "lucide-react"

export function BankAccountModal({onClose}) {
    const [showPassword, setShowPassword] = useState(false)
    const [selectedBank, setSelectedBank] = useState("")

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword)
    }

    return (
        <>
          <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
                onClick={onClose}
            ></div>
               <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-11/12 mx-auto max-w-lg lg:max-w-[800px] lg:pl-[12rem]">
            <div className="bg-primary-20 rounded-xl p-3 text-white overflow-y-scroll" style={{ maxHeight: '90vh' }}>
                <div className="p-2">
                <div className="flex items-start justify-between w-full border-b border-b-[#B3B3B3] mb-6">
                            <h2 className="text-Medium-Title-Large text-primary-95 text-left mb-4">Add withdrawal bank account</h2>
                        <button onClick={onClose}>
                            <X className="text-primary-100" />
                        </button>
                    </div>
                   

                    <div className="bg-accent-95 text-[#663c00] p-3 rounded-md mb-6 flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-accent-40 shrink-0 mt-0.5" />
                        <p className="text-sm">
                            Choose a major bank and kindly ensure that the account number you&apos;re adding belongs to you
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label htmlFor="bank-name" className="block text-left text-sm mb-1.5 text-neutral-60">
                                Bank Name
                            </label>
                            <div className="relative">
                                <select
                                    id="bank-name"
                                    className="w-full p-3 rounded bg-white text-primary-10 appearance-none pr-10"
                                    value={selectedBank}
                                    onChange={(e) => setSelectedBank(e.target.value)}
                                >
                                    <option value="" disabled>
                                        Select Bank
                                    </option>
                                    <option value="bank1">Bank of America</option>
                                    <option value="bank2">Chase</option>
                                    <option value="bank3">Wells Fargo</option>
                                    <option value="bank4">Citibank</option>
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none w-5 h-5" />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="account-number" className="block text-left text-sm mb-1.5 text-neutral-60">
                                What Is Your Account Number?
                            </label>
                            <input
                                type="text"
                                id="account-number"
                                placeholder="e.g., 1234567890"
                                className="w-full p-3 rounded bg-white text-black"
                            />
                        </div>

                        <div>
                            <label htmlFor="account-name" className="block text-left text-sm mb-1.5 text-neutral-60">
                                Account Name
                            </label>
                            <input
                                type="text"
                                id="account-name"
                                placeholder="John Doe"
                                className="w-full p-3 rounded bg-white text-black"
                            />
                        </div>

                        <div>
                            <label htmlFor="security-question" className="block text-left text-sm mb-1.5 text-neutral-60">
                                Your Security Question: What is your favorite food?
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="security-question"
                                    placeholder="Enter your answer here"
                                    className="w-full p-3 rounded bg-white text-black pr-10"
                                />
                                <button
                                    type="button"
                                    onClick={togglePasswordVisibility}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                            <div className="flex justify-end mt-2">
                                <button className="text-sm bg-accent-80 text-Regular-Body-Small text-accent-10 px-3 py-1 rounded-full outline-none border-none">
                                    Tap here to change your Security Question
                                </button>
                            </div>
                        </div>

                        <button className="w-full bg-primary-40 hover:bg-[#5c8a10] text-primary-100 py-3 rounded-full !mt-[3rem] flex items-center justify-center gap-2 transition-colors">
                            <span>Save Bank Details</span>
                            <CircleCheck className="size-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
        </>
     
    )
}

