import { useState } from "react"
import { Wallet, Star, Trash2 } from "lucide-react"



export default function BankAccounts() {
   const [accounts, setAccounts] = useState([
    {
      id: "1",
      accountHolderName: "Adam Smith",
      accountNumber: "1234567890",
      bankName: "Access Bank",
      isFavorite: false,
    },
    {
      id: "2",
      accountHolderName: "Adam Smith",
      accountNumber: "0987654321",
      bankName: "Fidelity Bank",
      isFavorite: false,
    },
  ])


  const toggleFavorite = (id) => {
    setAccounts(
      accounts.map((account) => (account.id === id ? { ...account, isFavorite: !account.isFavorite } : account)),
    )
  }


  const deleteAccount = (id) => {
    setAccounts(accounts.filter((account) => account.id !== id))
  }

  return (
    <div className="w-full max-w-5xl mx-auto bg-white rounded-xl shadow overflow-hidden">
      <div className="p-6">
        <h2 className="text-Medium-Title-Medium text-primary-10 mb-4 border-b border-b-neutral-90 pb-3">Your Withdrawal Bank Accounts</h2>

        <div className="divide-y divide-neutral-90">
          {accounts.map((account) => (
            <div key={account.id} className="py-4 flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-primary-90 flex items-center justify-center mr-4">
                  <Wallet className="h-5 w-5 text-primary-40" />
                </div>
                <div className="text-sm text-primary-10">
                  <p>{account.accountHolderName}</p>
                  <p>{account.accountNumber}</p>
                  <p>{account.bankName}</p>
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => toggleFavorite(account.id)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                  aria-label={account.isFavorite ? "Remove from favorites" : "Add to favorites"}
                 title={account.isFavorite ? "Remove from favorites" : "Add to favorites"}
                >
                  <Star
                    className={`h-5 w-5 ${account.isFavorite ? "text-accent-60 fill-accent-60" : "text-accent-60"}`}
                  />
                </button>
                <button
                  onClick={() => deleteAccount(account.id)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                  aria-label="Delete account"
                  title="Delete account"
                >
                  <Trash2 className="h-5 w-5 text-error-50" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {accounts.length === 0 && <div className="py-8 text-center text-gray-500">No bank accounts added yet.</div>}
      </div>
    </div>
  )
}

