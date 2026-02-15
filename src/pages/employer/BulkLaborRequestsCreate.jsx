import { Link } from "react-router";
import Upperlayout from "../../components/Upperlayout";

const BulkLaborRequestsCreate = () => {
  return (
    <div className="mb-8 flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit md:px-[1rem]">
      <Upperlayout />
      <div className="w-full 2xl:px-[2rem]">
        <h1 className="text-Semi-bold-Headline-Medium text-primary-10">
          Create Bulk Labor Request
        </h1>
        <p className="mt-1 text-Regular-Body-Large text-neutral-40">
          Build your bulk labor request form here.
        </p>
        <Link
          to="/employer/bulk-labor-requests"
          className="mt-4 inline-block text-Regular-Body-Large text-primary-40 hover:underline"
        >
          Back to Bulk Labor Requests
        </Link>
      </div>
    </div>
  );
};

export default BulkLaborRequestsCreate;
