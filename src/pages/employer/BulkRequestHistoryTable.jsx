import { Link } from "react-router";
import Button from "../../components/Button";

const STATUS_STYLES = {
  "Pending Review": "text-error-60",
  "Under Review": "text-accent-60",
  Paid: "text-success-40",
  Completed: "text-neutral-10",
};

/** Dummy data for filled state per Figma 5278-22808 */
const DUMMY_REQUESTS = [
  {
    id: "B-0019",
    rolesRequested: "Plumber (20), Painter (10), Engineers (10)",
    dateCompleted: "5/21/2025",
    status: "Pending Review",
  },
  {
    id: "B-0019",
    rolesRequested: "Plumber (20), Painter (10), Engineers (10)",
    dateCompleted: "5/21/2025",
    status: "Under Review",
  },
  {
    id: "B-0017",
    rolesRequested: "Painters",
    dateCompleted: "5/21/2025",
    status: "Paid",
  },
  {
    id: "B-0019",
    rolesRequested: "Plumbers",
    dateCompleted: "5/21/2025",
    status: "Completed",
  },
];

export function BulkRequestHistoryTable({ requests = DUMMY_REQUESTS }) {
  return (
    <div className="w-full rounded-2xl bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-90 pb-4 pt-2">
        <h2 className="font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-20">
          Bulk Request History
        </h2>
        <Button className="rounded-[100px] border border-primary-40 bg-primary-40 px-6 py-3 text-Medium-Body-Large font-medium text-white hover:bg-primary-50">
          Export
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse">
          <thead>
            <tr className="bg-primary-98">
              <th className="p-2.5 text-left font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">
                Request ID
              </th>
              <th className="p-2.5 text-left font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">
                Roles Requested
              </th>
              <th className="p-2.5 text-left font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">
                Date Completed
              </th>
              <th className="p-2.5 text-left font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">
                Status
              </th>
              <th className="p-2.5 text-left font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {requests.map((row, index) => (
              <tr
                key={`${row.id}-${index}`}
                className="border-b border-neutral-90"
              >
                <td className="p-2.5 font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
                  {row.id}
                </td>
                <td className="p-2.5 font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
                  {row.rolesRequested}
                </td>
                <td className="p-2.5 font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
                  {row.dateCompleted}
                </td>
                <td className="p-2.5 font-inter text-Regular-Body-Large tracking-[0.5px]">
                  <span className={STATUS_STYLES[row.status] ?? "text-neutral-40"}>
                    {row.status}
                  </span>
                </td>
                <td className="p-2.5">
                  <Link to={`/employer/bulk-labor-requests/${row.id}`}>
                    <Button className="w-full min-w-[80px] rounded-lg border border-neutral-95 bg-primary-40 px-4 py-2.5 text-Medium-Body-Large font-medium text-white hover:bg-primary-50">
                      View
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BulkRequestHistoryTable;
