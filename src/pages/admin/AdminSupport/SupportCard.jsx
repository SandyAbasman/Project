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
import { getStatusBgColor, SUPPORT_STATUS_OPTIONS } from "./constants";
import TicketDetails from "./TicketDetails";

const SupportCard = ({ ticket, fetchTickets }) => {
  const [openTicketDetails, setOpenTicketDetails] = useState(false);
  const [openStatusDropdown, setOpenStatusDropdown] = useState(false);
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

  const createdAtLabel = (() => {
    if (!ticket.created_at) return "";
    const createdTs = new Date(ticket.created_at).getTime();
    if (Number.isNaN(createdTs)) return "";

    const diffMs = Date.now() - createdTs;
    const hourMs = 1000 * 60 * 60;
    const dayMs = hourMs * 24;
    const monthMs = dayMs * 30;

    if (diffMs < dayMs) {
      const hours = Math.max(1, Math.floor(diffMs / hourMs));
      return `About ${hours} hour${hours === 1 ? "" : "s"} ago`;
    }
    if (diffMs < monthMs) {
      const days = Math.max(1, Math.floor(diffMs / dayMs));
      return `About ${days} day${days === 1 ? "" : "s"} ago`;
    }
    const months = Math.max(1, Math.floor(diffMs / monthMs));
    return `About ${months} month${months === 1 ? "" : "s"} ago`;
  })();

  const titleCase = (value) =>
    String(value ?? "")
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <div className="flex h-auto w-full flex-col gap-4 rounded-[1rem] border border-neutral-90 bg-white p-4 md:gap-6 md:rounded-[1.5rem] md:p-6">
      <div className="flex flex-col gap-[0.75rem] border-b border-neutral-80 pb-[0.75rem] md:gap-[1rem] md:pb-[1rem] md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-[0.5rem]">
          <div className="flex flex-wrap items-center gap-[0.5rem]">
            <h2 className="text-Semi-bold-Title-Medium text-primary-10">
              {titleCase(ticket.subject)}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-[0.35rem] text-Regular-Body-Medium capitalize text-neutral-50 md:gap-[0.5rem]">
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
            <span>{createdAtLabel}</span>
          </div>
        </div>
        <div className="mt-[0.25rem] flex w-full justify-start md:mt-0 md:w-auto md:justify-end">
          <span
            className={`rounded-[6.25rem] px-4 py-1 text-Medium-Body-Small capitalize ${getStatusBgColor(
              ticket.status,
            )}`}
          >
            {ticket.status === "in_progress" ? "In-progress" : ticket.status}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-[0.5rem]">
        <p className="flex flex-wrap items-center gap-1 text-Regular-Body-Medium text-neutral-60 md:text-Regular-Body-Large md:text-neutral-50">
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
            className="mb-4 rounded-md bg-primary-95 p-4 text-primary-10"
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
                    <p className="text-Regular-Body-Large text-black/50">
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

      <div className="flex w-full items-center justify-between gap-2 md:flex-wrap md:justify-end md:gap-[1rem]">
        <div className="flex w-auto gap-2 md:w-auto md:gap-4">
          <div className="relative w-full md:w-auto">
            <button
              type="button"
              onClick={() => setOpenStatusDropdown(!openStatusDropdown)}
              className="flex w-auto items-center justify-center gap-1 rounded-[6.25rem] px-2 py-1 capitalize text-Medium-Body-Medium text-primary-40 md:w-auto md:justify-start md:gap-2 md:px-3"
            >
              {ticket.status === "in_progress" ? "In Progress" : ticket.status}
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
        </div>

        {!adminResponseExists ? (
          <button
            type="button"
            onClick={() => setOpenTicketDetails(true)}
            className="flex min-w-[8.125rem] items-center justify-center gap-[0.62rem] rounded-[6.25rem] bg-primary-40 px-[1rem] py-[0.38rem] text-center text-Medium-Body-Small text-white md:w-auto md:justify-start md:px-[1.5rem]"
          >
            View Details
            <ChevronDown className="h-4 w-4" />
          </button>
        ) : (
          <div
            role="button"
            tabIndex={0}
            onClick={() => setOpenTicketDetails(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setOpenTicketDetails(true);
            }}
            className="flex min-w-[8.125rem] cursor-pointer items-center justify-center gap-[0.62rem] rounded-[6.25rem] bg-primary-40 px-[1rem] py-[0.38rem] text-center text-Medium-Body-Small text-white md:w-auto md:justify-start md:px-[1.5rem]"
          >
            View Details
            <ChevronDown className="h-4 w-4" />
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
