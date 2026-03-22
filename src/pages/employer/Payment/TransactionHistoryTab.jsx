import PaymentsTable from "../../../components/employer/payment-history/payment-table";
import PageTitle from "../../../components/PageTitle";
import { SECTION_TITLES } from "./constants";

const TransactionHistoryTab = ({ paymentHistoryData }) => (
  <div className="mb-6 text-left">
    <PageTitle
      className="mb-6 md:!px-0"
      tittle={SECTION_TITLES.TRANSACTION_HISTORY}
      subTitle={SECTION_TITLES.TRANSACTION_HISTORY_DESC}
    />
    <PaymentsTable paymentHistoryData={paymentHistoryData} />
  </div>
);

export default TransactionHistoryTab;
