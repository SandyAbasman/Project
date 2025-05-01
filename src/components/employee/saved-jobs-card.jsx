import Button from "../Button";
import { useNavigate } from "react-router";
import { formatDate } from "../../utils/date-formatter";
import { useGetAppliedJobsQuery } from "../../redux/employeeSlice";

const JobCard = ({
  job,
  triggerSaveJob,
  savedJobsState,
  loadingSavedJobs,
  refetchSavedJobs,
}) => {
  const { data: appliedJobs } = useGetAppliedJobsQuery();
  const navigate = useNavigate();
  const handleSaveToggle = async () => {
    try {
      await triggerSaveJob(job?.id).unwrap();
      refetchSavedJobs();
    } catch (error) {
      console.error("Failed to save/remove job", error);
    }
  };
  // const formatSalary = (min, max) => {
  //   return `N${min.toLocaleString()}-N${max.toLocaleString()}`
  // }

  const hasApplied = appliedJobs?.some((appliedJob) => appliedJob === job.id);
  console.log(appliedJobs);

  console.log(job);
  return (
    <div className="flex flex-col gap-6 rounded-xl bg-white p-4 shadow-md">
      <div className="space-y-2">
        <h2 className="text-Medium-Title-Large capitalize text-primary-10">
          {job?.title}
        </h2>
        <p className="text-Regular-Body-Large text-neutral-20">
          {job?.user?.company_name}
        </p>
      </div>

      <div className="space-y-2 text-Regular-Body-Large capitalize text-neutral-40">
        <p>Location: {job?.location}</p>
        <p>Salary: {`₦${job?.salary.toLocaleString()}`}</p>
        <p>Applied: {formatDate(job?.updated_at)}</p>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:justify-between">
        <p className="text-Regular-Body-Large text-neutral-40">
          Date Posted:{" "}
          <span className="text-neutral-10">{formatDate(job?.created_at)}</span>{" "}
        </p>
        <div className="flex flex-col gap-4 md:flex-row">
          <Button
            className={`${hasApplied ? "cursor-not-allowed bg-neutral-40/50 text-white" : ""} outline-none ring-0`}
            onClick={() => {
              navigate(`/employee/jobs/${job?.id}`);
            }}
            disabled={hasApplied}
          >
            {hasApplied ? "Applied" : "Apply Now"}
          </Button>
          <Button
            onClick={handleSaveToggle}
            disabled={loadingSavedJobs}
            className="mx-1 flex min-w-[120px] items-center justify-center rounded-full border border-primary-40 !bg-primary-100 px-[1.5rem] py-[0.375rem] text-Medium-Body-Small text-primary-40 outline-none ring-0 hover:cursor-pointer hover:!bg-primary-40 hover:text-white md:text-Medium-Body-Large"
          >
            {savedJobsState?.saved ? " Removed" : "Remove"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
