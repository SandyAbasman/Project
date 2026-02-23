/* eslint-disable react/prop-types */
import { useState } from "react";
import { X } from "lucide-react";
import Button from "../../../components/Button";

const InterviewInviteModal = ({
  candidate,
  setSheduleInterview,
  onScheduleInterview,
}) => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [interviewType, setInterviewType] = useState("virtual");
  const [interviewLink, setInterviewLink] = useState("");
  const [message, setMessage] = useState(
    `Hello!\n\nI'd like to invite you for an interview for the position of ${candidate?.job?.title ?? "the role"}.`,
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onScheduleInterview({
      date,
      time,
      interviewType,
      interviewLink,
      message,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="scrollbar-hide h-auto max-h-[95vh] w-[98%] overflow-y-scroll rounded-[1rem] border border-[#757575] bg-primary-20 p-[1rem] md:ml-[10rem] md:w-[46.625rem] md:p-[2rem]">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-Semi-bold-Headline-Small text-white">
            Invite to interview
          </h2>
          <button
            type="button"
            onClick={() => setSheduleInterview(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="cursor-pointer text-white" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <img
            src={candidate?.user?.photo || "/no_photo.jpg"}
            className="h-11 w-11 rounded-[6.25rem] sm:block"
            alt="Candidate"
          />
          <div className="flex flex-col gap-[0.25rem]">
            <h3 className="text-Medium-Title-Large text-primary-100">
              {candidate?.user?.name}
            </h3>
            <p className="flex flex-row text-Regular-Body-Medium text-neutral-80">
              {candidate?.user?.email}
            </p>
          </div>
        </div>

        <div className="my-2 border-b-[0.1px] border-primary-50 md:my-4" />

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col md:mb-2">
            <div>
              <label className="block text-Medium-Body-Large text-white md:mb-2">
                Message
              </label>
              <textarea
                className="calendar-white h-20 w-full rounded-[0.5rem] border border-primary-50 bg-inherit bg-white p-[1rem] text-neutral-40 md:h-32"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="flex flex-col md:mb-2">
              <div className="flex w-full flex-col items-center justify-between gap-[0.5rem] md:flex-row">
                <div className="flex w-full flex-col md:w-1/3 md:gap-[0.5rem] md:py-[2rem]">
                  <label className="text-Medium-Body-Large text-white">
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="calendar-white w-full rounded-[0.5rem] border border-primary-50 bg-inherit bg-white p-[0.5rem] text-neutral-40 md:p-[1rem]"
                  />
                </div>
                <div className="flex w-full flex-col md:w-1/3 md:gap-[0.5rem] md:py-[2rem]">
                  <label className="text-Medium-Body-Large text-white">
                    Time
                  </label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="calendar-white w-full rounded-[0.5rem] border border-primary-50 bg-inherit bg-white p-[0.5rem] text-neutral-40 md:p-[1rem]"
                  />
                </div>
                <div className="flex w-full flex-col md:w-1/3 md:gap-[0.5rem] md:py-[2rem]">
                  <label className="text-Medium-Body-Large text-white">
                    Interview Type
                  </label>
                  <select
                    value={interviewType}
                    onChange={(e) => setInterviewType(e.target.value)}
                    className="select-arrow calendar-white w-full rounded-[0.5rem] border border-primary-50 bg-inherit bg-white p-[0.5rem] text-neutral-40 md:p-[1rem]"
                  >
                    <option value="virtual">Virtual</option>
                    <option value="onsite">Onsite</option>
                  </select>
                </div>
              </div>
              {interviewType === "virtual" && (
                <div className="my-1 flex flex-col gap-[0.5rem]">
                  <label className="text-Medium-Body-Large text-white">
                    Interview Link
                  </label>
                  <input
                    type="text"
                    value={interviewLink}
                    onChange={(e) => setInterviewLink(e.target.value)}
                    placeholder="Interview Link"
                    className="calendar-white w-full rounded-[0.5rem] border border-primary-50 bg-inherit bg-white p-[0.5rem] text-neutral-40 md:p-[1rem]"
                  />
                </div>
              )}
            </div>
          </div>
          <div className="my-4 flex justify-end">
            <Button type="submit">Schedule Interview</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InterviewInviteModal;
