import { useState } from "react";
import Button from "../../components/Button";
import PageTitle from "../../components/PageTitle";

import {
  ChevronDown,
  CircleAlert,
  Clock,
  Dot,
  MessageCircle,
  X,
} from "lucide-react";
import Search from "../../components/Search";

// Mock data
const mockTickets = [
  {
    id: 1,
    title: "Cannot post new job",
    status: "In-progress",
    priority: "Urgent",
    category: "Technical",
    from: "Buildpro",
    email: "admin@buildpro.com",
    messages: 1,
    timestamp: "2 hours ago",
    content:
      "I'm trying to post a new job but keep getting an error. Please help!",
    responses: [],
  },
  {
    id: 2,
    title: "Payment issue",
    status: "Pending",
    priority: "High",
    category: "Billing",
    from: "ConstructCo",
    email: "billing@constructco.com",
    messages: 2,
    timestamp: "5 hours ago",
    content: "Payment gateway not working for subscription renewal",
    responses: [],
  },
];

export const AdminSupport = () => {
  const [tickets, setTickets] = useState(mockTickets);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const [selectedPriority, setSelectedPriority] = useState("All Priorities");

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch = ticket.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All Categories" ||
      ticket.category === selectedCategory;
    const matchesStatus =
      selectedStatus === "All Statuses" || ticket.status === selectedStatus;
    const matchesPriority =
      selectedPriority === "All Priorities" ||
      ticket.priority === selectedPriority;

    return matchesSearch && matchesCategory && matchesStatus && matchesPriority;
  });

  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit md:px-4">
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

      <FilterComponent
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
        selectedPriority={selectedPriority}
        setSelectedPriority={setSelectedPriority}
      />

      <div className="flex w-full flex-col gap-[1.5rem]">
        {filteredTickets.map((ticket) => (
          <SupportCard
            key={ticket.id}
            ticket={ticket}
            setTickets={setTickets}
          />
        ))}
      </div>
    </div>
  );
};

const FilterComponent = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedStatus,
  setSelectedStatus,
  selectedPriority,
  setSelectedPriority,
}) => {
  return (
    <div className="flex w-full items-center justify-center p-[1rem]">
      <div className="flex w-full flex-col gap-[1rem] md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:w-[40%]">
          <input
            type="text"
            placeholder="Search Tickets"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex h-[3.875rem] w-full items-center self-stretch rounded-[0.25rem] border border-neutral-90 bg-white p-[0.525rem]"
          />
          <img
            src="/images/search.svg"
            className="absolute right-4 top-5 cursor-pointer"
            alt="Search"
          />
        </div>

        <div className="grid w-full grid-cols-1 gap-[1rem] md:grid-cols-3 lg:flex lg:gap-[1rem]">
          <DropDown
            selected={selectedCategory}
            setSelected={setSelectedCategory}
            options={["All Categories", "Technical", "Billing", "Account"]}
          />
          <DropDown
            selected={selectedStatus}
            setSelected={setSelectedStatus}
            options={["All Statuses", "In-progress", "Resolved", "Pending"]}
          />
          <DropDown
            selected={selectedPriority}
            setSelected={setSelectedPriority}
            options={["All Priorities", "Urgent", "High", "Normal"]}
          />
        </div>
      </div>
    </div>
  );
};

const DropDown = ({ selected, setSelected, options }) => {
  const [open, setOpen] = useState(false);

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
        <ul className="absolute left-0 z-10 mt-1 w-full border border-neutral-90 bg-white text-Regular-Body-Medium shadow-lg">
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

const SupportCard = ({ ticket, setTickets }) => {
  const [openTicketDetails, setOpenTicketDetails] = useState(false);
  const [openStatusDropdown, setOpenStatusDropdown] = useState(false);
  const [openPriorityDropdown, setOpenPriorityDropdown] = useState(false);

  const statusOptions = ["In-progress", "Resolved", "Pending"];
  const priorityOptions = ["Urgent", "High", "Normal"];

  const handleStatusChange = (newStatus) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === ticket.id ? { ...t, status: newStatus } : t)),
    );
    setOpenStatusDropdown(false);
  };

  const handlePriorityChange = (newPriority) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticket.id ? { ...t, priority: newPriority } : t,
      ),
    );
    setOpenPriorityDropdown(false);
  };

  return (
    <div className="flex h-auto w-full flex-col gap-[1.5rem] rounded-[1.5rem] border bg-white p-[1.5rem]">
      {/* Header Section */}
      <div className="flex flex-col gap-[1rem] border-b border-neutral-80 pb-[1rem] md:flex-row md:justify-between">
        <div className="flex flex-col gap-[0.5rem]">
          <div className="flex flex-wrap items-center gap-[0.5rem]">
            <h2 className="text-Semi-bold-Title-Medium">{ticket.title}</h2>
            <span className="rounded-[6.25rem] bg-error-95 px-[1rem] py-[0.25rem] text-error-20">
              {ticket.priority}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-[0.5rem] text-Regular-Body-Medium text-neutral-50">
            <MessageCircle className="h-[1.25rem] w-[1.25rem]" />
            <span>
              {ticket.messages} message{ticket.messages !== 1 && "s"}
            </span>
            <Dot />
            <CircleAlert className="h-[1.25rem] w-[1.25rem] text-accent-60" />
            <span>{ticket.category}</span>
            <Dot />
            <Clock className="h-[1.25rem] w-[1.25rem]" />
            <span>{ticket.timestamp}</span>
          </div>
        </div>
        <div className="mt-[0.5rem] md:mt-0">
          <span className="rounded-[6.25rem] bg-[#FFEE97] px-[1rem] py-[0.25rem] text-secondary-10">
            {ticket.status}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col gap-[0.5rem]">
        <p className="flex flex-wrap items-center gap-[0.5rem] text-Regular-Body-Large text-neutral-50">
          <span>From:</span> {ticket.from} <span>({ticket.email})</span>
          <Dot />
          <span>employer</span>
        </p>
        <p className="text-Regular-Body-Large text-neutral-40">
          {ticket.content}
        </p>
      </div>

      <div className="flex w-full flex-wrap justify-end gap-[1rem]">
        {/* Status Dropdown */}

        <div className="relative">
          <button
            onClick={() => setOpenStatusDropdown(!openStatusDropdown)}
            className="flex items-center gap-[0.62rem] bg-white py-[0.38rem] text-primary-40"
          >
            {ticket.status}
            <ChevronDown className="h-[1.25rem] w-[1.25rem]" />
          </button>
          {openStatusDropdown && (
            <ul className="absolute right-0 z-20 mt-2 min-w-[10rem] rounded border border-neutral-90 bg-white shadow-lg">
              {statusOptions.map((option) => (
                <li
                  key={option}
                  className="cursor-pointer px-4 py-2 hover:bg-neutral-40 hover:text-white"
                  onClick={() => handleStatusChange(option)}
                >
                  {option}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Priority Dropdown */}
        <div className="relative">
          <button
            onClick={() => setOpenPriorityDropdown(!openPriorityDropdown)}
            className="flex items-center gap-[0.62rem] bg-white py-[0.38rem] text-primary-40"
          >
            {ticket.priority}
            <ChevronDown className="h-[1.25rem] w-[1.25rem]" />
          </button>
          {openPriorityDropdown && (
            <ul className="absolute right-0 z-20 mt-2 min-w-[10rem] rounded border border-neutral-90 bg-white shadow-lg">
              {priorityOptions.map((option) => (
                <li
                  key={option}
                  className="cursor-pointer px-4 py-2 hover:bg-neutral-40 hover:text-white"
                  onClick={() => handlePriorityChange(option)}
                >
                  {option}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* View Details Button */}
        <button
          onClick={() => setOpenTicketDetails(true)}
          className="flex items-center gap-[0.62rem] rounded-[6.25rem] bg-primary-40 px-[1.5rem] py-[0.38rem] text-white"
        >
          View Details
        </button>
      </div>

      {openTicketDetails && (
        <TicketDetails
          ticket={ticket}
          setOpenTicketDetails={setOpenTicketDetails}
          setTickets={setTickets}
        />
      )}
    </div>
  );
};

const TicketDetails = ({ ticket, setOpenTicketDetails, setTickets }) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticket.id
          ? {
              ...t,
              responses: [...t.responses, message],
              messages: t.messages + 1,
              status: "In-progress",
            }
          : t,
      ),
    );

    setMessage("");
    setOpenTicketDetails(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="mx-[1rem] w-full max-w-[46.625rem] rounded-[1rem] border border-[#757575] bg-primary-20 p-[1rem] md:p-[2rem]">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-Semi-bold-Headline-Small text-white">
            Ticket Details
          </h2>
          <button
            onClick={() => setOpenTicketDetails(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="cursor-pointer text-white" />
          </button>
        </div>
        <hr className="my-4" />

        <div className="flex flex-col gap-[1.5rem]">
          <h3 className="text-Semi-bold-Title-Medium text-primary-70">
            Subject: {ticket.title}
          </h3>
          <div className="flex flex-col gap-[0.5rem]">
            <p className="text-Regular-Body-Large text-neutral-40">
              {ticket.content}
            </p>
            <p className="flex flex-wrap items-center gap-[0.5rem] text-Regular-Body-Large text-neutral-50">
              <span>From: {ticket.from}</span>
              <span>({ticket.email})</span>
              <Dot />
              <span>employer</span>
            </p>
          </div>
        </div>

        {/* Responses */}
        <div className="my-4">
          <h4 className="mb-2 text-Medium-Body-Large text-white">Responses:</h4>
          {ticket.responses.map((response, index) => (
            <div
              key={index}
              className="mb-2 rounded bg-primary-30 p-3 text-white"
            >
              {response}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="my-[1rem]">
          <div className="mb-4">
            <label className="mb-2 block text-Medium-Body-Large text-white">
              Add Response
            </label>
            <textarea
              className="w-full rounded-[0.5rem] border border-primary-70 bg-inherit p-[1rem] text-white"
              rows="3"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your response here..."
            />
          </div>
          <div className="flex justify-end gap-[1rem]">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setOpenTicketDetails(false)}
            >
              Close
            </Button>
            <Button type="submit">Send Response</Button>
          </div>
        </form>
      </div>
    </div>
  );
};
