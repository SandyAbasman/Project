import { Plus } from "lucide-react";
import Button from "../../components/Button";

import { Link } from "react-router";
import { useState, useEffect } from "react";
import Loading from "../../components/Loading";
import { Table } from "antd";
import { NavLink } from "react-router";
import { useGetUserJobsMutation } from "../../redux/employerSlice";
import Upperlayout from "../../components/Upperlayout";

const JOBS_PAGE_SIZE = 10;

export default function Jobs() {
  const [page, setPage] = useState(0);
  const [getUserJobsData, { data: userJobsRaw, isLoading }] =
    useGetUserJobsMutation();

  useEffect(() => {
    const getUserJobs = async () => {
      try {
        await getUserJobsData({ page }).unwrap();
      } catch (error) {
        console.log(error);
      }
    };
    getUserJobs();
  }, [getUserJobsData, page]);

  const userJobs = Array.isArray(userJobsRaw)
    ? userJobsRaw
    : Array.isArray(userJobsRaw?.results)
      ? userJobsRaw.results
      : userJobsRaw?.data ?? [];
  const totalCount = userJobsRaw?.count ?? userJobsRaw?.total ?? userJobs.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / JOBS_PAGE_SIZE));

  const statusStyles = {
    active: " text-[#00571B] ",
    review: " text-[#842900]",
    draft: " text-[#484848]",
    closed: "text-[#484848]",
    completed: "text-[#484848]",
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
      className: "text-sm md:text-Medium-Body-Large text-left  text-[#777]",
      render: (_, record) => {
        const colorStatus = statusStyles[record.status];
        return (
          <span
            className={`rounded-full ${colorStatus} whitespace-nowrap text-start text-xs font-semibold capitalize md:text-sm`}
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
      className: "text-start",
      render: (_, record) => {
        const jobTitle = { name: record.title };
        return (
          <NavLink
            state={record.status === "draft" ? record : jobTitle}
            to={
              record.status === "draft"
                ? `/employer/createjobs`
                : `/employer/job_candidates/${record.id}`
            }
            className="text-nowrap text-start text-xs hover:text-primary-40 md:text-left md:text-Medium-Body-Large"
          >
            {record.status === "draft" ? (
              "Edit Job"
            ) : (
              <span>
                View <span className="hidden md:inline"> Candidates</span>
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

      <div className="flex w-full items-start justify-between gap-4">
        <div className="flex w-full flex-col gap-4">
          <div className="flex w-full items-start justify-between">
            <h2
              className={`text-Semi-bold-Headline-Medium text-primary-10 md:text-Semi-bold-Headline-Large`}
            >
              My Jobs
            </h2>
            <Link to={"/employer/createjobs"}>
              <Button className="flex px-2 py-1 text-sm md:px-[0.7rem] md:py-[0.4rem] md:text-base">
                <Plus />
                Create New Job
              </Button>
            </Link>
          </div>

          <p className="text-wrap text-Regular-Body-Small text-neutral-40 md:w-fit md:text-nowrap md:text-Regular-Body-Large">
            Manage your job postings and create new opportunies
          </p>
        </div>
      </div>

      {!isLoading ? (
        <div className="w-full rounded-lg bg-white px-2 py-2 md:rounded-[1rem] md:px-[1rem] md:py-[1rem]">
          <div className="w-full overflow-x-auto">
            <Table
              className="w-full text-center text-sm text-[#777] md:text-Medium-Body-Large"
              columns={Jobtablecolumns}
              dataSource={userJobs}
              pagination={{
                current: page + 1,
                pageSize: JOBS_PAGE_SIZE,
                responsive: true,
                total: totalCount,
                onChange: (p) => setPage(Math.max(0, p - 1)),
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
