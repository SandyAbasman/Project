import { useEffect, useState } from "react";
import { Wallet, Trash2, Loader2, AlertTriangleIcon, Star } from "lucide-react";
import {
  useGetAccountsQuery,
  useDeleteAccountMutation,
} from "../../redux/employeeSlice";
import { getUserIdFromStorage } from "../../utils/token";
import { toast } from "react-toastify";
import Button from "../Button";
import Loading from "../Loading";
import { BankAccountModal } from "./add-bank-modal";
// import { WithdrawalModal } from "./withdrawal-modal";

export default function BankAccounts() {
  const userId = getUserIdFromStorage();
  const { data: accountsData, isLoading } = useGetAccountsQuery(userId, {
    skip: !userId,
  });
  const [deleteAccount] = useDeleteAccountMutation();
  const [showAddBank, setShowAddBank] = useState(false);
  const [showWithdrawalModal, setShowWithdrawalModal] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setConfirmDelete(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const deleteAccountHandler = async (id) => {
    setIsDeleting(true);
    try {
      await deleteAccount({ account_id: id }).unwrap();
      toast.success("Account deleted successfully");
    } catch (error) {
      toast.error("Failed to delete account");
      console.error("Failed to delete account:", error);
    } finally {
      setIsDeleting(false);
      setConfirmDelete(null);
    }
  };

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

  return (
    <div className="mx-auto w-full  overflow-hidden ">
      <div className="">

        {accountsData?.length === 0 ? (
          <div className="space-y-6 py-8 flex flex-col items-center text-center text-neutral-40 text-Regular-Title-Medium">
            <img src="/images/empty-bank-account.svg" alt="star icon" />
            <p>No bank account added yet</p>
            <Button className="!py-3 !px-10" onClick={() => setShowAddBank(true)}>Add Account</Button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {accountsData.map((account) => (
              <div
                key={account.id}
                className="flex flex-col justify-between rounded-md px-4 py-4 xl:flex-row xl:items-center"
              >
                <div className="flex items-center xl:w-1/2">
                  <div className="mr-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary-90">
                    <Wallet className="h-5 w-5 text-primary-40" />
                  </div>
                  <div className="text-sm text-primary-10">
                    <p className="text-Semi-bold-Body-Small normal-case md:text-Semi-bold-Body-Large">
                      {account.account_name}
                    </p>
                    <p className="text-Regular-Body-Small text-neutral-60 md:text-Regular-Body-Large">
                      {account.account_number}
                    </p>
                    <p className="text-Regular-Body-Small md:text-Regular-Body-Large">
                      {account.bank_name}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex w-full justify-end space-x-2 self-center xl:mt-0">

                  <button onClick={() => setShowWithdrawalModal(prevVal => !prevVal)}>
                    {showWithdrawalModal ? (

                    <img src="/images/filled-star.svg" alt="star icon" />
                    ) : (
                      <Star className="h-7 w-7 text-accent-60" />
                    )}
                  </button>

                  {/* <button
                    className="!w-fit rounded-full bg-primary-40 px-4 py-1 text-primary-100 transition-colors hover:bg-[#5c8a10]"
                    onClick={() => setShowWithdrawalModal(true)}
                  >
                    Withdraw
                  </button> */}

                  <button
                    onClick={() => setConfirmDelete(account)}
                    className="rounded-full p-2 transition-colors hover:bg-gray-100"
                    aria-label="Delete account"
                    title="Delete account"
                  >
                    <Trash2 className="h-7 w-7 text-error-50" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showAddBank && (
        <BankAccountModal onClose={() => setShowAddBank(false)} />
      )}
      {/* {showWithdrawalModal && (
        <WithdrawalModal
          onClose={() => setShowWithdrawalModal(false)}
          accountsData={accountsData}
        />
      )} */}

      {confirmDelete && (
        <>
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 py-8"
            onClick={() => !isDeleting && setConfirmDelete(null)}
          ></div>

          <div className="animate-fade-in-up fixed left-1/2 top-1/2 z-50 w-[100%] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg">
            <div>
              <div className="flex gap-4">
                <AlertTriangleIcon size={32} className="text-error-50" />
                <h3 className="mb-4 text-Semi-bold-Title-Large text-neutral-40">
                  Delete Account
                </h3>
              </div>
              <p className="mb-6 text-Regular-Body-Large text-neutral-40">
                Are you sure you want to delete{" "}
                <span className="font-medium text-black">
                  {confirmDelete.account_name}
                </span>{" "}
                ({confirmDelete.account_number})? This action cannot be undone.
              </p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setConfirmDelete(null)}
                  className="w-full rounded-[6.25rem] border border-neutral-40 bg-white px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-neutral-40 hover:border-neutral-20 hover:text-neutral-20 md:w-auto"
                  disabled={isDeleting}
                >
                  Cancel
                </button>
                <button
                  onClick={() => deleteAccountHandler(confirmDelete.id)}
                  className="w-full text-nowrap rounded-[6.25rem] bg-error-50 px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-white hover:bg-error-40 hover:text-white md:w-auto"
                  disabled={isDeleting}
                >
                  {isDeleting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    "Yes, Delete"
                  )}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
