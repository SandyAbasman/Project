import { useState, useEffect, useCallback } from "react";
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
import {
  useCreateSupportMessageMutation,
  useGetSupportMutation,
  useUpdateSupportMutation,
} from "../../redux/profileSlice";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import { toast } from "react-toastify";
import { useGetExportMutation } from "../../redux/adminSlice";

const AdminSupport = () => {
  const [tickets, setTickets] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedStatus, setSelectedStatus] = useState("All Statuses");
  const [selectedPriority, setSelectedPriority] = useState("All Priorities");
  const [getSupports] = useGetSupportMutation();
  const [isExporting, setIsExporting] = useState(false);
  const [getExport] = useGetExportMutation();

  const fetchTickets = useCallback(async () => {
    try {
      const params = {
        text: searchQuery,
        status:
          selectedStatus !== "All Statuses"
            ? selectedStatus.toLowerCase()
            : undefined,
        priority:
          selectedPriority !== "All Priorities"
            ? selectedPriority.toLowerCase()
            : undefined,
        category:
          selectedCategory !== "All Categories"
            ? selectedCategory.toLowerCase()
            : undefined,
      };

      const response = await getSupports(params).unwrap();
      setTickets(response);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    }
  }, [
    searchQuery,
    selectedCategory,
    selectedStatus,
    selectedPriority,
    getSupports,
  ]);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const jobResponse = await getExport({ type: "job" }).unwrap();
      const jobLink = document.createElement("a");
      jobLink.href = jobResponse;
      jobLink.setAttribute("download", "jobs.csv");
      document.body.appendChild(jobLink);
      jobLink.click();
      document.body.removeChild(jobLink);
      window.URL.revokeObjectURL(jobResponse);

      // Second export - Applications
      const applicationResponse = await getExport({
        type: "application",
      }).unwrap();
      const applicationLink = document.createElement("a");
      applicationLink.href = applicationResponse;
      applicationLink.setAttribute("download", "applications.csv");
      document.body.appendChild(applicationLink);
      applicationLink.click();
      document.body.removeChild(applicationLink);
      window.URL.revokeObjectURL(applicationResponse);

      toast.success("Data exported successfully!");
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Failed to export data");
    } finally {
      setIsExporting(false);
    }
  };
  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit md:px-4">
      <AdminUpperLayout />
      <PageTitle tittle="Support Management">
        <Button className="flex" onClick={handleExport} disabled={isExporting}>
          {isExporting ? "Exporting..." : "Export Data"}
        </Button>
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
        {tickets.map((ticket) => (
          <SupportCard
            key={ticket.id}
            ticket={ticket}
            fetchTickets={fetchTickets}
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
            options={["All Categories", "technical", "billing", "account"]}
          />
          <DropDown
            selected={selectedStatus}
            setSelected={setSelectedStatus}
            options={[
              "All Statuses",
              "open",
              "resolved",
              "in_progress",
              "pending",
            ]}
          />
          <DropDown
            selected={selectedPriority}
            setSelected={setSelectedPriority}
            options={["All Priorities", "urgent", "high", "medium", "low"]}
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

const SupportCard = ({ ticket, fetchTickets }) => {
  const [openTicketDetails, setOpenTicketDetails] = useState(false);
  const [openStatusDropdown, setOpenStatusDropdown] = useState(false);
  const [openPriorityDropdown, setOpenPriorityDropdown] = useState(false);
  const [updateSupport] = useUpdateSupportMutation();

  const statusOptions = ["open", "resolved", "in_progress", "closed"];
  const priorityOptions = ["urgent", "high", "medium", "low"];

  // Helper to return bg color class based on status
  const getStatusBgColor = (status) => {
    switch (status.toLowerCase()) {
      case "open":
        return "bg-green-200";
      case "resolved":
        return "bg-indigo-200";
      case "in_progress":
        return "bg-blue-200";
      case "closed":
        return "bg-gray-300";
      default:
        return "bg-[#FFEE97]";
    }
  };

  // Helper to return bg color class based on priority
  const getPriorityBgColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case "urgent":
        return "bg-red-200";
      case "high":
        return "bg-orange-200";
      case "medium":
        return "bg-yellow-200";
      case "low":
        return "bg-green-200";
      default:
        return "bg-gray-300";
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await updateSupport({
        support_id: ticket.id,
        description: ticket.description,
        subject: ticket.subject,
        status: newStatus,
        priority: ticket.priority,
        category: ticket.category,
      }).unwrap();
      await fetchTickets();
    } catch (error) {
      console.error("Failed to update status:", error);
    }
    setOpenStatusDropdown(false);
  };

  const handlePriorityChange = async (newPriority) => {
    try {
      await updateSupport({
        support_id: ticket.id,
        description: ticket.description,
        subject: ticket.subject,
        status: ticket.status,
        priority: newPriority,
        category: ticket.category,
      }).unwrap();
      await fetchTickets();
    } catch (error) {
      console.error("Failed to update priority:", error);
    }
    setOpenPriorityDropdown(false);
  };

  return (
    <div className="flex h-auto w-full flex-col gap-[0.5rem] rounded-[1.5rem] border bg-white p-[1.5rem]">
      <div className="flex flex-col gap-[1rem] border-b border-neutral-80 pb-[1rem] md:flex-row md:justify-between">
        <div className="flex flex-col gap-[0.5rem]">
          <div className="flex flex-wrap items-center gap-[0.5rem]">
            <h2 className="text-Semi-bold-Title-Medium">{ticket.subject}</h2>
            <span
              className={`rounded-[6.25rem] px-[1rem] py-[0.25rem] capitalize text-white ${getPriorityBgColor(
                ticket.priority,
              )}`}
            >
              {ticket.priority}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-[0.5rem] text-Regular-Body-Medium capitalize text-neutral-50">
            <MessageCircle className="h-[1.25rem] w-[1.25rem]" />
            <span>
              {ticket.messages?.length || 0} message
              {(ticket.messages?.length || 0) !== 1 && "s"}
            </span>
            <Dot />
            <CircleAlert className="h-[1.25rem] w-[1.25rem] capitalize text-accent-60" />
            <span>{ticket.category}</span>
            <Dot />
            <Clock className="h-[1.25rem] w-[1.25rem]" />
            <span>{new Date(ticket.created_at).toLocaleDateString()}</span>
          </div>
        </div>
        <div className="mt-[0.5rem] md:mt-0">
          <span
            className={`rounded-[6.25rem] px-[1rem] py-[0.25rem] capitalize text-secondary-10 ${getStatusBgColor(
              ticket.status,
            )}`}
          >
            {ticket.status === "in_progress" ? "In-Progress" : ticket.status}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-[0.5rem]">
        <p className="flex flex-wrap items-center gap-[0.5rem] text-Regular-Body-Large text-neutral-50">
          <span>From:</span> {ticket.user?.company_name}{" "}
          <span>({ticket.user?.email})</span>
          <Dot />
          <span>{ticket.user?.name}</span>
        </p>
        <p className="text-Regular-Body-Large text-neutral-40">
          {ticket.description}
        </p>
      </div>

      <div className="my-1 flex flex-col gap-[0.2rem]">
        <h4 className="text-Medium-Body-Large text-white">Responses:</h4>
        {ticket.messages?.map((message) => (
          <div
            key={message.id}
            className="rounded-md bg-neutral-50 p-4 text-white"
          >
            <div className="flex items-center gap-2">
              <img
                src={message.user?.photo || "/images/avatar-placeholder.png"}
                alt={message.user?.name}
                className="h-6 w-6 rounded-full"
              />
              <div>
                <p className="text-Medium-Body-Small capitalize">
                  {message.user?.name}
                </p>
                <p className="text-Regular-Body-Small text-neutral-80">
                  {new Date(message.created_at).toLocaleString()}
                </p>
              </div>
            </div>
            <p className="mt-2 text-Regular-Body-Medium capitalize">
              {message.message}
            </p>
          </div>
        ))}
      </div>

      <div className="flex w-full flex-wrap justify-end gap-[1rem]">
        <div className="relative">
          <button
            onClick={() => setOpenStatusDropdown(!openStatusDropdown)}
            className="flex items-center gap-2 rounded-[6.25rem] bg-primary-95 px-3 py-1 capitalize text-primary-40"
          >
            {ticket.status === "in_progress" ? "In-Progress" : ticket.status}

            <ChevronDown className="h-4 w-4" />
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

        <div className="relative">
          <button
            onClick={() => setOpenPriorityDropdown(!openPriorityDropdown)}
            className="flex items-center gap-2 rounded-[6.25rem] bg-primary-95 px-3 py-1 text-primary-40"
          >
            {ticket.priority}
            <ChevronDown className="h-4 w-4" />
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

        <button
          onClick={() => setOpenTicketDetails(true)}
          className="flex items-center gap-[0.62rem] rounded-[6.25rem] bg-primary-40 px-[1.5rem] py-[0.38rem] text-white"
        >
          Add Response
        </button>
      </div>

      {openTicketDetails && (
        <TicketDetails
          ticket={ticket}
          setOpenTicketDetails={setOpenTicketDetails}
          fetchTickets={fetchTickets}
        />
      )}
    </div>
  );
};

const TicketDetails = ({ ticket, setOpenTicketDetails, fetchTickets }) => {
  const [message, setMessage] = useState("");
  const [createSupportMessage] = useCreateSupportMessageMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    try {
      await createSupportMessage({
        support_id: ticket.id,
        text: message,
      }).unwrap();

      await fetchTickets();
      setMessage("");
      setOpenTicketDetails(false);
    } catch (error) {
      console.error("Failed to send message:", error);
    }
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
            Subject: {ticket.subject}
          </h3>
          <div className="flex flex-col gap-[0.5rem]">
            <p className="text-Regular-Body-Large text-neutral-40">
              {ticket.description}
            </p>
            <p className="flex flex-wrap items-center gap-[0.5rem] text-Regular-Body-Large text-neutral-50">
              <span>From: {ticket.user?.company_name}</span>
              <span>({ticket.user?.email})</span>
              <Dot />
              {ticket.user?.name}
            </p>
          </div>
        </div>

        <div className="my-4 flex flex-col gap-[2rem]">
          <h4 className="mb-2 text-Medium-Body-Large text-white">Response:</h4>
          {ticket.messages?.map((message) => (
            <div
              key={message.id}
              className="my-4 mb-2 flex flex-col gap-[2rem] rounded bg-primary-30 p-3 text-white"
            >
              <div className="flex items-center gap-2">
                <img
                  src={message.user?.photo || "/images/avatar-placeholder.png"}
                  alt={message.user?.name}
                  className="h-6 w-6 rounded-full"
                />
                <div>
                  <p className="text-Medium-Body-Small">{message.user?.name}</p>
                  <p className="text-Regular-Body-Small text-neutral-40">
                    {new Date(message.created_at).toLocaleString()}
                  </p>
                </div>
              </div>
              <p className="mt-2 text-Regular-Body-Medium">{message.message}</p>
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

export default AdminSupport;
