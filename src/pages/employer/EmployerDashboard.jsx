/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import Button from "../../components/Button";
import { useGetDashboardDataQuery } from "../../redux/profileSlice";
import EmptyState from "../../components/EmptyState";
import { Plus } from "lucide-react";
import Loading from "../../components/Loading";
import { Link } from "react-router";
import Upperlayout from "../../components/Upperlayout";
import { useGetUserJobsMutation } from "../../redux/employerSlice";

export default function EmployerDashboard() {
  const { data: dashboardData, isLoading } = useGetDashboardDataQuery();
  const [page] = useState(0);
  // const [page, setPages] = useState("1");
  const [getUserJobsData, { data: userJobs }] = useGetUserJobsMutation();

  useEffect(() => {
    const getUserJobs = async () => {
      try {
        await getUserJobsData(page).unwrap();
      } catch (error) {
        console.log(error);
      }
    };
    getUserJobs();
  }, [getUserJobsData, page]);

  // const currentPage = (page) => {
  //   setPages(page);
  // };
  // console.log(currentPage);

  // const userJobs = [
  //   {
  //     title: "string",
  //     location: "string",
  //     type: "full_time",
  //     status: "draft",
  //     salary_range_min: 0,
  //     salary_range_max: 0,
  //     description: "string",
  //     responsibilities: "string",
  //     requirements: "string",
  //     qualifications: "string",
  //     compensation: "string",
  //     skills: "string",
  //     id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //     reference: "string",
  //     created_at: "2024-03-15",
  //     updated_at: "2025-03-06T13:21:38.920Z",
  //     user: {
  //       name: "string",
  //       email: "user@example.com",
  //       phone: "string",
  //       employee_skill_category: "string",
  //       job: "string",
  //       industry: "string",
  //       company_name: "string",
  //       company_description: "string",
  //       website: "string",
  //       company_size: "string",
  //       location: "string",
  //       linkedin: "string",
  //       twitter: "string",
  //       facebook: "string",
  //       get_interview_reminders: true,
  //       get_job_alerts: true,
  //       get_application_updates: true,
  //       visible_profile: true,
  //       id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //       reference: "string",
  //       created_at: "2025-03-06T13:21:38.921Z",
  //       updated_at: "2025-03-06T13:21:38.921Z",
  //       email_verified: true,
  //       phone_verified: true,
  //       user_class: "string",
  //     },
  //     applicants_count: 0,
  //     shortlisted_count: 0,
  //   },
  //   {
  //     title: "string",
  //     location: "string",
  //     type: "full_time",
  //     status: "review",
  //     salary_range_min: 0,
  //     salary_range_max: 0,
  //     description: "string",
  //     responsibilities: "string",
  //     requirements: "string",
  //     qualifications: "string",
  //     compensation: "string",
  //     skills: "string",
  //     id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //     reference: "string",
  //     created_at: "2024-03-15",
  //     updated_at: "2025-03-06T13:21:38.920Z",
  //     user: {
  //       name: "string",
  //       email: "user@example.com",
  //       phone: "string",
  //       employee_skill_category: "string",
  //       job: "string",
  //       industry: "string",
  //       company_name: "string",
  //       company_description: "string",
  //       website: "string",
  //       company_size: "string",
  //       location: "string",
  //       linkedin: "string",
  //       twitter: "string",
  //       facebook: "string",
  //       get_interview_reminders: true,
  //       get_job_alerts: true,
  //       get_application_updates: true,
  //       visible_profile: true,
  //       id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //       reference: "string",
  //       created_at: "2025-03-06T13:21:38.921Z",
  //       updated_at: "2025-03-06T13:21:38.921Z",
  //       email_verified: true,
  //       phone_verified: true,
  //       user_class: "string",
  //     },
  //     applicants_count: 0,
  //     shortlisted_count: 0,
  //   },
  //   {
  //     title: "string",
  //     location: "string",
  //     type: "full_time",
  //     status: "closed",
  //     salary_range_min: 0,
  //     salary_range_max: 0,
  //     description: "string",
  //     responsibilities: "string",
  //     requirements: "string",
  //     qualifications: "string",
  //     compensation: "string",
  //     skills: "string",
  //     id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //     reference: "string",
  //     created_at: "2024-03-15",
  //     updated_at: "2025-03-06T13:21:38.920Z",
  //     user: {
  //       name: "string",
  //       email: "user@example.com",
  //       phone: "string",
  //       employee_skill_category: "string",
  //       job: "string",
  //       industry: "string",
  //       company_name: "string",
  //       company_description: "string",
  //       website: "string",
  //       company_size: "string",
  //       location: "string",
  //       linkedin: "string",
  //       twitter: "string",
  //       facebook: "string",
  //       get_interview_reminders: true,
  //       get_job_alerts: true,
  //       get_application_updates: true,
  //       visible_profile: true,
  //       id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //       reference: "string",
  //       created_at: "2025-03-06T13:21:38.921Z",
  //       updated_at: "2025-03-06T13:21:38.921Z",
  //       email_verified: true,
  //       phone_verified: true,
  //       user_class: "string",
  //     },
  //     applicants_count: 0,
  //     shortlisted_count: 0,
  //   },
  //   {
  //     title: "string",
  //     location: "string",
  //     type: "full_time",
  //     status: "completed",
  //     salary_range_min: 0,
  //     salary_range_max: 0,
  //     description: "string",
  //     responsibilities: "string",
  //     requirements: "string",
  //     qualifications: "string",
  //     compensation: "string",
  //     skills: "string",
  //     id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //     reference: "string",
  //     created_at: "2024-03-15",
  //     updated_at: "2025-03-06T13:21:38.920Z",
  //     user: {
  //       name: "string",
  //       email: "user@example.com",
  //       phone: "string",
  //       employee_skill_category: "string",
  //       job: "string",
  //       industry: "string",
  //       company_name: "string",
  //       company_description: "string",
  //       website: "string",
  //       company_size: "string",
  //       location: "string",
  //       linkedin: "string",
  //       twitter: "string",
  //       facebook: "string",
  //       get_interview_reminders: true,
  //       get_job_alerts: true,
  //       get_application_updates: true,
  //       visible_profile: true,
  //       id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //       reference: "string",
  //       created_at: "2025-03-06T13:21:38.921Z",
  //       updated_at: "2025-03-06T13:21:38.921Z",
  //       email_verified: true,
  //       phone_verified: true,
  //       user_class: "string",
  //     },
  //     applicants_count: 0,
  //     shortlisted_count: 0,
  //   },
  //   {
  //     title: "string",
  //     location: "string",
  //     type: "full_time",
  //     status: "active",
  //     salary_range_min: 0,
  //     salary_range_max: 0,
  //     description: "string",
  //     responsibilities: "string",
  //     requirements: "string",
  //     qualifications: "string",
  //     compensation: "string",
  //     skills: "string",
  //     id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //     reference: "string",
  //     created_at: "2024-03-15",
  //     updated_at: "2025-03-06T13:21:38.920Z",
  //     user: {
  //       name: "string",
  //       email: "user@example.com",
  //       phone: "string",
  //       employee_skill_category: "string",
  //       job: "string",
  //       industry: "string",
  //       company_name: "string",
  //       company_description: "string",
  //       website: "string",
  //       company_size: "string",
  //       location: "string",
  //       linkedin: "string",
  //       twitter: "string",
  //       facebook: "string",
  //       get_interview_reminders: true,
  //       get_job_alerts: true,
  //       get_application_updates: true,
  //       visible_profile: true,
  //       id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //       reference: "string",
  //       created_at: "2025-03-06T13:21:38.921Z",
  //       updated_at: "2025-03-06T13:21:38.921Z",
  //       email_verified: true,
  //       phone_verified: true,
  //       user_class: "string",
  //     },
  //     applicants_count: 0,
  //     shortlisted_count: 0,
  //   },
  // ];

  console.log(userJobs);

  const statusStyles = {
    active: "bg-[#F5FCF7] text-[#00571B] ",
    review: "bg-[#FFF8F3] text-[#842900]",
    draft: "bg-[#FBFBFB] text-[#484848]",
    closed: "bg-[#FBFBFB] text-[#484848]",
    completed: "bg-[#FBFBFB] text-[#484848]",
  };

  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <Upperlayout />

      <>
        {isLoading ? (
          <div className="my-[5rem] flex h-screen w-full flex-row items-start justify-center">
            <Loading />
          </div>
        ) : (
          <>
            <div className="flex w-full flex-row items-center justify-between gap-[0.5rem] self-stretch">
              <DashboardCard
                bg="bg-[#DDE7C7]"
                title="Total Applicants"
                number={dashboardData?.applicants}
                percent={dashboardData?.applicants_change}
                icon="/images/userIcon.svg"
                numberColor="text-[#466804]"
                percentColor="text-[#007128]"
              />
              <DashboardCard
                bg="bg-[#D7E6E6]"
                title="Profile Views"
                number={dashboardData?.profile_views}
                percent={dashboardData?.profile_views_change}
                icon="/images/eyeIcon.svg"
                numberColor="text-[#3B6768]"
                percentColor="text-[#007128]"
              />
              <DashboardCard
                bg="bg-[#FFD8B9]"
                title="Jobs Posted"
                number={dashboardData?.jobs_posted}
                percent={dashboardData?.profile_views_change}
                icon="/images/fileIcon.svg"
                numberColor="text-[#CA5200]"
                percentColor="text-[#007128]"
              />
              <DashboardCard
                bg="bg-[#C6ECCF]"
                title="Shortlisted"
                number={dashboardData?.shortlisted}
                percent={dashboardData?.shortlisted_change}
                icon="/images/user-plus.svg"
                numberColor="text-[#008C3C]"
                percentColor="text-[#E52A25]"
              />
            </div>
            {userJobs?.length > 0 ? (
              <div className="flex h-auto w-full flex-col items-start gap-[1rem] self-stretch rounded-[1rem] bg-white px-[1rem] py-[1rem]">
                <div className="flex h-auto w-full flex-row items-center justify-between self-stretch px-[1rem]">
                  <h2 className="text-Medium-Title-Medium text-neutral-20">
                    Recent Job Posts
                  </h2>

                  <p className="text-center text-Regular-Body-Large text-primary-40 hover:underline hover:opacity-80">
                    <Link to={"/employer/jobs"}> View All </Link>
                  </p>
                </div>

                <div className="w-full border-gray-200">
                  <table className="h-auto w-full">
                    <tbody>
                      <tr className="h-auto w-full bg-[#F8FAF3] text-Semi-bold-Title-Medium text-[#5F5F5F]">
                        <th className="w-1/4 py-[1.5rem] pl-[1rem] text-start">
                          Job Title
                        </th>
                        <th className="w-1/4 text-center">Applicant</th>
                        <th className="w-1/4 text-center">Status</th>
                        <th className="w-1/4 text-center">Date posted</th>
                        <th className="w-1/4 pr-[2rem] text-right">Action</th>
                      </tr>
                      {userJobs.map((person, index) => {
                        const colorStatus = statusStyles[person.status];
                        const date = new Date(person?.created_at);
                        const formattedDate = date.toISOString().split("T")[0];
                        return (
                          <tr
                            className="h-auto w-full border-b text-Medium-Body-Large text-[#777]"
                            key={index}
                          >
                            <td className="w-1/4 py-[1.5rem] pl-[1rem] text-start">
                              {person.title}
                            </td>
                            <td className="w-1/4 text-center">
                              {person.applicants_count}
                            </td>
                            <td className="w-1/4 text-center">
                              <span
                                className={`rounded-[6.25rem] px-[1rem] py-[0.625rem] text-[0.875rem] ${colorStatus} font-semibold`}
                              >
                                {person.status}
                              </span>
                            </td>
                            <td className="w-1/4 text-center">
                              {formattedDate}
                            </td>
                            <td className="w-1/4 cursor-pointer pr-[2rem] text-right text-success-40 hover:underline hover:opacity-80">
                              <a href="#"> View</a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <EmptyState
                img={"/images/emptyJob.svg"}
                description={"Your Job List Is Empty"}
                subDescription={`Looks like you have not created a job yet. 
Click on the ‘Create New Job’ button below to create your first job 
.`}
              >
                <Link to={"/employer/createjobs"}>
                  <Button className="flex">
                    <Plus />
                    Create New Jobs
                  </Button>
                </Link>
              </EmptyState>
            )}
          </>
        )}
      </>
    </div>
  );
}

const DashboardCard = ({
  bg,
  title,
  number,
  percent,
  icon,
  numberColor,
  percentColor,
}) => (
  <div
    className={`flex h-[8.625rem] w-[15.0625rem] flex-row items-center justify-between rounded-[0.5rem] p-[1rem] ${bg}`}
  >
    <div className="flex w-2/3 flex-shrink-0 flex-col gap-[0.625rem]">
      <p className="text-Medium-Body-Medium text-primary-10">{title}</p>
      <p className={`${numberColor} text-[1.5rem] font-bold leading-normal`}>
        {number}
      </p>
      <p className="text-[0.875rem] font-normal leading-normal text-[#474545]">
        <span className={`${percentColor}`}>{percent} </span> vs last month
      </p>
    </div>

    <div className="flex items-start justify-center">
      <img src={icon} alt={`${title} icon`} />
    </div>
  </div>
);
