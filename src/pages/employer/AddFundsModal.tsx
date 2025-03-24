import React from "react"
import { Tabs, Tab, TabList, TabPanel } from "react-tabs";
import { X, Wallet, CheckCircle, PhoneIcon } from "lucide-react";
import 'react-tabs/style/react-tabs.css';

const AddFundsModal = ({ onClose, onAddFunds }) => {
    return (
        <>

            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
                onClick={onClose}
            ></div>


            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 lg:pl-[12rem]">
                <div className="bg-primary-20 rounded-xl p-6 w-full lg:w-[600px]">
                    {/* Header */}
                    <div className="flex items-start justify-between w-full border-b border-b-[#B3B3B3] mb-6">
                        <h1 className="text-Semi-bold-Title-Medium md:text-Semi-bold-Headline-Small text-primary-100 mb-4">
                            Add funds to your escrow bank account
                        </h1>
                        <button onClick={onClose}>
                            <X className="text-primary-100" />
                        </button>
                    </div>
                    <Tabs defaultIndex={0} className="w-full">
                        <TabList className="flex w-3/5 mx-auto justify-between items-center gap-4 mb-6">
                            <Tab
                                className="bg-primary-40 text-white py-2 px-4 rounded-full text-Medium-Body-Small flex items-center gap-2 cursor-pointer transition-colors duration-200"
                                selectedClassName="!bg-white !text-primary-40 border border-primary-40"
                            >
                                <Wallet className="size-4" />
                                Credit Card
                            </Tab>
                            <Tab
                                className="bg-white text-primary-40 py-2 px-4 rounded-full text-Medium-Body-Small border border-primary-40 flex items-center gap-2 cursor-pointer transition-colors duration-200"
                                selectedClassName="!bg-primary-40 !text-white border-primary-40"
                            >
                                <PhoneIcon className="size-4" />
                                Bank Transfer
                            </Tab>
                        </TabList>
                        <TabPanel>
                            {/* Amount Input */}
                            <div className="mb-4">
                                <label className="text-Medium-Body-Small md:text-Medium-Body-Large mb-1 text-primary-100 block">
                                    Amount
                                </label>
                                <input
                                    type="text"
                                    className="w-full rounded-lg bg-transparent border border-primary-70 p-2 outline-none text-primary-100"
                                    placeholder="N"
                                />
                            </div>

                            {/* Card Details */}
                            <div className="mb-4">
                                <label className="text-Medium-Body-Small md:text-Medium-Body-Large mb-1 text-primary-100 block">
                                    Card Number
                                </label>
                                <input
                                    type="text"
                                    className="w-full rounded-lg bg-transparent border border-primary-70 p-2 outline-none text-primary-100"
                                    placeholder="1234 5678 9012 3456"
                                />
                            </div>

                            {/* Expiry and CVV */}
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div>
                                    <label className="text-Medium-Body-Small md:text-Medium-Body-Large mb-1 text-primary-100 block">
                                        Expiry Date
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full rounded-lg bg-transparent border border-primary-70 p-2 outline-none text-primary-100"
                                        placeholder="MM/YY"
                                    />
                                </div>
                                <div>
                                    <label className="text-Medium-Body-Small md:text-Medium-Body-Large mb-1 text-primary-100 block">
                                        CVV
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full rounded-lg bg-transparent border border-primary-70 p-2 outline-none text-primary-100"
                                        placeholder="123"
                                    />
                                </div>
                            </div>

                            {/* Save Card Checkbox */}
                            <div className="flex items-center mb-6">
                                <input
                                    type="checkbox"
                                    id="save-card"
                                    className="mr-2 h-4 w-4 rounded border-primary-70 text-primary-40 focus:ring-primary-40"
                                />
                                <label htmlFor="save-card" className="text-Regular-Body-Small text-neutral-90">
                                    Save Card
                                </label>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex justify-center">
                                <button
                                    className="bg-primary-40 text-Medium-Body-Small text-primary-100 py-2 px-6 rounded-full flex items-center gap-1"
                                    onClick={onAddFunds}
                                >
                                    Add ₦0.00 to Escrow Account
                                    <CheckCircle className="size-4" />
                                </button>
                            </div>
                        </TabPanel>
                        <TabPanel>
                            {/* Amount Input */}
                            <div className="mb-4">
                                <label className="text-Medium-Body-Small md:text-Medium-Body-Large mb-1 text-primary-100 block">
                                    Amount
                                </label>
                                <input
                                    type="text"
                                    className="w-full rounded-lg bg-transparent border border-primary-70 p-2 outline-none text-primary-100"
                                    placeholder="N"
                                />
                            </div>

                            {/* Card Details */}
                            <div className="mb-4">
                                <label className="text-Medium-Body-Small md:text-Medium-Body-Large mb-1 text-primary-100 block">
                                    Card Number
                                </label>
                                <input
                                    type="text"
                                    className="w-full rounded-lg bg-transparent border border-primary-70 p-2 outline-none text-primary-100"
                                    placeholder="1234 5678 9012 3456"
                                />
                            </div>

                            {/* Expiry and CVV */}
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div>
                                    <label className="text-Medium-Body-Small md:text-Medium-Body-Large mb-1 text-primary-100 block">
                                        Expiry Date
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full rounded-lg bg-transparent border border-primary-70 p-2 outline-none text-primary-100"
                                        placeholder="MM/YY"
                                    />
                                </div>
                                <div>
                                    <label className="text-Medium-Body-Small md:text-Medium-Body-Large mb-1 text-primary-100 block">
                                        CVV
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full rounded-lg bg-transparent border border-primary-70 p-2 outline-none text-primary-100"
                                        placeholder="123"
                                    />
                                </div>
                            </div>

                            {/* Save Card Checkbox */}
                            <div className="flex items-center mb-6">
                                <input
                                    type="checkbox"
                                    id="save-card"
                                    className="mr-2 h-4 w-4 rounded border-primary-70 text-primary-40 focus:ring-primary-40"
                                />
                                <label htmlFor="save-card" className="text-Regular-Body-Small text-neutral-90">
                                    Save Card
                                </label>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex justify-center">
                                <button
                                    className="bg-primary-40 text-Medium-Body-Small text-primary-100 py-2 px-6 rounded-full flex items-center gap-1"
                                    onClick={onAddFunds}
                                >
                                    Add ₦0.00 to Escrow Account
                                    <CheckCircle className="size-4" />
                                </button>
                            </div>
                        </TabPanel>
                    </Tabs>
                </div>
            </div>
        </>
    );
};

export default AddFundsModal;