import BulkRequestInvoiceTable from "../../../components/employer/bulk-labour-request/bulk-request-invoice-table";
import { SECTION_TITLES } from "./constants";

const BulkLabourTab = () => (
  <div className="mb-6 text-left">
    <h1 className="text-Semi-bold-Headline-Medium text-primary-10">
      {SECTION_TITLES.BULK_LABOUR}
    </h1>
    <p className="mt-1 text-Regular-Body-Large text-neutral-40">
      {SECTION_TITLES.BULK_LABOUR_DESC}
    </p>
    <BulkRequestInvoiceTable />
  </div>
);

export default BulkLabourTab;
