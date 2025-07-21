import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { Plus } from "lucide-react";
import { useState } from "react";
import { BankAccountModal } from "./add-bank-modal";
import BankAccounts from "./bank-accounts";
import { useGetAccountsQuery } from "../../redux/employeeSlice";
import Loading from "../Loading";

export function WithdrawalSettings({ userId }) {
  const [showAddBank, setShowAddBank] = useState(false);
  const { data: accountsData, isLoading } = useGetAccountsQuery({
    user_id: userId,
  });
  console.log(userId)
  if (isLoading) {
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  }
  return (
    <div className="mx-auto h-auto w-full rounded-lg bg-white md:px-4">
      <Tabs defaultIndex={0}>
        <div className="flex w-full flex-col items-center justify-between border-b-[0.5px] border-neutral-80 py-8 xl:flex-row">
          <h1 className="text-2xl text-gray-900">Withdrawal Settings</h1>
          <TabList className="mt-3 flex flex-col gap-5 md:gap-3 lg:flex-row xl:mt-0">
            <Tab
              className="flex cursor-pointer items-center justify-center gap-2 rounded-full border border-primary-40 bg-primary-100 px-4 py-3 !text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-95 hover:text-primary-40 focus:outline-none md:px-4 md:py-2"
              selectedClassName="!bg-primary-40 !text-white !border-primary-40"
            >
              Withdraw Funds
            </Tab>
            <Tab
              className="flex cursor-pointer items-center justify-center gap-2 rounded-full border border-primary-40 bg-primary-100 px-4 py-3 !text-center text-Medium-Body-Large text-primary-40 transition-all duration-200 hover:bg-primary-40 hover:text-white focus:outline-none md:px-4 md:py-2"
              selectedClassName="!bg-primary-40 !text-white"
            >
              <Plus className="h-5 w-5" />
              Add Withdrawal Method
            </Tab>
          </TabList>
        </div>
        <div className="my-8 py-8">
          <TabPanel className="">
            <BankAccounts accountsData={accountsData} isLoading={isLoading} />
          </TabPanel>
          <TabPanel>
            <div className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm md:p-3">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="mb-4 text-Medium-Headline-Large text-primary-10">
                  Withdrawal Bank
                </h2>
                <p className="mb-12 mt-1 text-Regular-Body-Large text-neutral-40">
                  This is where your funds that have been paid by your employer
                  will be sent when you initiate a withdrawal. Funds are sent
                  instantly.
                </p>

                <div className="py-8">
                  {accountsData?.length === 0 && (
                    <p className="mb-8 text-Regular-Title-Large text-neutral-40">
                      No bank account added yet
                    </p>
                  )}

                  <button
                    className="text-Medium-Title-Large text-primary-40"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowAddBank(true);
                    }}
                  >
                    Add your {accountsData?.length === 0 && "first"} withdrawal
                    bank account
                  </button>
                </div>
                {showAddBank && (
                  <BankAccountModal onClose={() => setShowAddBank(false)} />
                )}
              </div>
            </div>
          </TabPanel>
        </div>
      </Tabs>
    </div>
  );
}