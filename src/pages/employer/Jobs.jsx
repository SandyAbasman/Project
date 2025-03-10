/* eslint-disable react/prop-types */
import { Plus } from "lucide-react";
import Button from "../../components/Button";

import Upperlayout from "../../components/Upperlayout";
import PageTitle from "../../components/PageTitle";
import { Link } from "react-router";
import EmptyState from "../../components/EmptyState";
import { useState, useEffect } from "react";
import { useGetUserJobsMutation } from "../../redux/employerSlice";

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

export default function Jobs() {
  const [page] = useState(0);

  // const [page, setPages] = useState("0");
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
  // // console.log(currentPage);

  console.log(userJobs);

  // const response =  userJobs({ text: page }).unwrap();
  // console.log("Response:", response);

  const statusStyles = {
    active: "bg-[#F5FCF7] text-[#00571B] ",
    review: "bg-[#FFF8F3] text-[#842900]",
    draft: "bg-[#FBFBFB] text-[#484848]",
    closed: "bg-[#FBFBFB] text-[#484848]",
    completed: "bg-[#FBFBFB] text-[#484848]",
  };

  return userJobs?.length > 0 ? (
    <div className="flex h-screen w-full flex-col items-start gap-[1.69rem] bg-inherit">
      {/* upper level */}
      <Upperlayout />
      <PageTitle
        subTitle=" Manage your job postings and create new opportunies"
        tittle="My Jobs"
      >
        <div>
          <Link to={"/employer/createjobs"}>
            <Button className="flex">
              <span>
                <Plus />
              </span>
              Create New Job
            </Button>
          </Link>
        </div>
      </PageTitle>

      {/* job table */}
      <div className="flex h-auto w-full flex-col items-start gap-[1rem] self-stretch rounded-[1rem] bg-white px-[1rem] py-[1rem]">
        {/* <div className="flex h-auto w-full flex-row items-center justify-between self-stretch px-[1rem]">
          <h2 className="text-Medium-Title-Medium text-neutral-20">
            Recent Job Posts
          </h2>
          <p className="text-center text-Regular-Body-Large text-primary-40">
            View All
          </p>
        </div> */}

        <div className="w-full border-gray-200">
          <table className="h-auto w-full">
            <tbody>
              <tr className="h-auto w-full bg-[#F8FAF3] text-Semi-bold-Title-Medium text-[#5F5F5F]">
                <th className="w-1/4 py-[1.5rem] pl-[1rem] text-start">
                  Job Title
                </th>
                <th className="w-1/5 text-center">Applicant</th>
                <th className="w-1/5 text-center">Shortlisted</th>
                <th className="w-1/5 text-center">Status</th>
                <th className="w-1/5 text-nowrap text-center">Date posted</th>
                <th className="w-1/5 pr-[1rem] text-center">Action</th>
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
                    <td className="w-1/5 py-[1.5rem] pl-[1rem] text-start">
                      {person.title}
                    </td>
                    <td className="w-1/5 text-center">
                      {person.applicants_count}
                    </td>
                    <td className="w-1/5 text-center">
                      {person.shortlisted_count}
                    </td>
                    <td className={`w-1/5 text-center`}>
                      <span
                        className={`rounded-[6.25rem] ${colorStatus} px-[1rem] py-[0.625rem] text-[0.875rem] font-semibold`}
                      >
                        {person.status}
                      </span>
                    </td>
                    <td className="w-1/3 text-nowrap pr-4 text-center">
                      {formattedDate}
                    </td>
                    <td className="w-1/3 cursor-pointer text-nowrap pr-[1rem] text-center text-success-40">
                      <a className="text-Regular-Body-Medium" href="#">
                        View Candaidates
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  ) : (
    <>
      <Upperlayout />
      <EmptyState
        title="My Jobs"
        subTitle="Manage your job postings here"
        img={"/images/emptyJob.svg"}
        description={"Your Job List Is Empty"}
        subDescription={`Looks like you have not created a job yet. 
Click on the ‘Create New Job’ button below to create your first job 
.`}
      >
        <Link to={"/employer/createjobs"}>
          <Button className="flex">
            <span>
              <Plus />
            </span>
            Create New Job
          </Button>
        </Link>
      </EmptyState>
    </>
  );
}
