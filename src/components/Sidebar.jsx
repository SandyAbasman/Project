import { NavLink, useLocation } from "react-router";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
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

export default function Sidebar({
  Navcontent,
  closeSidebar,
  collapsed = false,
  onToggleCollapse,
}) {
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

  const navActive =
    "flex h-auto w-full flex-row items-center justify-between gap-[0.625rem] self-stretch whitespace-nowrap rounded-[0.5rem] bg-primary-40 px-[1rem] py-[0.75rem] text-Medium-Body-Large text-white transition-colors duration-150 hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-80 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-10 md:min-h-[2.75rem]";
  const navIdle =
    "flex h-auto w-full flex-row items-center justify-between gap-[0.625rem] self-stretch whitespace-nowrap rounded-[0.5rem] bg-transparent px-[1rem] py-[0.75rem] text-Medium-Body-Large text-white transition-colors duration-150 hover:bg-primary-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-80 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-10 md:min-h-[2.75rem]";
  const navCollapsedActive = `${navActive} md:justify-center md:gap-0 md:px-2 md:py-[0.625rem]`;
  const navCollapsedIdle = `${navIdle} md:justify-center md:gap-0 md:px-2 md:py-[0.625rem]`;

  return (
    <div
      className={`fixed bottom-0 left-0 top-16 z-30 flex h-[calc(100dvh-4rem)] min-h-0 w-full max-w-[18rem] flex-col overflow-hidden bg-primary-10 py-[2rem] max-md:overflow-x-hidden max-md:px-[1.5rem] max-md:py-4 md:relative md:top-auto md:z-40 md:h-full md:max-h-none md:w-full md:max-w-none md:overflow-visible ${
        collapsed
          ? "md:px-2 md:py-4"
          : "px-[1.5rem]"
      }`}
    >
      <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col">
        <div
          className={`relative mb-3 hidden w-full shrink-0 overflow-visible md:mb-4 md:block ${
            collapsed ? "z-50" : "z-40"
          }`}
        >
          <div className="relative z-[1] min-w-0 pr-1">
            <Profile compact={collapsed} />
          </div>
          {typeof onToggleCollapse === "function" ? (
            <button
              type="button"
              onClick={onToggleCollapse}
              className={`absolute top-1/2 z-[120] flex h-9 w-9 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border border-white/20 bg-primary-10 text-white shadow-md shadow-black/20 ring-1 ring-black/10 transition hover:border-white/30 hover:bg-primary-20 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-80 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-10 ${
                collapsed
                  ? "right-[-0.5rem]"
                  : "right-[-1.5rem]"
              }`}
              aria-expanded={!collapsed}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4 shrink-0" aria-hidden />
              ) : (
                <PanelLeftClose className="h-4 w-4 shrink-0" aria-hidden />
              )}
            </button>
          ) : null}
        </div>

        <div className="relative z-0 flex min-h-0 w-full flex-1 flex-col items-start gap-[0.5rem] self-stretch overflow-y-auto overscroll-y-contain [-webkit-overflow-scrolling:touch] [scrollbar-color:#7D8494_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#7D8494] [&::-webkit-scrollbar-track]:bg-transparent">
          {Navcontent.map((item, index) => {
            const showUnreadBadge =
              isNotificationsNavItem(item) && sidebarUnreadCount > 0;
            return (
              <NavLink
                onClick={closeSidebar}
                key={index}
                to={item.link}
                title={item.name}
                data-tour={item.dataTour}
                className={({ isActive, isPending }) => {
                  if (isPending) return "pending";
                  const base = isActive ? navActive : navIdle;
                  const narrow = isActive ? navCollapsedActive : navCollapsedIdle;
                  return collapsed ? narrow : base;
                }}
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`flex min-w-0 flex-1 items-center gap-[0.625rem] ${
                        collapsed ? "md:flex-none md:justify-center" : ""
                      }`}
                    >
                      <span
                        className={`relative shrink-0 ${
                          collapsed ? "md:inline-flex" : ""
                        }`}
                      >
                        <img
                          src={item.icon}
                          className="h-[1.25rem] w-[1.25rem] shrink-0"
                          alt=""
                        />
                        {showUnreadBadge && collapsed ? (
                          <span
                            className={`absolute -right-1 -top-1 box-border flex h-4 min-w-4 max-w-[1.25rem] items-center justify-center rounded-full px-0.5 font-semibold tabular-nums leading-none antialiased [font-feature-settings:'tnum'] ${unreadSidebarBadgeTextClass} ${
                              isActive
                                ? "bg-white text-primary-40"
                                : "bg-primary-40 text-white"
                            }`}
                            aria-hidden
                          >
                            {unreadSidebarLabel}
                          </span>
                        ) : null}
                      </span>
                      <span
                        className={`truncate ${
                          collapsed ? "md:sr-only" : ""
                        }`}
                      >
                        {item.name}
                      </span>
                    </span>
                    {showUnreadBadge && !collapsed ? (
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
        <Logout compact={collapsed} />
      </div>
    </div>
  );
}
