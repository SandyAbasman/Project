import Accordion from "./Accordion";
import PageTitle from "../../../components/PageTitle";
import {
  SETTINGS_FAQ_ITEMS_STACK,
  SETTINGS_FAQ_PAGE_TITLE_CLASS,
} from "./constants";

const Faq = () => {
  return (
    <div className="flex w-full flex-col gap-[1.5rem] bg-transparent">
      <PageTitle
        className="md:!px-0"
        titleBlockClassName="md:!w-full md:!max-w-full"
        titleClassName={SETTINGS_FAQ_PAGE_TITLE_CLASS}
        tittle="Frequently Asked Questions"
      />
      <div className={SETTINGS_FAQ_ITEMS_STACK}>
        <Accordion
          embedInPanel
          title="How can I find jobs?"
          answer={`Open "Find Jobs" in the sidebar to browse roles and apply.`}
        />
        <Accordion
          embedInPanel
          title="How do I track my applications?"
          answer={`Use "Manage Your Applications" in the sidebar to see statuses and updates on jobs you've applied for.`}
        />
        <Accordion
          embedInPanel
          title="What if I forget my password?"
          answer={`On the login page, choose "Forgot Password", enter your email, and use the link we send to reset it.`}
        />
      </div>
    </div>
  );
};

export default Faq;
