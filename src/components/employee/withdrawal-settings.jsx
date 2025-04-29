import { Tab, Tabs, TabList, TabPanel } from "react-tabs"
import "react-tabs/style/react-tabs.css"
import { Plus } from "lucide-react"
import { useState } from "react"
import { BankAccountModal } from "./add-bank-modal"
import BankAccounts from "./bank-accounts"
import { useGetAccountsQuery } from "../../redux/employeeSlice"
import Loading from "../Loading"


export function WithdrawalSettings() {
    const [showAddBank, setShowAddBank] = useState(false)
    const { data: accountsData, isLoading } = useGetAccountsQuery()
    if (isLoading) {
        return (
            <div className="grid min-h-screen w-full place-items-center">
                <Loading />
            </div>
        );
    }
    return (
        <div className="max-w-4xl mx-auto md:p-4">


            <Tabs defaultIndex={0}>
                <div className="flex flex-col xl:flex-row justify-between items-center">
                    <h1 className="text-2xl text-gray-900">Withdrawal Settings</h1>
                    <TabList className="flex flex-col lg:flex-row mt-3 xl:mt-0 gap-5 md:gap-3">
                        <Tab className="flex items-center gap-2 py-3 px-4 md:py-2 md:px-4 rounded-full text-Medium-Body-Large  cursor-pointer border-primary-40 border bg-primary-100 text-primary-40 transition-all duration-200 hover:bg-primary-95 hover:text-primary-40 focus:outline-none"
                            selectedClassName="!bg-primary-40 !text-white !border-primary-40">
                            Withdraw Funds
                        </Tab>
                        <Tab className="flex items-center gap-2 py-3 px-4 md:py-2 md:px-4 rounded-full text-Medium-Body-Large  cursor-pointer border border-primary-40  text-primary-40 bg-primary-100 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none"
                            selectedClassName="!bg-primary-40 !text-white">
                            <Plus className="w-5 h-5" />
                            Add Withdrawal Method
                        </Tab>
                    </TabList>
                </div>
                <div className="mt-8">

                    <TabPanel className="">
                        <BankAccounts />
                    </TabPanel>
                    <TabPanel>
                        <div className="bg-white rounded-lg shadow-sm p-6 md:p-3 border border-gray-100">
                            <div className="text-center max-w-2xl mx-auto">
                                <h2 className="text-Medium-Headline-Large text-primary-10 mb-4">Withdrawal Bank</h2>
                                <p className="text-neutral-40 mt-1 text-Regular-Body-Large mb-12">
                                    This is where your funds that have been paid by your employer will be sent when you initiate a
                                    withdrawal. Funds are sent instantly.
                                </p>

                                <div className="py-8">
                                    {accountsData?.length === 0 && (<p className="text-Regular-Title-Large text-neutral-40 mb-8">No bank account added yet</p>)}

                                    <button

                                        className="text-Medium-Title-Large text-primary-40"
                                        onClick={(e) => {
                                            e.preventDefault()
                                            setShowAddBank(true)
                                        }}
                                    >
                                        Add your {accountsData?.length === 0 && 'first'} withdrawal bank account
                                    </button>
                                </div>
                                {showAddBank && <BankAccountModal onClose={() => setShowAddBank(false)} />}

                            </div>
                        </div>
                    </TabPanel>
                </div>
            </Tabs>
        </div>
    )
}
