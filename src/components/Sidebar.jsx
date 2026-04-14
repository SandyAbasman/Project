import { NavLink, useLocation } from "react-router";
import Profile from "./Profile";
import Logout from "./Logout";
import { useGetNotificationQuery } from "../redux/employerSlice";
import { useGetEmployeeNotificationsQuery } from "../redux/employeeSlice";
import { useGetAdminNotificationsQuery } from "../redux/adminSlice";

function isNotificationsNavItem(item) {
  const link = String(item.link ?? "").toLowerCase();
  const name = String(item.name ?? "").toLowerCase();
  return name.includes("notification") || link.includes("notification");
}

function unreadCountForRole(role, employerData, employeeData, adminData) {
  if (role === "employer") return employerData?.unread_count;
  if (role === "employee") return employeeData?.unread_count;
  if (role === "admin") return adminData?.unread_count;
  return undefined;
}

export default function Sidebar({ Navcontent, closeSidebar }) {
  const { pathname } = useLocation();
  const role = pathname.split("/")[1] || "";

  const { data: employerNotificationData } = useGetNotificationQuery(undefined, {
    skip: role !== "employer",
  });
  const { data: employeeNotificationData } = useGetEmployeeNotificationsQuery(undefined, {
    skip: role !== "employee",
  });
  const { data: adminNotificationData } = useGetAdminNotificationsQuery(undefined, {
    skip: role !== "admin",
  });

  const sidebarUnreadCountRaw = unreadCountForRole(
    role,
    employerNotificationData,
    employeeNotificationData,
    adminNotificationData,
  );
  const sidebarUnreadCount =
    typeof sidebarUnreadCountRaw === "number" && sidebarUnreadCountRaw > 0
      ? sidebarUnreadCountRaw
      : 0;
  const unreadSidebarLabel =
    sidebarUnreadCount > 99 ? "99+" : String(sidebarUnreadCount);
  /** Slightly smaller type so 2–3 chars stay inside a fixed circle. */
  const unreadSidebarBadgeTextClass =
    unreadSidebarLabel.length >= 3
      ? "text-[0.5rem]"
      : unreadSidebarLabel.length === 2
        ? "text-[0.5625rem]"
        : "text-[0.625rem]";

  return (
    <div className="fixed bottom-0 left-0 top-16 z-30 flex h-[calc(100dvh-4rem)] min-h-0 w-full max-w-[18rem] flex-col overflow-hidden bg-primary-10 px-[1.5rem] py-[2rem] max-md:py-4 md:static md:top-auto md:z-auto md:h-full md:max-h-none md:w-full md:max-w-none">
      <div className="no-scrollbar flex min-h-0 w-full min-w-0 flex-1 flex-col items-start gap-[1rem] self-stretch overflow-y-auto overscroll-y-contain [-webkit-overflow-scrolling:touch]">
        <span className="hidden md:block">
          <Profile />
        </span>

        <div className="flex flex-col items-start gap-[0.5rem] self-stretch">
          {Navcontent.map((item, index) => {
            const showUnreadBadge =
              isNotificationsNavItem(item) && sidebarUnreadCount > 0;
            return (
              <NavLink
                onClick={closeSidebar}
                key={index}
                to={item.link}
                className={({ isActive, isPending }) =>
                  isPending
                    ? "pending"
                    : isActive
                      ? "flex h-auto w-full flex-row items-center justify-between gap-[0.625rem] self-stretch rounded-[0.5rem] bg-primary-40 px-[1rem] py-[0.75rem] text-Medium-Body-Large text-white whitespace-nowrap transition-colors duration-150 hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-80 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-10"
                      : "flex h-auto w-full flex-row items-center justify-between gap-[0.625rem] self-stretch rounded-[0.5rem] bg-transparent px-[1rem] py-[0.75rem] text-Medium-Body-Large text-white whitespace-nowrap transition-colors duration-150 hover:bg-primary-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-80 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-10"
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex min-w-0 flex-1 items-center gap-[0.625rem]">
                      <img
                        src={item.icon}
                        className="h-[1.25rem] w-[1.25rem] shrink-0"
                        alt=""
                      />
                      <span className="truncate">{item.name}</span>
                    </span>
                    {showUnreadBadge ? (
                      <span
                        className={`box-border flex h-6 w-6 min-h-6 min-w-6 max-h-6 max-w-6 flex-none shrink-0 items-center justify-center self-center overflow-hidden rounded-full p-0 font-semibold tabular-nums leading-none antialiased [font-feature-settings:'tnum'] ${unreadSidebarBadgeTextClass} ${
                          isActive
                            ? "bg-white text-primary-40"
                            : "bg-primary-40 text-white"
                        }`}
                        aria-label={`${sidebarUnreadCount} unread notifications`}
                      >
                        {unreadSidebarLabel}
                      </span>
                    ) : null}
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </div>
      <div className="w-full shrink-0">
        <Logout />
      </div>
    </div>
  );
}
