import Accordion from "./Accordion";

const Faq = () => {
  return (
    <div className="flex w-full flex-col gap-[2rem] rounded-[1rem] bg-[#FAFAFA] md:p-[2rem]">
      <div className="flex flex-col gap-[0.5rem]">
        <h2 className="text-Medium-Title-Large text-primary-10 md:text-Semi-bold-Title-Large">
          Frequently Asked Questions
        </h2>
      </div>
      <div className="flex flex-col gap-[1rem]">
        <Accordion
          title="How do I post a new job? ?"
          answer={`Click the "Post a Job" button in the header to create a new job listing. Fill out the required information and submit the form.`}
        />
        <Accordion
          title="How can I manage applicants?"
          answer={`Navigate to the Candidates section in the sidebar to view and manage all applicants for your job postings.`}
        />
        <Accordion
          title="What happens if I forget my password?"
          answer={`If you forget your password, click "Forgot Password" on the login page. Enter your registered email address, and we'll send you a link to reset your password.`}
        />
      </div>
    </div>
  );
};

export default Faq;
