import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { Plus } from "lucide-react";
import BankAccounts from "./new-back-account";
import { useState } from "react";
import { BankAccountModal } from "./add-bank-modal";



export function WithdrawalSettings({ userId }) {
  const [showAddBank, setShowAddBank] = useState(false);
  return (
    <div className="mx-auto h-auto w-full rounded-lg bg-white md:px-4 shadow-md !px-10 pb-8">
      <Tabs defaultIndex={0}>
        <div className="flex w-full flex-col items-center justify-between border-b-[0.5px] border-neutral-80 py-8 xl:flex-row">
          <h1 className="text-Medium-Title-Medium text-primary-10">Your Withdrawal Bank Accounts</h1>
          <TabList className="mt-3 flex justify-end xl:mt-0">
            <Tab
              className="flex cursor-pointer items-center justify-center gap-2 rounded-full border border-primary-40 !bg-primary-100 px-4 py-3 !text-center text-Medium-Body-Large !text-primary-40 transition-all duration-200 hover:bg-primary-95 hover:text-primary-40 focus:outline-none md:px-4 md:py-3"
              selectedClassName="bg-primary-40 text-white border-primary-40"
              onClick={() => setShowAddBank(true)}
            >
              <Plus className="h-5 w-5" />
              Add Withdrawal Bank Account
            </Tab>
          </TabList>
        </div>
        
          <TabPanel className="py-6">
            <BankAccounts userId={userId} />
          </TabPanel>

        
      </Tabs>
      {showAddBank && (
                  <BankAccountModal onClose={() => setShowAddBank(false)} />
                )}
    </div>
  );
}
