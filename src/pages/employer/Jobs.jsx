import { Plus } from "lucide-react";
import Button from "../../components/Button";
import Upperlayout from "../../components/Upperlayout";
import PageTitle from "../../components/PageTitle";
import { Link } from "react-router";
// import EmptyState from "../../components/EmptyState";
import { useState, useEffect } from "react";
import { useGetUserJobsMutation } from "../../redux/employerSlice";
import Loading from "../../components/Loading";
import { Table } from "antd";
import { NavLink } from "react-router";
import EmptyState from "../../components/EmptyState";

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
      className: "text-Medium-Body-Large text-nowrap text-[#777]",
      // No responsive prop - always visible
    },
    {
      title: "Applicant",
      dataIndex: "applicants_count",
      className: "text-Medium-Body-Large text-[#777]",
      responsive: ["md"], // Hidden on mobile
    },
    {
      title: "Shortlisted",
      dataIndex: "shortlisted_count",
      className: "text-Medium-Body-Large text-[#777]",
      responsive: ["md"], // Hidden on mobile
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (_, record) => {
        const colorStatus = statusStyles[record.status];
        return (
          <span
            className={`rounded-[6.25rem] ${colorStatus} px-[1rem] py-[0.625rem] text-[0.875rem] font-semibold`}
          >
            {record.status}
          </span>
        );
      },
      // No responsive prop - always visible
    },
    {
      title: "Date Posted",
      dataIndex: "created_at",
      responsive: ["md"], // Hidden on mobile
      render: (_, record) => {
        const date = new Date(record?.created_at);
        const formattedDate = date.toISOString().split("T")[0];
        return (
          <span className="w-1/3 text-nowrap pr-4 text-center">
            {formattedDate}
          </span>
        );
      },
    },
    {
      title: "Action",
      render: (_, record) => (
        <NavLink
          to={`/employer/job_candidates/${record.id}`}
          className="flex justify-center text-center underline md:block"
        >
          View Candidates
        </NavLink>
      ),
      // No responsive prop - always visible
    },
  ];

  // Remove the tablecolumns mapping and use Jobtablecolumns directly
  <Table
    className="h-auto w-full text-center text-Medium-Body-Large text-[#777]"
    columns={Jobtablecolumns} // Use original columns array
    dataSource={userJobs}
    expandable={{
      align: "center ",
      className: "w-60",
    }}
    pagination={{
      align: "center",
      current: currentPage,
      pageSize: 4,
      responsive: true,
      total: userJobs?.length,
      onChange: (page) => {
        setCurrentPage(page);
      },
    }}
  />;
  return (
    <div className="flex h-screen w-full flex-col items-start gap-[1.69rem] bg-inherit">
      {/* upper level */}
      <Upperlayout />
      <PageTitle tittle="My Jobs">
        <div>
          <Link to={"/employer/createjobs"}>
            <Button className="flex px-[0.4rem] py-[0.4rem]">
              <span>
                <Plus />
              </span>
              Create New Job
            </Button>
          </Link>
        </div>
      </PageTitle>

      {/* job table */}
      {!isLoading ? (
        <div className="flex h-auto w-full flex-col items-start gap-[1rem] self-stretch rounded-[1rem] bg-white px-[1rem] py-[1rem]">
          <div className="w-full border-gray-200">
            <Table
              className="h-auto w-full text-center text-Medium-Body-Large text-[#777]"
              columns={Jobtablecolumns}
              dataSource={userJobs}
              expandable={{
                align: "center",
                className: "w-60 text-center ",
              }}
              pagination={{
                align: "center",
                current: currentPage,
                pageSize: 4,
                responsive: true,
                total: userJobs?.length,
                onChange: (page) => {
                  setCurrentPage(page);
                },
              }}
            />
          </div>
        </div>
      ) : (
        <div className="my-[5rem] flex h-auto w-full flex-row items-center justify-center">
          <Loading />
        </div>
      )}

      {userJobs?.length === 0 && (
        <>
          <EmptyState
            img={"/images/emptyJob.svg"}
            description={"Your Job List Is Empty"}
            subDescription={`Looks like you have not created a job yet. 
Click on the ‘Create New Job’ button below to create your first job 
.`}
          ></EmptyState>
        </>
      )}
    </div>
  );
}
