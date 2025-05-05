import { useState, useEffect, useCallback } from "react";
import Button from "../../components/Button";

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
      const jobResponse = await getExport({ type: "support" }).unwrap();
      const jobLink = document.createElement("a");
      jobLink.href = jobResponse;
      jobLink.setAttribute("download", "support.csv");
      document.body.appendChild(jobLink);
      jobLink.click();
      document.body.removeChild(jobLink);
      window.URL.revokeObjectURL(jobResponse);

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

      <div className="flex h-auto w-full flex-row items-center justify-start md:items-center md:justify-between">
        <div className="item-start flex w-full flex-shrink-0 flex-col gap-[0.5rem] md:w-full md:gap-[0.6875rem]">
          <div className="flex w-full items-center justify-between">
            <h2 className="text-Semi-bold-Title-Small text-primary-10 md:text-Semi-bold-Title-Large">
              Support Management
            </h2>
            <Button
              className="flex"
              onClick={handleExport}
              disabled={isExporting}
            >
              {isExporting ? "Exporting..." : "Export Data"}
            </Button>
          </div>
        </div>
      </div>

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

      <div className="flex w-full flex-col gap-[4rem]">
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
        return "bg-green-200 text-success-40";
      case "in_progress":
        return "bg-blue-100";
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
        return "bg-green-200 text-success-40";
      default:
        return "bg-gray-300";
    }
  };

  // Use a simple heuristic to determine if an admin response already exists.
  // (For example, if there is more than one message, we assume the admin has responded.)
  const adminResponseExists = ticket.messages && ticket.messages.length > 0;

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
    <div className="flex h-auto w-full flex-col gap-[0.5rem] rounded-[1.5rem] border bg-white p-[1.5rem] shadow-md">
      <div className="flex flex-col gap-[1rem] border-b border-neutral-80 pb-[1rem] md:flex-row md:justify-between">
        <div className="flex flex-col gap-[0.5rem]">
          <div className="flex flex-wrap items-center gap-[0.5rem]">
            <h2 className="text-Semi-bold-Title-Medium">{ticket.subject}</h2>
            <span
              className={`rounded-[6.25rem] px-[1rem] py-[0.25rem] capitalize ${getPriorityBgColor(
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
            className={`rounded-[6.25rem] px-[1rem] py-[0.25rem] capitalize ${getStatusBgColor(
              ticket.status,
            )}`}
          >
            {ticket.status === "in_progress" ? "In-Progress" : ticket.status}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-[0.5rem]">
        <p className="flex flex-wrap items-center gap-[0.1rem] text-Regular-Body-Large text-neutral-50">
          <span>From:</span> {ticket.user?.company_name}{" "}
          <span>{ticket.user?.name}</span> <span>({ticket.user?.email})</span>
        </p>
        <p className="text-Regular-Body-Large text-neutral-20">
          {ticket.description}
        </p>
      </div>

      <div className="my-1 flex flex-col gap-[0.2rem]">
        <h4 className="text-Medium-Body-Large text-white">Responses:</h4>
        {ticket.messages?.map((message) => (
          <div
            key={message.id}
            className="mb-4 rounded-md bg-primary-20 p-4 text-white"
          >
            <div className="mb-4 flex items-center gap-2">
              <img
                src={message.user?.photo || "/images/avatar-placeholder.png"}
                alt={message.user?.name}
                className="h-6 w-6 rounded-full"
              />
              <div>
                <p className="text-Medium-Body-Large capitalize">
                  {message.user?.name}
                </p>
                <p className="text-Regular-Body-Large text-neutral-80">
                  {new Date(message.created_at).toLocaleString()}
                </p>
              </div>
            </div>
            <p className="mt-2 text-Regular-Body-Large capitalize">
              {message.message}
            </p>
          </div>
        ))}
      </div>

      <div className="flex w-full flex-wrap justify-end gap-[1rem]">
        <div className="flex w-full gap-4 md:w-auto">
          <div className="relative w-full md:w-auto">
            <button
              onClick={() => setOpenStatusDropdown(!openStatusDropdown)}
              className="flex w-full items-center justify-center gap-2 rounded-[6.25rem] bg-primary-95 px-3 py-1 capitalize text-primary-40 md:w-auto md:justify-start"
            >
              {ticket.status === "in_progress" ? "In-Progress" : ticket.status}
              <ChevronDown className="h-4 w-4" />
            </button>
            {openStatusDropdown && (
              <ul className="absolute right-0 z-20 mt-2 min-w-[10rem] rounded border border-neutral-90 bg-white shadow-lg">
                {statusOptions.map((option) => (
                  <li
                    key={option}
                    className="cursor-pointer px-4 py-2 hover:bg-primary-40 hover:text-white"
                    onClick={() => handleStatusChange(option)}
                  >
                    {option}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="relative w-full md:w-auto">
            <button
              onClick={() => setOpenPriorityDropdown(!openPriorityDropdown)}
              className="flex w-full items-center justify-center gap-2 rounded-[6.25rem] bg-primary-95 px-3 py-1 text-center text-primary-40 md:w-auto md:justify-start"
            >
              {ticket.priority}
              <ChevronDown className="h-4 w-4" />
            </button>
            {openPriorityDropdown && (
              <ul className="absolute right-0 z-20 mt-2 min-w-[10rem] rounded border border-neutral-90 bg-white shadow-lg">
                {priorityOptions.map((option) => (
                  <li
                    key={option}
                    className="cursor-pointer px-4 py-2 hover:bg-primary-40 hover:text-white"
                    onClick={() => handlePriorityChange(option)}
                  >
                    {option}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Conditionally render the Add Response button only if no admin response exists */}
        {!adminResponseExists ? (
          <button
            onClick={() => setOpenTicketDetails(true)}
            className="flex w-full items-center justify-center gap-[0.62rem] rounded-[6.25rem] bg-primary-40 px-[1.5rem] py-[0.38rem] text-center text-white md:w-auto md:justify-start"
          >
            Add Response
          </button>
        ) : (
          <div
            onClick={() => setOpenTicketDetails(true)}
            className="flex w-full cursor-pointer items-center justify-center gap-[0.62rem] rounded-[6.25rem] bg-primary-40 px-[1.5rem] py-[0.38rem] text-center text-white md:w-auto md:justify-start"
          >
            View Response
          </div>
        )}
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

// const TicketDetails = ({ ticket, setOpenTicketDetails, fetchTickets }) => {
//   const [message, setMessage] = useState("");
//   const [createSupportMessage] = useCreateSupportMessageMutation();

//   const adminResponseExists = ticket.messages && ticket.messages.length > 0;

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!message.trim()) return;

//     try {
//       await createSupportMessage({
//         support_id: ticket.id,
//         text: message,
//       }).unwrap();

//       await fetchTickets();
//       setMessage("");
//       setOpenTicketDetails(false);
//     } catch (error) {
//       console.error("Failed to send message:", error);
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
//       <div className="mx-[1rem] w-full max-w-[46.625rem] rounded-[1rem] border border-[#757575] bg-primary-20 p-[1rem] md:p-[2rem]">
//         <div className="mb-4 flex items-center justify-between">
//           <h2 className="text-Semi-bold-Headline-Small text-white">
//             Ticket Details
//           </h2>
//           <button
//             onClick={() => setOpenTicketDetails(false)}
//             className="text-gray-500 hover:text-gray-700"
//           >
//             <X className="cursor-pointer text-white" />
//           </button>
//         </div>
//         <div className="border border-primary-30" />

//         <div className="my-4 flex flex-col gap-[0.5rem]">
//           <p className="flex flex-wrap items-center gap-[0.1rem] text-Regular-Body-Large text-neutral-70">
//             <span className="text-Semi-bold-Body-Large">From:</span>{" "}
//             {ticket.user?.company_name} <span>{ticket.user?.name}</span>{" "}
//             <span>({ticket.user?.email})</span>
//           </p>
//           <h3 className="text-Regular-Body-Large text-neutral-70">
//             <span className="text-Semi-bold-Body-Large"> Subject: </span>
//             {ticket.subject}
//           </h3>
//           <div className="flex flex-col gap-[0.5rem]">
//             <p className="text-Regular-Body-Large text-primary-90">
//               {ticket.description}
//             </p>
//           </div>
//         </div>

//         <div className="my-4 flex flex-col gap-[0.5rem]">
//           {ticket.messages?.map((message) => (
//             <div
//               key={message.id}
//               className="flex flex-col rounded bg-white p-3 text-neutral-40"
//             >
//               <div className="flex items-center gap-2">
//                 <img
//                   src={message.user?.photo || "/images/avatar-placeholder.png"}
//                   alt={message.user?.name}
//                   className="h-6 w-6 rounded-full"
//                 />
//                 <div>
//                   <p className="text-Medium-Body-Small">{message.user?.name}</p>
//                   <p className="text-Regular-Body-Small text-neutral-40">
//                     {new Date(message.created_at).toLocaleString()}
//                   </p>
//                 </div>
//               </div>
//               <p className="mt-2 text-Regular-Body-Medium text-neutral-20">
//                 {message.message}
//               </p>
//             </div>
//           ))}
//         </div>

//         <form onSubmit={handleSubmit} className="my-[1rem]">
//           {!adminResponseExists && (
//             <div className="mb-4">
//               <label className="mb-2 block text-Medium-Body-Large text-white">
//                 Add Response
//               </label>
//               <textarea
//                 className="w-full rounded-[0.5rem] border border-primary-70 bg-inherit p-[1rem] text-white"
//                 rows="3"
//                 value={message}
//                 onChange={(e) => setMessage(e.target.value)}
//                 placeholder="Type your response here..."
//               />
//             </div>
//           )}
//           <div className="flex justify-end gap-[1rem]">
//             <Button
//               type="button"
//               variant="secondary"
//               onClick={() => setOpenTicketDetails(false)}
//             >
//               Close
//             </Button>
//             {!adminResponseExists && (
//               <Button type="submit">Send Response</Button>
//             )}
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

const TicketDetails = ({ ticket, setOpenTicketDetails, fetchTickets }) => {
  const [message, setMessage] = useState("");
  const [createSupportMessage] = useCreateSupportMessageMutation();

  const adminResponseExists = ticket.messages && ticket.messages.length > 0;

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 md:items-center">
      <div className="max-h-auto mx-[1rem] my-4 w-full max-w-[46.625rem] rounded-[1rem] border border-[#757575] bg-primary-20 p-[1rem] md:my-0 md:max-h-none md:p-[2rem]">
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
        <div className="overflow-y-auto border border-primary-30" />

        {/* Scrollable content area */}
        <div className="my-4 flex flex-col gap-[0.5rem]">
          <div className="space-y-4">
            <p className="flex flex-wrap items-center gap-[0.1rem] text-Regular-Body-Large text-neutral-70">
              <span className="text-Semi-bold-Body-Large">From:</span>
              {ticket.user?.company_name} <span>{ticket.user?.name}</span>
              <span>({ticket.user?.email})</span>
            </p>
            <h3 className="text-Regular-Body-Large text-neutral-70">
              <span className="text-Semi-bold-Body-Large"> Subject: </span>
              {ticket.subject}
            </h3>
            <div className="flex flex-col gap-[0.5rem]">
              <p className="text-Regular-Body-Large text-primary-90">
                {ticket.description}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-[0.5rem]">
            {ticket.messages?.map((message) => (
              <div
                key={message.id}
                className="flex flex-col rounded bg-white p-3 text-neutral-40"
              >
                <div className="flex items-center gap-2">
                  <img
                    src={
                      message.user?.photo || "/images/avatar-placeholder.png"
                    }
                    alt={message.user?.name}
                    className="h-6 w-6 rounded-full"
                  />
                  <div>
                    <p className="text-Medium-Body-Small">
                      {message.user?.name}
                    </p>
                    <p className="text-Regular-Body-Small text-neutral-40">
                      {new Date(message.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-Regular-Body-Medium text-neutral-20">
                  {message.message}
                </p>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="my-[1rem]">
          {!adminResponseExists && (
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
          )}
          <div className="flex justify-end gap-[1rem]">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setOpenTicketDetails(false)}
            >
              Close
            </Button>
            {!adminResponseExists && (
              <Button type="submit">Send Response</Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
export default AdminSupport;
