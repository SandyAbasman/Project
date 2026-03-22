import BulkRequestInvoiceTable from "../../../components/employer/bulk-labour-request/bulk-request-invoice-table";
import PageTitle from "../../../components/PageTitle";
import { SECTION_TITLES } from "./constants";

const BulkLabourTab = () => (
  <div className="mb-6 text-left">
    <PageTitle
      className="mb-6 md:!px-0"
      tittle={SECTION_TITLES.BULK_LABOUR}
      subTitle={SECTION_TITLES.BULK_LABOUR_DESC}
    />
    <BulkRequestInvoiceTable />
  </div>
);

export default BulkLabourTab;
