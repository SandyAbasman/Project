/* eslint-disable react/prop-types */
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  SETTINGS_FAQ_CHEVRON_CLASS,
  SETTINGS_FAQ_QUESTION,
} from "../../employee/EmployeeSettings/constants";

const Accordion = ({ title, answer }) => {
  const [accordionOpen, setAccordionOpen] = useState(false);

  return (
    <div className="flex w-full flex-col gap-[0.5rem] rounded-lg bg-white p-[1rem] md:p-[1.5rem]">
      <button
        type="button"
        aria-expanded={accordionOpen}
        onClick={() => setAccordionOpen(!accordionOpen)}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <span className={SETTINGS_FAQ_QUESTION}>{title}</span>
        {accordionOpen ? (
          <ChevronUp className={SETTINGS_FAQ_CHEVRON_CLASS} aria-hidden />
        ) : (
          <ChevronDown className={SETTINGS_FAQ_CHEVRON_CLASS} aria-hidden />
        )}
      </button>
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
          accordionOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <p className="overflow-hidden text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
          {answer}
        </p>
      </div>
    </div>
  );
};

export default Accordion;
