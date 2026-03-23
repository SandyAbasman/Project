import PaymentsTable from "../../../components/employer/payment-history/payment-table";
import PageTitle from "../../../components/PageTitle";
import { SECTION_TITLES } from "./constants";

const TransactionHistoryTab = () => (
  <div className="mb-6 text-left">
    <PageTitle
      className="mb-6 md:!px-0"
      titleBlockClassName="gap-1"
      titleClassName="!text-Semi-bold-Headline-Medium !text-primary-10 !leading-9"
      subTitleClassName="!text-Regular-Body-Large !tracking-[0.5px] md:!text-Regular-Body-Large"
      tittle={SECTION_TITLES.TRANSACTION_HISTORY}
      subTitle={SECTION_TITLES.TRANSACTION_HISTORY_DESC}
    />
    <PaymentsTable />
  </div>
);

export default TransactionHistoryTab;
