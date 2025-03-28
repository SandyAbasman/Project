import { useState } from "react";
import Button from "../../components/Button";
import PageTitle from "../../components/PageTitle";
import Search from "../../components/Search";
import { ChevronDown } from "lucide-react";

function Employees() {
  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <div className="hidden h-auto w-full flex-col items-start justify-between self-stretch bg-white p-[1rem] md:flex md:flex-row md:items-center">
        {/* Search bar */}
        <div className="lg:w-2/3">
          <Search />
        </div>

        <div className="mt-4 flex h-auto flex-col items-center justify-center gap-[1.5rem] md:mt-0 md:flex-row md:justify-end lg:w-1/3">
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

      <PageTitle
        subTitle="Receive and manage applications posted by talents seekers with ease"
        tittle="All Applications"
      >
        <Button className="flex">Export Data</Button>
      </PageTitle>

      <FilterComponent />
    </div>
  );
}

export default Employees;

const FilterComponent = () => {
  return (
    <div className="flex w-full items-center justify-center p-[1rem]">
      <div className="flex w-full items-center justify-between gap-[1rem]">
        <div className="relative w-full">
          <input
            type="text"
            placeholder={"search Employee"}
            className="flex w-full items-center self-stretch rounded-[0.25rem] border border-neutral-90 bg-white p-[0.525rem]"
          />
          <img
            src="/images/search.svg"
            className="absolute right-4 top-3 cursor-pointer"
          />
        </div>
        <DropDown />
        <DropDown />
      </div>
    </div>
  );
};

const DropDown = () => {
  const [selected, setSelected] = useState("All Categories");
  const [open, setOpen] = useState(false);

  const options = ["All Categories", "Latest", "Popular"];

  return (
    <div className="relative w-full">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded-[0.25rem] border border-neutral-90 bg-white p-[0.625rem] text-Medium-Body-Medium text-neutral-60"
      >
        {selected}

        <ChevronDown className="h-[1.25rem] w-[1.25rem]" />
      </button>
      {open && (
        <ul className="absolute left-0 mt-1 w-full border border-neutral-90 bg-white text-Regular-Body-Medium shadow-lg">
          {options.map((option) => (
            <li
              key={option}
              className="cursor-pointer px-4 py-2 hover:bg-neutral-40 hover:text-white"
              onClick={() => {
                setSelected(option);
                setOpen(false);
              }}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};


// const Employee = () => {
//   return <div className="h-auto w-full p-[1.5rem]"></div>;
// };
