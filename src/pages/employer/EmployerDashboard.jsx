import { useEffect, useState } from "react";
import Button from "../../components/Button";
import { useGetDashboardDataQuery, useGetProfileQuery } from "../../redux/profileSlice";
// import { useGetProfileQuery } from "../../redux/profileSlice";
import { EmptyState } from "./EmptyState";
import { Plus } from "lucide-react";
import Loading from "../../components/Loading";
import { Link, NavLink } from "react-router";
import Upperlayout from "../../components/Upperlayout";
import {
  useGetUserJobsMutation,
  useLazyMakePaymentForJobQuery,
} from "../../redux/employerSlice";
import { startJobPayment } from "./startJobPayment";
import { DashboardCard } from "./DashboardCard";
import { useEmployerTour } from "../../components/tour/useEmployerTour";
import { employerTourDataAttrs } from "../../components/tour/tour-targets";
// import { VerificationBanner } from "../../components/verification-banner";

const DASHBOARD_JOBS_PAGE_SIZE = 10;
const EMPLOYER_PROFILE_COMPLETION_CHECKS = [
  (profile) => String(profile?.name ?? "").trim() !== "",
  (profile) => String(profile?.last_name ?? "").trim() !== "",
  (profile) => String(profile?.email ?? "").trim() !== "",
  (profile) =>
    String(profile?.phone ?? profile?.phone_number ?? "").trim() !== "",
  (profile) => String(profile?.company_name ?? "").trim() !== "",
  (profile) => String(profile?.company_description ?? "").trim() !== "",
  (profile) => String(profile?.company_size ?? "").trim() !== "",
  (profile) => String(profile?.location ?? "").trim() !== "",
  (profile) => String(profile?.industry ?? "").trim() !== "",
  (profile) => String(profile?.photo ?? "").trim() !== "",
];

function getEmployerProfileCompletionPercent(profile) {
  const total = EMPLOYER_PROFILE_COMPLETION_CHECKS.length;
  const completed = EMPLOYER_PROFILE_COMPLETION_CHECKS.filter((check) =>
    check(profile),
  ).length;
  return Math.round((completed / total) * 100);
}

export default function EmployerDashboard() {
  const { data: dashboardData, isLoading } = useGetDashboardDataQuery();
  const { data: profileData } = useGetProfileQuery();
  const [page, setPage] = useState(0);
  const [getUserJobsData, { data: userJobsResponse }] = useGetUserJobsMutation();
  const [triggerJobPayment] = useLazyMakePaymentForJobQuery();
  const { requestInitialWelcomeIfNeeded } = useEmployerTour();

  // const { data: profileData } = useGetProfileQuery();

  useEffect(() => {
    const getUserJobs = async () => {
      try {
        await getUserJobsData({ page }).unwrap();
      } catch {
        // getUserJobs error handled silently or via UI
      }
    };
    getUserJobs();
  }, [getUserJobsData, page]);

  useEffect(() => {
    if (!isLoading) {
      requestInitialWelcomeIfNeeded();
    }
  }, [isLoading, requestInitialWelcomeIfNeeded]);

  const userJobs = Array.isArray(userJobsResponse)
    ? userJobsResponse
    : (userJobsResponse?.results ?? userJobsResponse?.data ?? []);
  const totalCount =
    typeof userJobsResponse?.count === "number"
      ? userJobsResponse.count
      : typeof userJobsResponse?.total === "number"
        ? userJobsResponse.total
        : null;
  const totalPages =
    totalCount != null
      ? Math.max(1, Math.ceil(totalCount / DASHBOARD_JOBS_PAGE_SIZE))
      : null;
  const hasNext =
    totalPages != null ? page < totalPages - 1 : (userJobs?.length ?? 0) >= DASHBOARD_JOBS_PAGE_SIZE;
  const hasPrev = page > 0;
  const showPagination = (userJobs?.length ?? 0) > 0 && (hasNext || hasPrev);
  const profileCompletion = getEmployerProfileCompletionPercent(profileData);
  const showProfileCompletionCard = profileCompletion < 100;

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

  return isLoading ? (
    <div className="my-[5rem] flex h-screen w-full flex-row items-start justify-center overflow-y-hidden">
      <Loading />
    </div>
  ) : (
    <div className="relative mb-8 flex h-auto w-full flex-col items-center gap-[1.69rem] bg-inherit">
      <Upperlayout />

      {/* Identity verification banner — disabled
      {(profileData?.id_verification_status === "pending" ||
        profileData?.id_verification_status === "failed") && (
        <VerificationBanner status={profileData?.id_verification_status} />
      )}
      */}

      {/* <div className="flex w-full flex-col gap-2 md:flex-row md:items-center md:justify-around md:gap-0"> */}
      {/* <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"> */}
      <div
        className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
        data-tour="employer-dashboard-cards"
      >
        <DashboardCard
          bg="bg-[#DDE7C7]"
          title="Total Applicants"
          number={dashboardData?.applicants}
          percent={`${dashboardData?.applicants_change >= 0 ? "+" : ""}${dashboardData?.applicants_change}%`}
          icon="/images/userIcon.svg"
          numberColor="text-[#466804]"
          percentColor={
            dashboardData?.applicants_change >= 0
              ? "text-[#007128]"
              : "text-[#E52A25]"
          }
        />
        <DashboardCard
          bg="bg-[#D7E6E6]"
          title="Profile Views"
          number={dashboardData?.profile_views}
          percent={`${dashboardData?.profile_views_change >= 0 ? "+" : ""}${dashboardData?.profile_views_change}%`}
          icon="/images/eyeIcon.svg"
          numberColor="text-[#3B6768]"
          percentColor={
            dashboardData?.profile_views_change >= 0
              ? "text-[#007128]"
              : "text-[#E52A25]"
          }
        />

        <DashboardCard
          bg="bg-[#8DD7A3]"
          title="Jobs Posted"
          titleColor="text-[#00230C]"
          number={dashboardData?.jobs_posted}
          percent={`${dashboardData?.profile_views_change >= 0 ? "+" : ""}${dashboardData?.profile_views_change}%`}
          icon="/images/dashboardStar.svg"
          numberColor="text-[#003B12]"
          percentColor={
            dashboardData?.profile_views_change >= 0
              ? "text-[#007128]"
              : "text-[#E52A25]"
          }
        />
        <DashboardCard
          bg="bg-[#C6ECCF]"
          title="Shortlisted"
          number={dashboardData?.shortlisted}
          percent={`${dashboardData?.shortlisted_change >= 0 ? "+" : ""}${dashboardData?.shortlisted_change}%`}
          icon="/images/user-plus.svg"
          numberColor="text-[#008C3C]"
          percentColor={
            dashboardData?.shortlisted_change >= 0
              ? "text-[#007128]"
              : "text-[#E52A25]"
          }
        />
      </div>
      {showProfileCompletionCard && (
        <div className="w-full rounded-xl border border-neutral-80 bg-white p-4 md:p-5">
          <h3 className="text-Semi-bold-Title-Medium text-primary-10">
            Profile completion
          </h3>
          <div className="mt-3 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <p className="text-Regular-Body-Medium text-neutral-60">
                Complete your profile
              </p>
              <p className="text-Medium-Body-Medium text-primary-20">
                {profileCompletion}%
              </p>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-neutral-90">
              <div
                className="h-full rounded-full bg-primary-40 transition-[width] duration-500"
                style={{ width: `${profileCompletion}%` }}
                aria-hidden
              />
            </div>
          </div>
        </div>
      )}
      <div
        data-tour={employerTourDataAttrs.recentJobPosts}
        className="w-full scroll-mt-24"
      >
      {userJobs?.length > 0 && (
        <div className="flex h-auto w-full flex-col items-start gap-[1rem] self-stretch rounded-lg bg-white px-[1rem] py-[1rem] shadow-md">
          <div className="flex h-auto w-full flex-row items-center justify-between self-stretch md:px-[1rem]">
            <h2 className="text-Medium-Title-Medium text-neutral-20">
              Recent Job Posts
            </h2>

            <p className="text-center text-Regular-Body-Large text-primary-40 hover:underline hover:opacity-80">
              <Link to={"/employer/jobs"}> View All </Link>
            </p>
          </div>

          <div className="w-full border-gray-200">
            <table className="h-auto w-full">
              <tbody className="w-full">
                <tr className="h-auto w-full bg-[#F8FAF3] text-Semi-bold-Title-Medium text-[#5F5F5F]">
                  <th className="w-1/3 py-4 pl-2 text-start sm:w-1/4 sm:pl-4 md:w-1/4">
                    Job Title
                  </th>
                  <th className="hidden text-center sm:table-cell sm:w-1/6">
                    Applicant
                  </th>
                  <th className="w-1/3 py-4 pl-2 text-center sm:w-1/4 sm:pl-4 md:w-1/4">
                    Status
                  </th>
                  <th className="hidden text-center sm:table-cell sm:w-1/6">
                    Date posted
                  </th>
                  <th className="w-1/3 py-4 pl-2 text-center sm:w-1/4 sm:pl-4 md:w-1/4">
                    Action
                  </th>
                </tr>
                {userJobs.map((person, index) => {
                  const { label: statusLabel, className: statusBadgeClass } =
                    getEmployerJobStatusBadge(person);
                  const date = new Date(person?.created_at);
                  const formattedDate = date.toISOString().split("T")[0];

                  function truncateTitle(title) {
                    if (!title) return "";
                    const words = title.split(" ");
                    if (words.length <= 5) return title;
                    return words.slice(0, 5).join(" ") + "....";
                  }

                  const jobTitle = { name: person.title };
                  const needsPayment =
                    person.status !== "draft" &&
                    person.payment_complete === false;

                  return (
                    <tr
                      className="h-auto w-full border-b text-Medium-Body-Small text-[#777] md:text-Medium-Body-Large"
                      key={index}
                    >
                      <td className="w-1/3 py-[1.5rem] pl-[1rem] text-start capitalize sm:w-1/4">
                        {truncateTitle(person.title)}
                      </td>
                      <td className="hidden w-1/4 text-center sm:table-cell">
                        {person.applicants_count}
                      </td>
                      <td
                        className={`w-1/3 py-[1.5rem] pl-[1rem] text-center sm:w-1/4`}
                      >
                        <span
                          className={` ${statusBadgeClass} inline-block rounded-[6.25rem] text-[0.65rem] font-semibold capitalize md:p-[0.4rem] md:text-Semi-bold-Body-Medium`}
                        >
                          {statusLabel}
                        </span>
                      </td>
                      <td className="hidden w-1/4 text-center sm:table-cell">
                        {formattedDate}
                      </td>
                      <td className="w-1/3 py-4 pl-2 text-center text-success-40 sm:w-1/4 sm:pl-4 md:w-1/4">
                        {person.status === "draft" ? (
                          <NavLink
                            state={person}
                            to="/employer/createjobs"
                            className="hover:underline"
                          >
                            Edit
                          </NavLink>
                        ) : needsPayment ? (
                          <button
                            type="button"
                            className="cursor-pointer text-accent-50 transition-colors hover:text-accent-40"
                            onClick={() =>
                              startJobPayment(triggerJobPayment, person.id)
                            }
                          >
                            Pay
                          </button>
                        ) : (
                          <NavLink
                            state={jobTitle}
                            to={`/employer/job_candidates/${person.id}`}
                            className="hover:underline"
                          >
                            View
                          </NavLink>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {showPagination && (
            <div className="mt-4 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
              <Button
                type="button"
                disabled={!hasPrev}
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                variant="outline"
              >
                Previous
              </Button>
              <span className="font-inter text-Regular-Body-Small text-neutral-40">
                Page {page + 1}
                {totalPages != null ? ` of ${totalPages}` : ""}
              </span>
              <Button
                type="button"
                disabled={!hasNext}
                onClick={() => setPage((p) => p + 1)}
                variant="outline"
              >
                Next
              </Button>
            </div>
          )}
        </div>
      )}

      {userJobs?.length === 0 && (
        <EmptyState
          img="/images/upcoming%20_interviews.png"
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
      </div>
    </div>
  );
}
