import { useState } from "react"
import { ChevronDown, Eye, EyeOff, X } from "lucide-react"

export function FundsWithdrawalModal({ onClose }) {
    const [showPassword, setShowPassword] = useState(false)
    const [selectedAccount, setSelectedAccount] = useState("")

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword)
    }

    return (
        <>
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
                onClick={onClose}
            ></div>
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-11/12 mx-auto max-w-md lg:max-w-[600px] lg:pl-[12rem]">
                <div className="bg-primary-20 rounded-xl p-3 text-white overflow-y-scroll" style={{ maxHeight: '90vh' }}>
                    <div className="p-2">
                        <div className="flex items-start justify-between w-full border-b border-b-[#B3B3B3] mb-6">
                            <h2 className="text-Medium-Title-Large text-primary-95 text-left mb-4">Withdraw Funds to Bank Account</h2>
                            <button onClick={onClose}>
                                <X className="text-primary-100" />
                            </button>
                        </div>

                        <div className="space-y-1 text-primary-100 text-left mb-6">
                            <h5 className="text-Regular-Body-Large">Available Balance</h5>
                            <h2 className="text-Medium-Headline-Medium">N850,000</h2>
                        </div>

                        <div className="space-y-4">

                            <div>
                                <label htmlFor="amount" className="block text-left text-sm mb-1.5 text-neutral-60">
                                    Amount to Withdraw
                                </label>
                                <input
                                    type="text"
                                    id="amount"
                                    placeholder="N"
                                    className="w-full p-3 rounded bg-white text-black"
                                />
                            </div>
                            <div>
                                <label htmlFor="account-name" className="block text-left text-sm mb-1.5 text-neutral-60">
                                    Withdrawal Account
                                </label>
                                <div className="relative">
                                    <select
                                        id="account-name"
                                        className="w-full p-3 rounded bg-white text-primary-10 appearance-none pr-10"
                                        value={selectedAccount}
                                        onChange={(e) => setSelectedAccount(e.target.value)}
                                    >
                                        <option className="text-neutral-60" value="" disabled>
                                            Adam Smith -****7890
                                        </option>
                                        <option value="account1">Adam Smith -****7840</option>
                                        <option value="account2">Adam Smith -****7830</option>
                                        <option value="account3">Adam Smith -****7870</option>
                                        <option value="account4">Adam Smith -****7890</option>
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-60 pointer-events-none w-5 h-5" />
                                </div>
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
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-60"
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
                                Withdraw funds
                                
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>

    )
}

