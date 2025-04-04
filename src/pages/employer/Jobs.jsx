import { Plus } from "lucide-react";
import Button from "../../components/Button";
import Upperlayout from "../../components/Upperlayout";
import PageTitle from "../../components/PageTitle";
import { Link } from "react-router";
import { useState, useEffect } from "react";

import Loading from "../../components/Loading";
import { Table } from "antd";
import { NavLink } from "react-router";
import EmptyState from "../../components/EmptyState";
import { useGetUserJobsMutation } from "../../redux/employerSlice";

export default function Jobs() {
  const [page] = useState(0);

  const [currentPage, setCurrentPage] = useState(1);
  const [getUserJobsData, { data: userJobs, isLoading }] =
    useGetUserJobsMutation();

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

  const statusStyles = {
    active: "bg-[#F5FCF7] text-[#00571B] ",
    review: "bg-[#FFF8F3] text-[#842900]",
    draft: "bg-[#FBFBFB] text-[#484848]",
    closed: "bg-[#FBFBFB] text-[#484848]",
    completed: "bg-[#FBFBFB] text-[#484848]",
  };

  const Jobtablecolumns = [
    {
      title: "Job Title",
      dataIndex: "title",
      className: "text-sm md:text-Medium-Body-Large text-nowrap text-[#777]",
    },
    {
      title: "Applicant",
      dataIndex: "applicants_count",
      className: "text-sm md:text-Medium-Body-Large text-[#777]",
      responsive: ["md"],
    },
    {
      title: "Shortlisted",
      dataIndex: "shortlisted_count",
      className: "text-sm md:text-Medium-Body-Large text-[#777]",
      responsive: ["md"],
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (_, record) => {
        const colorStatus = statusStyles[record.status];
        return (
          <span
            className={`rounded-full ${colorStatus} whitespace-nowrap px-2 py-1 text-xs font-semibold md:px-4 md:py-2 md:text-sm`}
          >
            {record.status}
          </span>
        );
      },
    },
    {
      title: "Date Posted",
      dataIndex: "created_at",
      responsive: ["md"],
      render: (_, record) => {
        const date = new Date(record?.created_at);
        const formattedDate = date.toISOString().split("T")[0];
        return (
          <span className="text-nowrap pr-2 text-sm md:pr-4 md:text-Medium-Body-Large">
            {formattedDate}
          </span>
        );
      },
    },
    {
      title: "Action",
      render: (_, record) => {
        const jobTitle = { name: record.title };
        return (
          <NavLink
            state={jobTitle}
            to={`/employer/job_candidates/${record.id}`}
            className="whitespace-nowrap text-xs underline hover:text-blue-600 md:text-Medium-Body-Large"
          >
            View<span className="hidden md:inline"> Candidates</span>
          </NavLink>
        );
      },
    },
  ];

  return (
    <div className="flex h-screen w-full flex-col items-start gap-4 bg-inherit md:gap-[1.69rem]">
      {/* upper level */}
      <Upperlayout />
      <PageTitle tittle="My Jobs">
        <div>
          <Link to={"/employer/createjobs"}>
            <Button className="flex px-2 py-1 text-sm md:px-[0.4rem] md:py-[0.4rem] md:text-base">
              <span className="mr-1">
                <Plus size={16} />
              </span>
              Create New Job
            </Button>
          </Link>
        </div>
      </PageTitle>

      {/* job table */}
      {!isLoading ? (
        <div className="w-full rounded-lg bg-white px-2 py-2 md:rounded-[1rem] md:px-[1rem] md:py-[1rem]">
          <div className="w-full overflow-x-auto">
            <Table
              className="w-full text-center text-sm text-[#777] md:text-Medium-Body-Large"
              columns={Jobtablecolumns}
              dataSource={userJobs}
              pagination={{
                current: currentPage,
                pageSize: 4,
                responsive: true,
                total: userJobs?.length,
                onChange: (page) => setCurrentPage(page),
                className: "responsive-pagination",
              }}
              scroll={{ x: true }}
              rowKey="id"
            />
          </div>
        </div>
      ) : (
        <div className="my-[5rem] flex w-full justify-center">
          <Loading />
        </div>
      )}

      {userJobs?.length === 0 && (
        <EmptyState
          img={"/images/emptyJob.svg"}
          description={"Your Job List Is Empty"}
          subDescription={`Looks like you have not created a job yet. 
Click on the ‘Create New Job’ button below to create your first job.`}
        />
      )}
    </div>
  );
}
