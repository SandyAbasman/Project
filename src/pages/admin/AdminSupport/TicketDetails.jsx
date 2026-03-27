/* eslint-disable react/prop-types */
import { useState } from "react";
import { X } from "lucide-react";
import { useCreateSupportMessageMutation } from "../../../redux/profileSlice";

const TicketDetails = ({ ticket, setOpenTicketDetails, fetchTickets }) => {
  const [message, setMessage] = useState("");
  const [createSupportMessage] = useCreateSupportMessageMutation();

  const titleCase = (value) =>
    String(value ?? "")
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="my-2 w-full max-w-[46.625rem] overflow-y-auto rounded-[1rem] border border-[#757575] bg-primary-20 px-4 py-6 max-h-[calc(100dvh-2rem)] md:my-4 md:p-8">
        <div className="mb-6 flex items-center justify-between border-b border-[#B3B3B3] pb-6">
          <h2 className="text-Semi-bold-Title-Large text-white md:text-Semi-bold-Headline-Small">
            Ticket Details
          </h2>
          <button
            type="button"
            onClick={() => setOpenTicketDetails(false)}
            className="text-white/90 hover:text-white"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex flex-col gap-6 rounded-lg">
          <div className="flex flex-col gap-6">
            <p className="text-Semi-bold-Title-Medium text-primary-70">
              Subject: {titleCase(ticket.subject)}
            </p>
            <div className="space-y-2">
              <p className="text-Regular-Body-Large text-white">
                {ticket.description}
              </p>
              <div className="text-neutral-60">
                <p className="text-Medium-Body-Medium">From:</p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-Medium-Body-Medium">
                    {ticket.user?.name} ({ticket.user?.email})
                  </span>
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#B3B3B3]" />
                  <span className="text-Regular-Body-Medium">
                    {ticket.user?.user_class || ticket.user?.company_name || "employee"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {ticket.messages?.length > 0 && (
            <div className="max-h-44 space-y-2 overflow-y-auto pr-1">
              {ticket.messages.map((msg) => (
                <div
                  key={msg.id}
                  className="rounded-md border border-primary-80 bg-primary-95 p-3 text-primary-10"
                >
                  <p className="text-Medium-Body-Small">{msg.user?.name}</p>
                  <p className="text-Regular-Body-Small text-neutral-40">
                    {new Date(msg.created_at).toLocaleString()}
                  </p>
                  <p className="mt-1 text-Regular-Body-Medium text-primary-20">{msg.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-6">
          {!adminResponseExists && (
            <div className="mb-4 space-y-2">
              <label className="block text-Medium-Body-Large text-white">
                Type a Message
              </label>
              <textarea
                className="h-[5.875rem] w-full rounded-[0.5rem] border border-primary-70 bg-inherit p-4 text-white placeholder:text-neutral-70 focus:outline-none"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your response here..."
              />
            </div>
          )}

          <div className="flex justify-end">
            {!adminResponseExists ? (
              <button
                type="submit"
                className="min-w-[8.875rem] rounded-[6.25rem] bg-primary-40 px-6 py-1.5 text-Medium-Body-Small text-white"
              >
                Send Message
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setOpenTicketDetails(false)}
                className="rounded-[6.25rem] border border-primary-70 px-6 py-1.5 text-Medium-Body-Small text-white"
              >
                Close
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default TicketDetails;
