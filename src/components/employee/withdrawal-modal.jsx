import { useState } from "react";
import { Loader2, X } from "lucide-react";
import { toast } from "react-toastify";
import { useGetWalletBalanceQuery, useWithdrawFundsMutation } from "../../redux/employeeSlice";
import Loading from "../Loading";
import { formatToNaira } from "../../utils/date-formatter";

export function WithdrawalModal({ onClose, accountsData }) {
  const { data: walletBalance, isLoading } = useGetWalletBalanceQuery();
  const [withdrawFunds] = useWithdrawFundsMutation();
  const [amount, setAmount] = useState("");
  const [selectedAccountId, setSelectedAccountId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    if (isSubmitting) return; // Prevent multiple submissions
    if (!amount || !selectedAccountId) {
      toast.error("Please enter amount and select an account.");
      return;
    }

    try {
      await withdrawFunds({ amount, account_id: selectedAccountId }).unwrap();
      toast.success("Withdrawal request submitted");
      onClose();
    } catch (error) {
      toast.error("Withdrawal failed: " + error.message);
    } finally {
      setAmount("");
      setSelectedAccountId("");
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 grid place-items-center bg-black bg-opacity-50 z-50">
        <Loading />
      </div>
    );
  }

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      ></div>
      <div className="fixed top-1/2 left-1/2 z-50 w-11/12 max-w-xl -translate-x-1/2 -translate-y-1/2">
        <div
          className="bg-primary-20 rounded-xl p-4 text-white overflow-y-scroll scrollbar-hide space-y-10"
          style={{ maxHeight: "95vh" }}
        >
          <div className="flex items-start justify-between">
            <h2 className="text-Medium-Title-Large text-primary-95">
              Withdraw Funds to Bank Account
            </h2>
            <button onClick={onClose}>
              <X className="text-primary-100" />
            </button>
          </div>
          <div className="space-y-2 text-primary-100">
            <p className="text-Regular-Body-Large">Available Balance</p>
            <h3 className="text-Medium-Headline-Medium">{formatToNaira(walletBalance)}</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="amount"
                className="block text-left text-sm mb-1.5 text-neutral-60"
              >
                Amount To Withdraw
              </label>
              <input
                type="number"
                id="amount"
                name="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full p-3 rounded bg-white text-black"
              />
            </div>

            <div>
              <label
                htmlFor="account"
                className="block text-left text-sm mb-1.5 text-neutral-60"
              >
                Withdrawal Account
              </label>
              <select
                id="account"
                name="account"
                className="w-full p-3 rounded bg-white text-black"
                value={selectedAccountId}
                onChange={(e) => setSelectedAccountId(e.target.value)}
              >
                <option value="" disabled>
                  Select an account
                </option>
                {accountsData?.map((account) => (
                  <option className="overflow-y-scroll capitalize" key={account.id} value={account.id}>
                    {account.account_name} - {account.account_number} ({account.bank_name})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className={`w-full md:w-1/2 mx-auto bg-primary-40 hover:bg-[#5c8a10] text-primary-100 py-2 rounded-full mt-12 transition-colors text-center flex justify-center items-center gap-2 disabled:opacity-50`}
              disabled={isSubmitting || !amount || !selectedAccountId}
            >
              {
                isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Withdrawing...
                  </>

                ) : (
                "Withdraw Funds"

                )
              }


            </button>
          </form>
        </div>
      </div>
    </>
  );
}
