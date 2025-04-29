import { useEffect, useState } from "react";
import { Wallet, Star, Trash2, Loader2, AlertTriangleIcon } from "lucide-react";
import {
  useGetAccountsQuery,
  useDeleteAccountMutation,
} from "../../redux/employeeSlice";
import { toast } from "react-toastify";
import Button from "../Button";
import Loading from "../Loading";
import { BankAccountModal } from "./add-bank-modal";
import { WithdrawalModal } from "./withdrawal-modal";

export default function BankAccounts() {
  const { data: accountsData, isLoading } = useGetAccountsQuery();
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

  if (isLoading) {
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-xl bg-white shadow">
      <div className="p-6">
        <h2 className="mb-4 border-b border-b-neutral-90 pb-3 text-Medium-Title-Medium text-primary-10">
          Your Withdrawal Bank Accounts
        </h2>

        {accountsData?.length === 0 ? (
          <div className="space-y-6 py-8 text-center text-gray-500">
            <p>You are yet to add any account details.</p>
            <Button onClick={() => setShowAddBank(true)}>Add Account</Button>
          </div>
        ) : (
          <div className="divide-y divide-neutral-90">
            {accountsData.map((account) => (
              <div
                key={account.id}
                className="flex flex-col xl:flex-row xl:items-center justify-between py-4"
              >
                <div className="flex items-center xl:w-1/2">
                  <div className="mr-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary-90">
                    <Wallet className="h-5 w-5 text-primary-40" />
                  </div>
                  <div className="text-sm text-primary-10 capitalize">
                    <p>{account.account_name}</p>
                    <p>{account.account_number}</p>
                    <p>{account.bank_name}</p>
                  </div>
                </div>

                <div className="flex space-x-2 self-center mt-8 w-full xl:mt-0 xl:justify-end">
                  <button className="!w-fit px-4 bg-primary-40 hover:bg-[#5c8a10] text-primary-100 py-1 rounded-full transition-colors" onClick={() => setShowWithdrawalModal(true)}>Withdraw</button>
                  <button
                    className="rounded-full p-2 transition-colors hover:bg-gray-100"
                    aria-label="Toggle favorite"
                    title="Toggle favorite"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        account.isFavorite
                          ? "fill-accent-60 text-accent-60"
                          : "text-accent-60"
                      }`}
                    />
                  </button>
                  <button
                    onClick={() => setConfirmDelete(account)}
                    className="rounded-full p-2 transition-colors hover:bg-gray-100"
                    aria-label="Delete account"
                    title="Delete account"
                  >
                    <Trash2 className="h-5 w-5 text-error-50" />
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
      {showWithdrawalModal && (
        <WithdrawalModal onClose={() => setShowWithdrawalModal (false)} accountsData={accountsData} />
      )}

      
      {confirmDelete && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => !isDeleting && setConfirmDelete(null)}
          ></div>
          <div className="fixed top-1/2 left-1/2 z-50 w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg animate-fade-in-up">
          <div className="flex gap-4">
            <AlertTriangleIcon size={32} className="text-error-50" />
            <h3 className="text-neutral-40 text-Semi-bold-Title-Large mb-4">
              Delete Account
            </h3>
          </div>
            <p className="text-Regular-Body-Large text-neutral-40 mb-6">
              Are you sure you want to delete{" "}
              <span className="font-medium text-black">
                {confirmDelete.account_name}
              </span>{" "}
              ({confirmDelete.account_number})? This action cannot be undone.
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 text-sm rounded-full border border-neutral-40 text-neutral-40 hover:bg-neutral-90 disabled:opacity-50"
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button
                onClick={() => deleteAccountHandler(confirmDelete.id)}
                className="px-4 py-2 text-sm !rounded-full bg-error-50 text-white hover:bg-error-40 flex items-center gap-2 disabled:opacity-50"
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  "Yes, Delete"
                )}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
