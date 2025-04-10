/* eslint-disable react/prop-types */
import { NavLink } from "react-router";
import Profile from "./Profile";
import Logout from "./Logout";

export default function Sidebar({ Navcontent, closeSidebar }) {
  return (
    <div className="fixed bottom-0 left-0 top-16 md:top-0 flex flex-col items-start gap-[1rem] bg-primary-10 px-[1.5rem] py-[2rem]">
      <div className="flex w-full flex-col items-start gap-[1rem] self-stretch overflow-y-auto scroll no-scrollbar">
        <span className="hidden md:block"><Profile /></span>

        {/* <section className="flex items-center gap-[1rem] md:hidden mb-4">

          <Link to="/employee/searchjobs" onClick={closeSidebar}>
            <Button className="flex gap-[0.62rem] px-[1rem] py-[0.75rem] border rounded-xl border-primary-40 bg-primary-100 text-primary-40">
              <img src="/images/search.svg" />
              Find Jobs
            </Button>
          </Link>


          <Link
            onClick={closeSidebar}
            to="/employee/blog"
            className="py-[0.75rem] w-fit px-2 border rounded-xl border-primary-40 bg-primary-100 text-primary-40"
          >
            Blog
          </Link>



        </section> */}
        <div className="flex flex-col items-start gap-[0.5rem] self-stretch">
          {Navcontent.map((item, index) => {
            return (
              <NavLink
                onClick={closeSidebar}
                key={index}
                to={item.link}
                className={({ isActive, isPending }) =>
                  isPending
                    ? "pending"
                    : isActive
                      ? "flex h-auto w-full flex-row items-center gap-[0.625rem] self-stretch rounded-[0.5rem] bg-primary-40 px-[1.5rem] py-[0.75rem] text-Medium-Body-Large text-white"
                      : "flex h-auto w-full flex-row items-center gap-[0.625rem] self-stretch bg-primary-10 px-[1.5rem] py-[0.75rem] text-Medium-Body-Large text-white"
                }
              >
                <img src={item.icon} className="h-[1.25rem] w-[1.25rem]" />
                {item.name}
              </NavLink>
            );
          })}
        </div>
      </div>
      <Logout />
    </div>
  );
}
