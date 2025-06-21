import { useEffect, useState } from "react";
// import { AlertCircle, CircleCheck, Eye, EyeOff, X } from "lucide-react";
import { AlertCircle, CircleCheck, X } from "lucide-react";
import {
  useCreateAccountMutation,
  useGetBankNamesQuery,
  useResolveAccountNameMutation,
} from "../../redux/employeeSlice";
import { toast } from "react-toastify";
import Loading from "../Loading";

export function BankAccountModal({ onClose }) {
  const [createAccount] = useCreateAccountMutation();
  const { data: bankNames, isLoading: isLoadingBankNames } =
    useGetBankNamesQuery();
  const [resolveAccountName] = useResolveAccountNameMutation();

  // const [showPassword, setShowPassword] = useState(false);
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");

  // const togglePasswordVisibility = () => {
  //   setShowPassword(!showPassword);
  // };

  useEffect(() => {
    const fetchAccountName = async () => {
      if (bankName && accountNumber.length >= 10) {
        try {
          const response = await resolveAccountName({
            bank_name: bankName,
            account_number: accountNumber,
          }).unwrap();
          setAccountName(response);
          toast.success(`Account name: ${response} resolved successfully!`);
        } catch (error) {
          setAccountName("");
          toast.error("Failed to resolve account name.");
          console.error("Resolve error:", error);
        }
      }
    };

    fetchAccountName();
  }, [bankName, accountNumber, resolveAccountName]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // const formData = new FormData(e.target);
    // // const securityAnswer = formData.get("security_answer")?.trim();

    if (!bankName || !accountNumber) {
      toast.error("Please fill in all fields.");
      return;
    }

    try {
      await createAccount({
        bank_name: bankName,
        account_number: accountNumber,
        // security_answer: securityAnswer,
      }).unwrap();
      toast.success("Bank account added successfully!");
      onClose();
    } catch (error) {
      toast.error("Failed to add bank account. Please try again.");
      console.error("Error adding bank account:", error);
    }
  };

  if (isLoadingBankNames) {
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  }

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 py-8"
        onClick={onClose}
      ></div>
      <div className="fixed left-1/2 top-1/2 z-50 w-11/12 max-w-3xl -translate-x-1/2 -translate-y-1/2">
        <div
          className="scrollbar-hide space-y-10 overflow-y-scroll rounded-xl bg-primary-20 p-4 text-white md:p-8"
          style={{ maxHeight: "95vh" }}
        >
          <div className="p-2">
            <div className="mb-4  flex items-center justify-end border-b-[0.2px] pb-2 md:pb-8">
              
              <button onClick={onClose}>
                <X className="text-primary-100" />
              </button>
            </div>
            <h2 className="text-Medium-Title-Medium capitalize text-primary-95 md:text-Medium-Headline-Large !mb-6 mt-6 text-center">
              Add withdrawal bank account
            </h2>
            <div className="mb-6 md:w-1/2 mx-auto flex items-start gap-2 rounded-md bg-accent-95 p-3 text-[#663c00]">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent-40" />
              <p className="text-sm">
                Choose a major bank and kindly ensure that the account number you’re adding belongs to you
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="bank-name"
                  className="mb-1.5 block text-left text-Regular-Body-Large text-primary-80"
                >
                  Bank Name
                </label>
                <select
                  id="bank-name"
                  name="bank_name"
                  className="w-full rounded bg-white p-3 text-primary-10"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                >
                  <option value="" disabled>
                    Select your bank
                  </option>
                  {bankNames?.map((bank, index) => (
                    <option key={index} value={bank}>
                      {bank}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="account-number"
                  className="mb-1.5 block text-left text-Regular-Body-Large text-primary-80"
                >
                  What Is Your Account Number?
                </label>
                <input
                  type="text"
                  id="account-number"
                  name="account_number"
                  placeholder="e.g., 1234567890"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="w-full rounded bg-white p-3 text-black"
                />
              </div>

              {accountName && (
                <div>
                  <label className="mb-1.5 block text-left text-sm text-neutral-60">
                    Account Name
                  </label>
                  <input
                    type="text"
                    value={accountName}
                    disabled
                    className="w-full rounded bg-gray-100 p-3 text-black"
                  />
                </div>
              )}

              {/* <div>
                <label
                  htmlFor="security-question"
                  className="block text-left text-sm mb-1.5 text-neutral-60"
                >
                  Your Security Question: What is your favorite food?
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="security-question"
                    name="security_answer"
                    placeholder="Enter your answer here"
                    className="w-full p-3 rounded bg-white text-black pr-10"
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div> */}

              <button
                type="submit"
                className="!mt-[3rem] flex md:w-1/2 mx-auto items-center justify-center gap-2 rounded-full bg-primary-40 py-3 text-primary-100 transition-colors hover:bg-[#5c8a10]"
              >
                <span>Save Bank Details</span>
                <CircleCheck className="size-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
