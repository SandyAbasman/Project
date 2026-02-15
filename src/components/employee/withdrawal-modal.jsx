import { useState } from "react";
import { Loader2, X } from "lucide-react";
import { toast } from "react-toastify";
import {
  useGetWalletBalanceQuery,
  useWithdrawFundsMutation,
} from "../../redux/employeeSlice";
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
      const res = await withdrawFunds({
        amount,
        account_id: selectedAccountId,
      }).unwrap();
      toast.success(`${res.message}`);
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
      <div className="fixed inset-0 z-50 grid place-items-center bg-black bg-opacity-50">
        <Loading />
      </div>
    );
  }

  return (
    <>
      <div
        // className="fixed inset-0 z-40 bg-black bg-opacity-50"
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 py-8"
        onClick={onClose}
      ></div>
      <div className="fixed left-1/2 top-1/2 z-50 w-11/12 max-w-3xl -translate-x-1/2 -translate-y-1/2">
        <div
          className="scrollbar-hide space-y-10 overflow-y-scroll rounded-xl bg-primary-20 p-4 md:p-8 text-white"
          style={{ maxHeight: "95vh" }}
        >
          <div className="flex items-center justify-between border-b-[0.2px] pb-4 md:pb-8">
            <h2 className="text-Medium-Title-Medium text-primary-95 md:text-Medium-Headline-Large">
              Withdraw Funds to Bank Account
            </h2>
            <button onClick={onClose}>
              <X className="text-primary-100" />
            </button>
          </div>
          <div className="space-y-2 text-primary-100">
            <p className="text-Regular-Title-Small text-primary-80 md:text-Regular-Title-Large">
              Available Balance
            </p>
            <h3 className="text-Medium-Headline-Large md:text-Medium-Display-Medium">
              {formatToNaira(walletBalance)}
            </h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="amount"
                className="mb-1.5 block text-left text-Regular-Body-Small text-primary-80 md:text-Regular-Body-Large"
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
                className="w-full rounded bg-white p-3 text-black"
              />
            </div>

            <div>
              <label
                htmlFor="account"
                className="mb-1.5 block text-left text-Regular-Body-Small text-primary-80 md:text-Regular-Body-Large"
              >
                Withdrawal Account
              </label>
              <select
                id="account"
                name="account"
                className="select-arrow w-full rounded bg-white p-3 text-black"
                value={selectedAccountId}
                onChange={(e) => setSelectedAccountId(e.target.value)}
              >
                <option value="" disabled>
                  Select an account
                </option>
                {accountsData?.map((account) => (
                  <option
                    className="overflow-y-scroll capitalize"
                    key={account.id}
                    value={account.id}
                  >
                    {account.account_name} - {account.account_number} (
                    {account.bank_name})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className={`mx-auto mt-12 flex w-full items-center justify-center gap-2 rounded-full bg-primary-40 py-2 text-center text-primary-100 transition-colors hover:bg-[#5c8a10] disabled:opacity-50 md:w-1/2`}
              disabled={isSubmitting || !amount || !selectedAccountId}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Withdrawing...
                </>
              ) : (
                "Withdraw Funds"
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
