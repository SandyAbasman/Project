"use client"
import { Tab, Tabs, TabList, TabPanel } from "react-tabs"
import "react-tabs/style/react-tabs.css"
import { Plus } from "lucide-react"

export default function WithdrawalSettings() {
    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl text-gray-900">Withdrawal Settings</h1>
            </div>

            <Tabs defaultIndex={0}>
                <TabList className="flex gap-3">
                    <Tab className="px-5 py-2.5 border border-green-700 rounded-full text-green-700 font-medium hover:bg-green-50 transition-colors">
                        Withdraw Funds
                    </Tab>
                    <Tab className="px-5 py-2.5 bg-green-700 rounded-full text-white font-medium flex items-center gap-2 hover:bg-green-800 transition-colors">
                        <Plus className="w-5 h-5" />
                        Add Withdrawal Method
                    </Tab>
                </TabList>

                <TabPanel>
                    <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-100 mt-6">
                        <div className="text-center max-w-2xl mx-auto">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Withdrawal Bank</h2>
                            <p className="text-gray-600 mb-12">
                                This is where your funds that have been paid by your employer will be sent when you initiate a
                                withdrawal. Funds are sent instantly.
                            </p>

                            <div className="py-8">
                                <p className="text-gray-500 mb-4 text-lg">No bank account added yet</p>
                                <a
                                    href="#"
                                    className="text-green-700 font-medium text-lg hover:underline"
                                    onClick={(e) => {
                                        e.preventDefault()
                                        console.log("Add bank account clicked")
                                    }}
                                >
                                    Add your first withdrawal bank account
                                </a>
                            </div>
                        </div>
                    </div>
                </TabPanel>
            </Tabs>
        </div>
    )
}
