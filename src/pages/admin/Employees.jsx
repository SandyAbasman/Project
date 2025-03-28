import { useState } from "react";
import Button from "../../components/Button";
import PageTitle from "../../components/PageTitle";
import Search from "../../components/Search";
import { ChevronDown, Mail, Phone, TriangleAlert } from "lucide-react";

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
        subTitle="Manage all the employees on Uwa here"
        tittle="User  Management"
      >
        <Button className="flex">Export Data</Button>
      </PageTitle>

      <FilterComponent />
      <div className="flex w-full flex-col gap-[1rem]">
        <EmployeeCard />
        <EmployeeCard />
      </div>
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

const EmployeeCard = () => {
  const [isOverlay, setIsOverlay] = useState();
  return (
    <>
      <div className="flex h-auto w-full flex-col gap-[1.5rem] self-stretch rounded-[1rem] bg-white p-[1.5rem] shadow-md">
        <div className="flex items-center justify-between self-stretch">
          <div className="flex items-center gap-[1rem]">
            <img
              src="/images/candidatephoto.svg"
              className="hidden h-[3rem] w-[3rem] sm:block"
            />
            <div className="flex flex-col gap-1">
              <h3 className="text-Semi-bold-Title-Medium text-primary-10">
                John Smith
              </h3>

              <div className="flex items-center gap-[1rem]">
                <p className="flex items-center gap-[0.5rem] text-Medium-Title-Small text-neutral-60">
                  <Mail />
                  johnsmith@gmail.com
                </p>

                <p className="flex items-center gap-[0.5rem] text-Medium-Title-Small text-neutral-60">
                  <Phone />
                  {`(+234) 708 000 0000`}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-[1rem]">
            <p className="items-center rounded-[6.25rem] bg-[#E5F7E9] px-[0.625rem] py-[0.375rem] text-success-30">
              Active
            </p>
            <p className="items-center rounded-[6.25rem] bg-success-90 px-[0.625rem] py-[0.375rem] text-secondary-10">
              Unskilled
            </p>
          </div>
        </div>
        <div className="flex w-full items-center justify-end gap-[1rem]">
          <button className="rounded-[6.25rem] border border-neutral-50 p-[0.625rem] px-[1rem] text-center">
            Deactivate
          </button>
          <button
            onClick={() => setIsOverlay(true)}
            className="rounded-[6.25rem] border border-error-50 p-[0.625rem] px-[1rem] text-center text-error-50"
          >
            Delete
          </button>
        </div>
      </div>

      {isOverlay && <DeleteOverLay setIsOverlay={setIsOverlay} />}
    </>
  );
};

const DeleteOverLay = ({ setIsOverlay }) => {
  return (
    <div className="fixed inset-0 z-50 flex h-screen w-full items-center justify-center overflow-y-auto bg-[#93939380]/40 pl-[5rem] backdrop-blur-sm">
      <div className="flex w-[27rem] flex-col justify-center gap-[1rem] rounded-[1rem] bg-white p-[1.5rem]">
        <div className="flex items-start gap-[1rem] self-stretch">
          <TriangleAlert className="h-[2rem] w-[2rem] text-error-50" />
          <div className="flex flex-col items-start gap-[0.5rem]">
            <h3 className="text-Semi-bold-Title-Large text-neutral-40">
              Delete User
            </h3>
            <p className="text-Regular-Body-Large text-neutral-40">
              Are you sure you want to delete this user?
            </p>
          </div>
        </div>
        <div className="flex w-full items-center justify-end gap-[1rem]">
          <button
            onClick={() => setIsOverlay(false)}
            className="w-[10.1875rem] rounded-[6.25rem] border border-neutral-40 bg-white px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-neutral-40 hover:bg-error-50 hover:text-white"
          >
            Cancel
          </button>
          <button className="w-[10.1875rem] rounded-[6.25rem] border border-error-50 bg-error-50 px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-white hover:bg-white hover:text-neutral-40">
            Delete User
          </button>
        </div>
      </div>
    </div>
  );
};
