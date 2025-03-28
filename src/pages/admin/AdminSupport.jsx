import { useState } from "react";
import Button from "../../components/Button";
import PageTitle from "../../components/PageTitle";
import Search from "../../components/Search";
import {
  ChevronDown,
  CircleAlert,
  Clock,
  Dot,
  MessageCircle,
  X,
} from "lucide-react";

export const AdminSupport = () => {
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

      <PageTitle tittle="Support Management">
        <Button className="flex">Export Data</Button>
      </PageTitle>

      <FilterComponent />
      <div className="flex w-full flex-col gap-[1.5rem]">
        <SupportCard />
        <SupportCard />
      </div>
    </div>
  );
};

const FilterComponent = () => {
  return (
    <div className="flex w-full items-center justify-center p-[1rem]">
      <div className="flex w-full items-center justify-between gap-[1rem]">
        <div className="relative w-full">
          <input
            type="text"
            placeholder={"Search Tickets"}
            className="flex h-[3.875rem] w-full items-center self-stretch rounded-[0.25rem] border border-neutral-90 bg-white p-[0.525rem]"
          />
          <img
            src="/images/search.svg"
            className="absolute right-4 top-5 cursor-pointer"
          />
        </div>
        <DropDown />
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
        className="flex h-[3.875rem] w-full items-center justify-between rounded-[0.25rem] border border-neutral-90 bg-white p-[0.625rem] text-Medium-Body-Medium text-neutral-60"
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

const SupportCard = () => {
  const [OpenTicketDetails, setOpenTicketDetails] = useState(false);
  return (
    <div className="flex h-auto w-full flex-col gap-[1.5rem] rounded-[1.5rem] border bg-white p-[1.5rem]">
      <div className="flex h-auto w-full items-start justify-between border-b border-neutral-80 pb-[1rem]">
        <div className="flex h-auto w-full flex-col gap-[0.5rem]">
          <div className="flex items-center gap-[0.25rem]">
            <h2 className="text-Semi-bold-Title-Medium">Cannot post new job</h2>
            <p className="rounded-[6.25rem] bg-error-95 px-[1rem] py-[0.25rem] text-error-20">
              Urgent
            </p>
          </div>
          <div>
            <p className="flex items-center text-Regular-Body-Medium text-neutral-50">
              <MessageCircle className="mx-[2px] h-[1.25rem] w-[1.25rem]" />
              1 message <Dot />
              <CircleAlert className="mx-[2px] h-[1.25rem] w-[1.25rem] text-accent-60" />
              Technical <Dot />
              <Clock className="mx-[2px] h-[1.25rem] w-[1.25rem]" />
              About 2 hours ago
            </p>
          </div>
        </div>

        <div className="flex items-start">
          <p className="text-nowrap rounded-[6.25rem] bg-[#FFEE97] px-[1rem] py-[0.25rem] text-secondary-10">
            In-progress
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-[0.5rem]">
        <p className="flex items-center text-Regular-Body-Large text-neutral-50">
          <span>From:</span> Buildpro <span>{`(admin@buildpro.com)`}</span>
          <Dot />
          employer
        </p>
        <p className="text-Regular-Body-Large text-neutral-40">
          I am trying to post a new job but i keep getting an error. Please,
          what can i do?
        </p>
      </div>

      <div className="flex h-auto w-full justify-end">
        <p className="flex items-center gap-[0.62rem] px-[1.5rem] py-[0.38rem] text-primary-40">
          In Progress <ChevronDown />
        </p>
        <p className="flex items-center gap-[0.62rem] px-[1.5rem] py-[0.38rem] text-primary-40">
          Urgent <ChevronDown />
        </p>
        <button
          onClick={() => setOpenTicketDetails(true)}
          className="flex items-center gap-[0.62rem] rounded-[6.25rem] bg-primary-40 px-[1.5rem] py-[0.38rem] text-white"
        >
          View Details <ChevronDown />
        </button>
      </div>

      {OpenTicketDetails && (
        <TicketDetails setOpenTicketDetails={setOpenTicketDetails} />
      )}
    </div>
  );
};

const TicketDetails = ({ setOpenTicketDetails }) => {
  const [message, setMessage] = useState("");

  //   const handleSubmit = (e) => {
  //     e.preventDefault();
  //     setSuccess(true);
  //     setSheduleInterview(false);
  //   };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-[98%] gap-[1.5rem] rounded-[1rem] border border-[#757575] bg-primary-20 p-[1rem] md:ml-[10rem] md:w-[46.625rem] md:p-[2rem]">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-Semi-bold-Headline-Small text-white">
            Invite to interview
          </h2>
          <button
            onClick={() => setOpenTicketDetails(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="cursor-pointer text-white" />
          </button>
        </div>
        <hr className="my-4" />

        <div className="flex h-auto w-full flex-col gap-[1.5rem]">
          <h3 className="text-Semi-bold-Title-Medium text-primary-70">
            Subject: Cannot post new job
          </h3>
          <div className="flex flex-col gap-[0.5rem]">
            <p className="text-Regular-Body-Large text-neutral-40">
              I am trying to post a new job but i keep getting an error.
            </p>
            <p className="flex items-center text-Regular-Body-Large text-neutral-50">
              <span>From:{`(admin@buildpro.com)`}</span>
              <Dot />
              employer
              <span>@Buildpro </span>
            </p>
          </div>
        </div>

        <form className="my-[1rem]">
          <div className="mb-4">
            <label className="mb-2 block text-Medium-Body-Large text-white">
              Message
            </label>
            <textarea
              className="w-full rounded-[0.5rem] border border-primary-70 bg-inherit p-[1rem] text-white"
              rows="5"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <div className="flex justify-end">
            <Button type="button">Schedule Interview</Button>
          </div>
        </form>
      </div>
    </div>
  );
};
