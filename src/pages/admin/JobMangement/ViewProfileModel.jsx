/* eslint-disable react/prop-types */
import { useState } from "react";
import { Mail, Phone, X } from "lucide-react";
import { toast } from "react-toastify";
import SuccessModal from "../../employer/SuccessModal";
import CandidateProfileModal from "../../../components/employer/CandidateProfileModal";
import { useUpdateApplicationMutation } from "../../../redux/adminSlice";
import InterviewInviteModal from "./InterviewInviteModal";

const ViewProfileModel = ({ candidate, setViewProfile }) => {
  const [sheduleInterview, setSheduleInterview] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showFullProfileModal, setShowFullProfileModal] = useState(false);
  const [updateApplication] = useUpdateApplicationMutation();

  const applicationStatus = String(candidate?.status ?? "").toLowerCase();
  const isHired = applicationStatus === "hired";
  const isShortlisted = applicationStatus === "shortlisted";
  const isTerminal =
    applicationStatus === "hired" || applicationStatus === "rejected";

  /** Shortlisted: interview already scheduled — only Schedule is inactive. */
  const scheduleInterviewDisabled = isShortlisted || isTerminal;
  /** Hired/rejected: no further actions. */
  const hireRejectDisabled = isTerminal;

  const scheduleInterviewButtonClass =
    scheduleInterviewDisabled
      ? "cursor-not-allowed bg-neutral-80 text-neutral-50"
      : "bg-white text-primary-40";

  const hireButtonClass = hireRejectDisabled
    ? "cursor-not-allowed bg-neutral-70 text-neutral-40"
    : "bg-primary-40 text-white";

  const rejectButtonClass = hireRejectDisabled
    ? "cursor-not-allowed bg-neutral-80 text-neutral-50"
    : "bg-white text-primary-40";

  const handleScheduleInterview = async (data) => {
    const { date, time, interviewType, interviewLink, message } = data;
    const interviewDate = new Date(`${date}T${time}:00`).toISOString();
    try {
      const res = await updateApplication({
        application_id: candidate.id,
        status: "shortlisted",
        interview_date: interviewDate,
        interview_link: interviewType === "virtual" ? interviewLink : "",
        message,
      }).unwrap();

      toast.success(`${res.status}`);

      setSheduleInterview(false);
      setSuccess(true);
    } catch (error) {
      toast.error(`${error.detail}`);
      console.log(error.message);
    }
  };

  const handleHire = async () => {
    try {
      const res = await updateApplication({
        application_id: candidate.id,
        status: "hired",
        message: "Candidate hired!",
      }).unwrap();
      window.location.reload();
      toast.success(`${res.message}`);
    } catch (error) {
      toast.error(`${error.detail}`);
      console.log();
    }
  };

  const handleReject = async () => {
    try {
      const res = await updateApplication({
        application_id: candidate.id,
        status: "rejected",
        message: "Candidate rejected .",
      }).unwrap();
      window.location.reload();
      toast.success(`${res.message}`);
    } catch (error) {
      toast.error(`${error.detail}`);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/50 md:hidden"
        onClick={() => setViewProfile(false)}
        role="presentation"
        aria-hidden
      />

      <div className="fixed left-1/2 top-1/2 z-50 w-[95%] -translate-x-1/2 -translate-y-1/2 transform gap-[1.5rem] rounded-[1rem] bg-primary-30 p-[1.5rem] md:absolute md:left-auto md:right-14 md:top-28 md:w-[27.625rem] md:transform-none md:gap-[0rem]">
        <div className="mb-[1.5rem] flex w-full items-center justify-between border-b border-b-primary-40 pb-[1.5rem] text-white md:mb-0">
          <h3 className="text-Semi-bold-Title-Medium text-white">
            Application Details
          </h3>
          <X className="cursor-pointer" onClick={() => setViewProfile(false)} />
        </div>
        <div className="mt-4 flex flex-col items-start gap-[1.5rem] self-stretch rounded-[0.5rem]">
          <div className="flex items-center gap-3">
            <img
              src={candidate.user?.photo || "/no_photo.jpg"}
              className="h-11 w-11 rounded-[6.25rem] sm:block"
              alt="Candidate"
            />

            <div className="flex flex-col gap-[0.5rem]">
              <h3 className="text-Medium-Title-Small text-primary-100">
                {candidate?.user?.name}
              </h3>
              <p className="flex flex-row text-Regular-Body-Small text-neutral-80">
                {candidate.user?.email}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-[1rem] self-stretch">
            <h3 className="text-Medium-Body-Large text-neutral-80">
              Contact Information
            </h3>
            <p className="flex gap-[0.5rem] text-Regular-Body-Large text-white">
              <Mail className="h-[1.25rem] w-[1.25rem]" />{" "}
              {candidate.user?.email || "N/A"}
            </p>
            <p className="flex gap-[0.5rem] text-Regular-Body-Large text-white">
              <Phone className="h-[1.25rem] w-[1.25rem]" />{" "}
              {candidate.user?.phone || "N/A"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowFullProfileModal(true)}
            className="w-full rounded-full border border-white/90 bg-white/10 px-3 py-1.5 text-center text-Medium-Body-Small font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-primary-40"
          >
            View Profile
          </button>

          {!isHired ? (
            <div className="flex h-auto w-full flex-row flex-wrap items-center justify-between gap-[1rem] md:flex-nowrap">
              <button
                type="button"
                disabled={scheduleInterviewDisabled}
                onClick={() => setSheduleInterview(true)}
                className={`w-[8.875rem] text-nowrap rounded-full px-[0.5rem] py-1.5 text-Medium-Body-Small sm:w-36 ${scheduleInterviewButtonClass}`}
              >
                Schedule Interview
              </button>
              <button
                type="button"
                disabled={hireRejectDisabled}
                onClick={handleHire}
                className={`w-[8.875rem] text-nowrap rounded-full px-[0.5rem] py-1.5 text-Medium-Body-Small sm:w-36 ${hireButtonClass}`}
              >
                Hire
              </button>
              <button
                type="button"
                disabled={hireRejectDisabled}
                onClick={handleReject}
                className={`w-[8.875rem] text-nowrap rounded-full px-[0.5rem] py-1.5 text-Medium-Body-Small sm:w-36 ${rejectButtonClass}`}
              >
                Reject
              </button>
            </div>
          ) : null}
        </div>
      </div>
      {sheduleInterview && (
        <InterviewInviteModal
          setSheduleInterview={setSheduleInterview}
          candidate={candidate}
          onScheduleInterview={handleScheduleInterview}
        />
      )}
      {success && (
        <SuccessModal
          setSuccess={setSuccess}
          onClose={() => {
            setSuccess(false);
            window.location.reload();
          }}
          description="Candidate has been invited to an interview successfully"
        />
      )}

      {showFullProfileModal ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#93939380]/90 p-2 md:p-4"
          onClick={() => setShowFullProfileModal(false)}
          role="presentation"
        >
          <div className="max-h-full w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <CandidateProfileModal
              application={candidate}
              onClose={() => setShowFullProfileModal(false)}
            />
          </div>
        </div>
      ) : null}
    </>
  );
};

export default ViewProfileModel;
