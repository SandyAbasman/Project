/* eslint-disable react/prop-types */
import { useState } from "react";
import {
  ChevronDown,
  CircleAlert,
  Clock,
  Dot,
  MessageCircle,
} from "lucide-react";
import { useUpdateSupportMutation } from "../../../redux/profileSlice";
import { getStatusBgColor, getPriorityBgColor, SUPPORT_STATUS_OPTIONS, SUPPORT_PRIORITY_OPTIONS } from "./constants";
import TicketDetails from "./TicketDetails";

const SupportCard = ({ ticket, fetchTickets }) => {
  const [openTicketDetails, setOpenTicketDetails] = useState(false);
  const [openStatusDropdown, setOpenStatusDropdown] = useState(false);
  const [openPriorityDropdown, setOpenPriorityDropdown] = useState(false);
  const [updateSupport] = useUpdateSupportMutation();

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
                src={message.user?.photo || "/no_photo.jpg"}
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
              type="button"
              onClick={() => setOpenStatusDropdown(!openStatusDropdown)}
              className="flex w-full items-center justify-center gap-2 rounded-[6.25rem] bg-primary-95 px-3 py-1 capitalize text-primary-40 md:w-auto md:justify-start"
            >
              {ticket.status === "in_progress" ? "In-Progress" : ticket.status}
              <ChevronDown className="h-4 w-4" />
            </button>
            {openStatusDropdown && (
              <ul className="absolute right-0 z-20 mt-2 min-w-[10rem] rounded border border-neutral-90 bg-white shadow-lg">
                {SUPPORT_STATUS_OPTIONS.map((option) => (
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
              type="button"
              onClick={() => setOpenPriorityDropdown(!openPriorityDropdown)}
              className="flex w-full items-center justify-center gap-2 rounded-[6.25rem] bg-primary-95 px-3 py-1 text-center text-primary-40 md:w-auto md:justify-start"
            >
              {ticket.priority}
              <ChevronDown className="h-4 w-4" />
            </button>
            {openPriorityDropdown && (
              <ul className="absolute right-0 z-20 mt-2 min-w-[10rem] rounded border border-neutral-90 bg-white shadow-lg">
                {SUPPORT_PRIORITY_OPTIONS.map((option) => (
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

        {!adminResponseExists ? (
          <button
            type="button"
            onClick={() => setOpenTicketDetails(true)}
            className="flex w-full items-center justify-center gap-[0.62rem] rounded-[6.25rem] bg-primary-40 px-[1.5rem] py-[0.38rem] text-center text-white md:w-auto md:justify-start"
          >
            Add Response
          </button>
        ) : (
          <div
            role="button"
            tabIndex={0}
            onClick={() => setOpenTicketDetails(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setOpenTicketDetails(true);
            }}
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

export default SupportCard;
