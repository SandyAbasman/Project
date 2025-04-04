import Button from "../Button"
import { useNavigate } from "react-router"
import { formatDate } from "../../utils/date-formatter"


const JobCard = ({ job, triggerSaveJob, savedJobsState, loadingSavedJobs, refetchSavedJobs }) => {
  const navigate = useNavigate()
  console.log(job)
  const handleSaveToggle = async () => {
    try {
      await triggerSaveJob(job?.id).unwrap();
      refetchSavedJobs();
    } catch (error) {
      console.error("Failed to save/remove job", error);
    }
  };
  const formatSalary = (min, max) => {
    return `N${min.toLocaleString()}-N${max.toLocaleString()}`
  }

  return (
    <div className="bg-white shadow-md rounded-xl p-4 flex flex-col gap-6">
      <div className="space-y-2">
        <h2 className="text-Medium-Title-Large text-primary-10 capitalize">{job?.title}</h2>
        <p className="text-neutral-20 text-Regular-Body-Large">{job?.user?.company_name}</p>
      </div>

      <div className="text-Regular-Body-Large text-neutral-40 space-y-2">
        <p>Location: {job?.location}</p>
        <p>Salary: {formatSalary(job?.salary_range_min, job?.salary_range_max)}</p>
        <p>Applied: {formatDate(job?.created_at)}</p>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:justify-between">
        <p className="text-Regular-Body-Large text-neutral-40">
          Posted: <span className="text-neutral-10">{formatDate(job?.created_at)}</span> • Deadline:  <span className="text-neutral-10">{formatDate(job?.updated_at)}</span>
        </p>
        <div className="flex flex-col md:flex-row gap-4">
          <Button className="ring-0 outline-none" onClick={() => {
            navigate(`/employee/jobs/${job?.id}`);
          }}>Apply Now</Button>
          <Button
            onClick={handleSaveToggle}
            disabled={loadingSavedJobs}
            className="mx-1 flex min-w-[120px] !bg-primary-100 items-center justify-center rounded-full border border-primary-40 px-[1.5rem] py-[0.375rem] text-Medium-Body-Small text-primary-40 hover:!bg-primary-40 hover:text-white hover:cursor-pointer md:text-Medium-Body-Large ring-0 outline-none">{savedJobsState?.saved ? " Removed" : "Remove"}</Button>
        </div>
      </div>

    </div>
  )
}

export default JobCard

