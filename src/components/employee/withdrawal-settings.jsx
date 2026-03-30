import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { Plus } from "lucide-react";
import UpcomingStyleEmptyState, {
  WITHDRAWAL_EMPTY_IMAGE,
} from "./UpcomingStyleEmptyState";
import { useState } from "react";
import { BankAccountModal } from "./add-bank-modal";
import BankAccounts from "./bank-accounts";
import { useGetAccountsQuery } from "../../redux/employeeSlice";
import { getUserIdFromStorage } from "../../utils/token";
import Loading from "../Loading";

/** Payment page: intro copy only when user has linked a bank account. */
export function WithdrawalAccountTabContent() {
  const userId = getUserIdFromStorage();
  const { data: accountsData, isLoading } = useGetAccountsQuery(userId, {
    skip: !userId,
  });
  const accounts = Array.isArray(accountsData) ? accountsData : [];
  const hasAccounts = accounts.length > 0;

  return (
    <>
      {hasAccounts && !isLoading && (
        <div className="mb-8 space-y-1">
          <h1 className="text-Semi-bold-Headline-Medium text-primary-10">
            Withdrawal Account
          </h1>
          <p className="text-Regular-Body-Large text-neutral-40">
            This is where your funds that have been paid by your employer will be
            sent to when you complete a project.
          </p>
        </div>
      )}
      <WithdrawalSettings />
    </>
  );
}

export function WithdrawalSettings() {
  const [showAddBank, setShowAddBank] = useState(false);
  const userId = getUserIdFromStorage();
  const { data: accountsData, isLoading } = useGetAccountsQuery(userId, {
    skip: !userId,
  });

  if (!userId) {
    return (
      <div className="mx-auto w-full max-w-lg rounded-2xl bg-white p-8 text-center text-Regular-Body-Large text-neutral-40 shadow-md">
        Sign in again to manage withdrawal accounts.
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  }

  const accounts = Array.isArray(accountsData) ? accountsData : [];
  const hasAccounts = accounts.length > 0;

  const addBankModal =
    showAddBank && (
      <BankAccountModal onClose={() => setShowAddBank(false)} />
    );

  const noAccountsEmptyState = (
    <UpcomingStyleEmptyState
      boxed="elevated"
      captionOnly
      imageSrc={WITHDRAWAL_EMPTY_IMAGE}
      title="No bank account added yet"
      ctaSlot={
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full bg-primary-40 px-6 py-3 text-Medium-Body-Large tracking-[0.5px] text-white transition-colors hover:bg-primary-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2"
          onClick={(e) => {
            e.preventDefault();
            setShowAddBank(true);
          }}
        >
          Add a Bank Account
        </button>
      }
    />
  );

  if (!hasAccounts) {
    return (
      <>
        {noAccountsEmptyState}
        {addBankModal}
      </>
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
              <Plus className="h-5 w-5" aria-hidden />
              Add Withdrawal Method
            </Tab>
          </TabList>
        </div>
        <div className="my-8 py-8">
          <TabPanel className="">
            <BankAccounts />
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

                <div className="py-4">
                  <button
                    type="button"
                    className="text-Medium-Title-Large text-primary-40"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowAddBank(true);
                    }}
                  >
                    Add another withdrawal bank account
                  </button>
                </div>
              </div>
            </div>
          </TabPanel>
        </div>
      </Tabs>
      {addBankModal}
    </div>
  );
}
