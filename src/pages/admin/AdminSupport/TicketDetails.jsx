/* eslint-disable react/prop-types */
import { useState } from "react";
import { X } from "lucide-react";
import Button from "../../../components/Button";
import { useCreateSupportMessageMutation } from "../../../redux/profileSlice";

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
            type="button"
            onClick={() => setOpenTicketDetails(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="cursor-pointer text-white" />
          </button>
        </div>
        <div className="overflow-y-auto border border-primary-30" />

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
            {ticket.messages?.map((msg) => (
              <div
                key={msg.id}
                className="flex flex-col rounded bg-white p-3 text-neutral-40"
              >
                <div className="flex items-center gap-2">
                  <img
                    src={msg.user?.photo || "/no_photo.jpg"}
                    alt={msg.user?.name}
                    className="h-6 w-6 rounded-full"
                  />
                  <div>
                    <p className="text-Medium-Body-Small">
                      {msg.user?.name}
                    </p>
                    <p className="text-Regular-Body-Small text-neutral-40">
                      {new Date(msg.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-Regular-Body-Medium text-neutral-20">
                  {msg.message}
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
                rows={3}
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

export default TicketDetails;
