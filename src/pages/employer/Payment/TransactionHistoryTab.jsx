import PaymentsTable from "../../../components/employer/payment-history/payment-table";
import { SECTION_TITLES } from "./constants";

const TransactionHistoryTab = ({ paymentHistoryData }) => (
  <div className="mb-6 text-left">
    <h1 className="text-Semi-bold-Headline-Medium text-primary-10">
      {SECTION_TITLES.TRANSACTION_HISTORY}
    </h1>
    <p className="mt-1 text-Regular-Body-Large text-neutral-40">
      {SECTION_TITLES.TRANSACTION_HISTORY_DESC}
    </p>
    <PaymentsTable paymentHistoryData={paymentHistoryData} />
  </div>
);

export default TransactionHistoryTab;
