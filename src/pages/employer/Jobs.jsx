import { Plus } from "lucide-react";
import Button from "../../components/Button";

import { Link } from "react-router";
import { useState, useEffect } from "react";
import Loading from "../../components/Loading";
import { Table } from "antd";
import { NavLink } from "react-router";
import {
  useGetUserJobsMutation,
  useLazyMakePaymentForJobQuery,
} from "../../redux/employerSlice";
import { startJobPayment } from "./startJobPayment";
import Upperlayout from "../../components/Upperlayout";
import PageTitle, { mobileActionFirstLayout } from "../../components/PageTitle";

const JOBS_PAGE_SIZE = 10;

export default function Jobs() {
  const [page, setPage] = useState(0);
  const [getUserJobsData, { data: userJobsRaw, isLoading }] =
    useGetUserJobsMutation();
  const [triggerJobPayment] = useLazyMakePaymentForJobQuery();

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

  const statusStyles = {
    active: "bg-[#F5FCF7] text-[#00571B] ",
    review: "bg-[#FFF8F3] text-[#842900]",
    draft: "bg-[#FBFBFB] text-[#484848]",
    closed: "bg-[#FBFBFB] text-[#484848]",
    completed: "bg-[#FBFBFB] text-[#484848]",
  };

  const pendingPaymentStatusClass =
    "bg-yellow-50 text-yellow-800 ring-1 ring-inset ring-yellow-200/80 ";

  function getEmployerJobStatusBadge(job) {
    const statusKey = job?.status;
    if (statusKey === "draft") {
      return { label: "draft", className: statusStyles.draft };
    }
    if (statusKey === "review") {
      return { label: "under-review", className: statusStyles.review };
    }
    if (job?.payment_complete === false) {
      return { label: "Pending payment", className: pendingPaymentStatusClass };
    }
    return {
      label: statusKey === "review" ? "under-review" : statusKey,
      className: statusStyles[statusKey] ?? statusStyles.active,
    };
  }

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
        const { label: statusLabel, className: statusBadgeClass } =
          getEmployerJobStatusBadge(record);
        return (
          <span
            className={`inline-block rounded-full px-2 py-0.5 ${statusBadgeClass} whitespace-nowrap text-start text-xs font-semibold capitalize md:px-2.5 md:py-1 md:text-sm`}
          >
            {statusLabel}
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
        const needsPayment =
          record.status !== "draft" && record.payment_complete === false;

        if (record.status === "draft") {
          return (
            <NavLink
              state={record}
              to="/employer/createjobs"
              className="text-nowrap text-start text-xs hover:text-primary-40 md:text-left md:text-Medium-Body-Large"
            >
              Edit Job
            </NavLink>
          );
        }

        if (needsPayment) {
          return (
            <button
              type="button"
              className="cursor-pointer text-nowrap text-start text-xs text-accent-50 transition-colors hover:text-accent-40 md:text-left md:text-Medium-Body-Large"
              onClick={() => startJobPayment(triggerJobPayment, record.id)}
            >
              Pay
            </button>
          );
        }

        return (
          <NavLink
            state={jobTitle}
            to={`/employer/job_candidates/${record.id}`}
            className="text-nowrap text-start text-xs hover:text-primary-40 md:text-left md:text-Medium-Body-Large"
          >
            <span>
              View <span className="hidden md:inline"> Candidates</span>
            </span>
          </NavLink>
        );
      },
    },
  ];

  return (
    <div className="flex h-screen w-full flex-col items-start gap-4 bg-inherit md:gap-[1.69rem]">
      <Upperlayout />

      <PageTitle
        {...mobileActionFirstLayout}
        titleClassName="max-md:leading-snug"
        subTitleClassName="max-md:!flex-nowrap max-md:!whitespace-nowrap max-md:overflow-x-auto max-md:w-full max-md:max-w-full max-md:[scrollbar-width:thin]"
        tittle="My Jobs"
        subTitle="Manage your job postings and create new opportunities"
      >
        <Link to={"/employer/createjobs"}>
          <Button className="flex px-2 py-1 text-sm md:self-center md:px-[0.7rem] md:py-[0.4rem] md:text-base">
            <Plus />
            Create New Job
          </Button>
        </Link>
      </PageTitle>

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
