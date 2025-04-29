import { useState } from "react";
import { Wallet, Star, Trash2 } from "lucide-react";
import {
  useGetAccountsQuery,
  useDeleteAccountMutation,
} from "../../redux/employeeSlice";
import { toast } from "react-toastify";
import Button from "../Button";
import Loading from "../Loading";
import { BankAccountModal } from "./add-bank-modal";

export default function BankAccounts() {
  const { data: accountsData, isLoading, refetch } = useGetAccountsQuery();
  const [deleteAccount] = useDeleteAccountMutation();
  const [showAddBank, setShowAddBank] = useState(false);

  // const [accounts, setAccounts] = useState(accountsData || [
  //   {
  //     id: "1",
  //     account_name: "Adam Smith",
  //     account_number: "1234567890",
  //     bank_name: "Access Bank",
  //     isFavorite: false,
  //   },
  //   {
  //     id: "2",
  //     account_name: "Adam Smith",
  //     account_number: "0987654321",
  //     bank_name: "Fidelity Bank",
  //     isFavorite: false,
  //   },
  // ])

  // const toggleFavorite = (id) => {
  //   setAccounts(
  //     accounts.map((account) => (account.id === id ? { ...account, isFavorite: !account.isFavorite } : account)),
  //   )
  // }

  const deleteAccountHandler = async (id) => {
    try {
      await deleteAccount({ account_id: id }).unwrap();
      toast.success("Account deleted successfully");
      refetch();
    } catch (error) {
      toast.error("Failed to delete account");
      console.error("Failed to delete account:", error);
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
                className="flex items-center justify-between py-4"
              >
                <div className="flex items-center">
                  <div className="mr-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary-90">
                    <Wallet className="h-5 w-5 text-primary-40" />
                  </div>
                  <div className="text-sm text-primary-10">
                    <p>{account.account_name}</p>
                    <p>{account.account_number}</p>
                    <p>{account.bank_name}</p>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    // onClick={() => toggleFavorite(account.id)}
                    className="rounded-full p-2 transition-colors hover:bg-gray-100"
                    aria-label={
                      account.isFavorite
                        ? "Remove from favorites"
                        : "Add to favorites"
                    }
                    title={
                      account.isFavorite
                        ? "Remove from favorites"
                        : "Add to favorites"
                    }
                  >
                    <Star
                      className={`h-5 w-5 ${account.isFavorite ? "fill-accent-60 text-accent-60" : "text-accent-60"}`}
                    />
                  </button>
                  <button
                    onClick={() => deleteAccountHandler(account.id)}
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
    </div>
  );
}
