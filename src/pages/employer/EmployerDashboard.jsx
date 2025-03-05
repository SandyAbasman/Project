/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import Button from "../../components/Button";
import {
  useGetDashboardDataQuery,
  useGetUserJobsMutation,
} from "../../redux/profileSlice";
import Search from "../../components/Search";
import emptyJobIcon from "../../assets/emptyJobIcon.svg";
import Loading from "../../components/Loading";

export default function EmployerDashboard() {
  // data, isLoading, error
  const { data: dashboardData, isLoading } = useGetDashboardDataQuery();
  const [page, setPages] = useState("1");
  const [getUserJobsData, { data: userJobs }] = useGetUserJobsMutation();

  useEffect(() => {
    const getUserJobs = async () => {
      try {
        await getUserJobsData({ text: page }).unwrap();
      } catch (error) {
        console.log(error);
      }
    };
    getUserJobs();
  }, [getUserJobsData, page]);

  const currentPage = (page) => {
    setPages(page);
  };
  console.log(currentPage);

  //  const people = [
  //   {
  //     name: "Lindsay Walton",
  //     applicants: "8",
  //     status: "Approved",
  //     datePosted: "2024-03-15",
  //   },
  //   {
  //     name: "Lindsay Walton",
  //     applicants: "15",
  //     status: "Approved",
  //     datePosted: "2024-03-15",
  //   },
  //   {
  //     name: "Lindsay Walton",
  //     applicants: "3",
  //     status: "under Review",
  //     datePosted: "2024-03-15",
  //   },
  //   {
  //     name: "Lindsay Walton",
  //     applicants: "3",
  //     status: "under Review",
  //     datePosted: "2024-03-15",
  //   },
  // ];

  return (
    <div className="flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit">
      {/* Upper level */}
      <div className="flex h-auto w-full flex-row items-start justify-between self-stretch bg-white p-[1rem]">
        {/* Search bar */}
        <div className="w-2/3">
          <Search />
        </div>

        <div className="flex h-auto w-1/3 flex-row items-center justify-center gap-[1.5rem]">
          <Button className="flex gap-[0.62rem] border border-primary-40 bg-white text-primary-40">
            <img src="/images/plus.svg" alt="Plus icon" />
            Post a Job
          </Button>

          <div>
            <p className="text-Medium-Body-Large text-primary-10">Blog</p>
          </div>

          <div className="relative h-fit w-fit">
            <img
              src="/images/bell.svg"
              alt="Notifications"
              className="h-[1.5rem] w-[1.55563rem]"
            />
            <span className="absolute -right-[7px] -top-[4px] flex h-[0.9375rem] w-[0.97225rem] flex-shrink-0 flex-col items-center justify-center rounded-[6.25rem] bg-accent-60 p-[0.625rem] text-center text-Medium-Body-Small text-white">
              0
            </span>
          </div>
        </div>
      </div>

      {/* Dashboard cards */}
      <>
        {isLoading ? (
          <div className="flex h-96 w-full flex-row items-center justify-center">
            <Loading />
          </div>
        ) : (
          <>
            <div className="flex w-full flex-row items-center justify-between self-stretch">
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
                  <p className="text-center text-Regular-Body-Large text-primary-40">
                    View All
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
                      {userJobs.map((person, index) => (
                        <tr
                          className="h-auto w-full border-b text-Medium-Body-Large text-[#777]"
                          key={index}
                        >
                          <td className="w-1/4 py-[1.5rem] pl-[1rem] text-start">
                            {person.name}
                          </td>
                          <td className="w-1/4 text-center">
                            {person.applicants}
                          </td>
                          <td className="w-1/4 text-center">
                            <span className="rounded-[6.25rem] bg-[#F5FCF7] p-[0.625rem] text-[0.875rem] font-[500] text-success-30">
                              {person.status}
                            </span>
                          </td>
                          <td className="w-1/4 text-center">
                            {person.datePosted}
                          </td>
                          <td className="w-1/4 cursor-pointer pr-[2rem] text-right text-success-40">
                            <a href="#"> View</a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="flex w-full flex-row items-center justify-center">
                {/* no job post yet */}
                <img
                  src={emptyJobIcon}
                  alt="Empty Job post Icon"
                  className="w-96"
                />
              </div>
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
