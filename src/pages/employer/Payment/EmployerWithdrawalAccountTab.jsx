import { useMemo, useState } from "react";
import { Wallet } from "lucide-react";
import PageTitle from "../../../components/PageTitle";
import Loading from "../../../components/Loading";
import UpcomingStyleEmptyState, {
  WITHDRAWAL_EMPTY_IMAGE,
} from "../../../components/employee/UpcomingStyleEmptyState";
import { BankAccountModal } from "../../../components/employee/add-bank-modal";
import { useGetAccountsQuery } from "../../../redux/employeeSlice";
import { getUserIdFromStorage } from "../../../utils/token";
import { SECTION_TITLES } from "./constants";

function normalizeAccountsPayload(data) {
  if (Array.isArray(data)) return data;
  if (data?.results && Array.isArray(data.results)) return data.results;
  if (data?.data && Array.isArray(data.data)) return data.data;
  return [];
}

const EmployerWithdrawalAccountTab = () => {
  const [showAddBank, setShowAddBank] = useState(false);
  const userId = getUserIdFromStorage();
  const { data, isLoading, isError, refetch } = useGetAccountsQuery(userId, {
    skip: !userId,
  });

  const accounts = useMemo(() => normalizeAccountsPayload(data), [data]);

  if (!userId) {
    return (
      <div className="mb-6 text-left">
        <PageTitle
          className="mb-6 md:!px-0"
          titleBlockClassName="gap-1"
          titleClassName="!text-Semi-bold-Headline-Medium !text-primary-10 !leading-9"
          subTitleClassName="!text-Regular-Body-Large !tracking-[0.5px] md:!text-Regular-Body-Large"
          tittle={SECTION_TITLES.WITHDRAWAL_ACCOUNT}
          subTitle={SECTION_TITLES.WITHDRAWAL_ACCOUNT_DESC}
        />
        <div className="rounded-2xl bg-white p-8 text-center text-Regular-Body-Large text-neutral-40 shadow-md">
          Sign in again to view withdrawal accounts.
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="grid min-h-[16rem] w-full place-items-center rounded-2xl bg-white p-8 shadow-md">
        <Loading />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mb-6 text-left">
        <PageTitle
          className="mb-6 md:!px-0"
          titleBlockClassName="gap-1"
          titleClassName="!text-Semi-bold-Headline-Medium !text-primary-10 !leading-9"
          subTitleClassName="!text-Regular-Body-Large !tracking-[0.5px] md:!text-Regular-Body-Large"
          tittle={SECTION_TITLES.WITHDRAWAL_ACCOUNT}
          subTitle={SECTION_TITLES.WITHDRAWAL_ACCOUNT_DESC}
        />
        <div className="rounded-2xl border border-neutral-90 bg-white p-8 text-center shadow-md">
          <p className="text-Regular-Body-Large text-neutral-40">
            Could not load bank accounts.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 rounded-lg bg-primary-40 px-4 py-2 text-Medium-Body-Medium text-white hover:bg-primary-30"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6 text-left">
      <PageTitle
        className="mb-6 md:!px-0"
        titleBlockClassName="gap-1"
        titleClassName="!text-Semi-bold-Headline-Medium !text-primary-10 !leading-9"
        subTitleClassName="!text-Regular-Body-Large !tracking-[0.5px] md:!text-Regular-Body-Large"
        tittle={SECTION_TITLES.WITHDRAWAL_ACCOUNT}
        subTitle={SECTION_TITLES.WITHDRAWAL_ACCOUNT_DESC}
      />

      {accounts.length === 0 ? (
        <UpcomingStyleEmptyState
          boxed="elevated"
          captionOnly
          imageSrc={WITHDRAWAL_EMPTY_IMAGE}
          title="No bank account added yet"
          ctaSlot={
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full bg-primary-40 px-6 py-3 text-Medium-Body-Large tracking-[0.5px] text-white transition-colors hover:bg-primary-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2"
              onClick={() => setShowAddBank(true)}
            >
              Add a Bank Account
            </button>
          }
        />
      ) : (
        <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-xl bg-white shadow">
          <div className="p-6">
            <div className="mb-6 flex flex-col gap-4 border-b border-neutral-90 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-Medium-Title-Small text-primary-10 md:text-Medium-Title-Large">
                Linked bank accounts
              </h2>
              <button
                type="button"
                className="inline-flex w-full shrink-0 items-center justify-center rounded-full bg-primary-40 px-5 py-2.5 text-Medium-Body-Medium text-white transition-colors hover:bg-primary-30 sm:w-auto"
                onClick={() => setShowAddBank(true)}
              >
                Add a Bank Account
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {accounts.map((account) => (
                <div
                  key={account.id}
                  className="flex flex-col justify-between rounded-md bg-[#fafafa] px-4 py-6 md:flex-row md:items-center"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-90">
                      <Wallet className="h-5 w-5 text-primary-40" aria-hidden />
                    </div>
                    <div className="min-w-0 text-primary-10">
                      <p className="text-Semi-bold-Body-Small normal-case md:text-Semi-bold-Body-Large">
                        {account.account_name ?? "—"}
                      </p>
                      <p className="mt-1 text-Regular-Body-Small text-neutral-60 md:text-Regular-Body-Large">
                        {account.account_number ?? "—"}
                      </p>
                      <p className="text-Regular-Body-Small md:text-Regular-Body-Large">
                        {account.bank_name ?? "—"}
                      </p>
                    </div>
                  </div>
                  {account.default === true && (
                    <span className="mt-4 inline-flex w-fit rounded-full bg-primary-95 px-3 py-1 text-Medium-Body-Small text-primary-40 md:mt-0">
                      Default
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showAddBank && (
        <BankAccountModal onClose={() => setShowAddBank(false)} />
      )}
    </div>
  );
};

export default EmployerWithdrawalAccountTab;
