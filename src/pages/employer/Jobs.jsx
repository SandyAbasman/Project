import { Plus } from "lucide-react";
import Button from "../../components/Button";

import PageTitle from "../../components/PageTitle";
import { Link } from "react-router";
import { useState, useEffect } from "react";
import Loading from "../../components/Loading";
import { Table } from "antd";
import { NavLink } from "react-router";
import { useGetUserJobsMutation } from "../../redux/employerSlice";
import Upperlayout from "../../components/Upperlayout";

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

  // const validJobs = (userJobs || []).filter(
  //   (n) => n?.payment_complete === true,
  // );

  const Jobtablecolumns = [
    {
      title: "Job Title",
      dataIndex: "title",
      // className: "text-sm md:text-Medium-Body-Large text-nowrap text-[#777]",
      // responsive: ["md"],
      render: (_, record) => {
        const words = record.title.trim().split(/\s+/);
        const truncatedTitle =
          words.slice(0, 5).join(" ") + (words.length > 5 ? " .." : "");
        return <p className="w-auto text-wrap capitalize">{truncatedTitle}</p>;
      },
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
      className:
        "text-sm md:text-Medium-Body-Large md:text-left    text-center text-[#777]",
      render: (_, record) => {
        const colorStatus = statusStyles[record.status];
        return (
          <span
            className={`rounded-full ${colorStatus} whitespace-nowrap px-2 py-1 text-start text-xs font-semibold capitalize md:px-4 md:py-2 md:text-sm`}
          >
            {record.status === "review" ? "under-review" : record.status}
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
      className: "text-center",
      render: (_, record) => {
        const jobTitle = { name: record.title };
        return (
          <NavLink
            state={jobTitle}
            to={`/employer/job_candidates/${record.id}`}
            className="whitespace-nowrap text-center text-xs hover:text-blue-600 md:text-left md:text-Medium-Body-Large"
          >
            {record.status === "draft" ? (
              "Edit Job"
            ) : (
              <span>
                View <span className="hidden md:inline"> Candidates</span>{" "}
              </span>
            )}
          </NavLink>
        );
      },
    },
  ];

  return (
    <div className="flex h-screen w-full flex-col items-start gap-4 bg-inherit md:gap-[1.69rem] md:px-[2rem]">
      <Upperlayout />
      <PageTitle
        tittle="My Jobs"
        subTitle={"Manage your job postings and create new opportunies"}
      >
        <div>
          <Link to={"/employer/createjobs"}>
            <Button className="flex px-2 py-1 text-sm md:px-[0.7rem] md:py-[0.4rem] md:text-base">
              <Plus />
              Create New Job
            </Button>
          </Link>
        </div>
      </PageTitle>

      {!isLoading ? (
        <div className="w-full rounded-lg bg-white px-2 py-2 md:rounded-[1rem] md:px-[1rem] md:py-[1rem]">
          <div className="w-full overflow-x-auto">
            <Table
              className="w-full text-center text-sm text-[#777] md:text-Medium-Body-Large"
              columns={Jobtablecolumns}
              dataSource={userJobs}
              pagination={{
                current: currentPage,
                pageSize: 10,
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
    </div>
  );
}
