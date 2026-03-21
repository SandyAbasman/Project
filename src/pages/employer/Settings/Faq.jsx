import Accordion from "./Accordion";
import PageTitle from "../../../components/PageTitle";
import { SETTINGS_FAQ_PAGE_TITLE_CLASS } from "../../employee/EmployeeSettings/constants";

const Faq = () => {
  return (
    <div className="flex w-full flex-col gap-[2rem] bg-transparent">
      <PageTitle
        className="md:!px-0"
        titleBlockClassName="md:!w-full md:!max-w-full"
        titleClassName={SETTINGS_FAQ_PAGE_TITLE_CLASS}
        tittle="Frequently Asked Questions"
      />
      <div className="flex w-full flex-col gap-[1rem] md:gap-[1.25rem]">
        <Accordion
          title="How do I post a new job?"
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
