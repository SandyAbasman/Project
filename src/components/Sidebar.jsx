/* eslint-disable react/prop-types */
import { NavLink } from "react-router";
import Profile from "./Profile";
import Logout from "./Logout";

export default function Sidebar({ Navcontent }) {
  return (
    <div className="flex w-[17.9375rem] flex-shrink-0 flex-col items-start justify-between gap-[3rem] bg-primary-10 px-[1.5rem] py-[2rem]">
      <div className="flex w-full flex-col items-start gap-[3rem] self-stretch">
        <Profile />
        <div className="flex flex-col items-start gap-[0.5rem] self-stretch">
          {Navcontent.map((item, index) => {
            return (
              <NavLink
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
