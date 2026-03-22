/* eslint-disable react/prop-types */
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  SETTINGS_FAQ_ANSWER,
  SETTINGS_FAQ_CHEVRON_CLASS,
  SETTINGS_FAQ_QUESTION,
  SETTINGS_TOGGLE_DESCRIPTION,
  SETTINGS_TOGGLE_TITLE,
} from "../../employee/EmployeeSettings/constants";

const Accordion = ({ title, answer, embedInPanel = false }) => {
  const [accordionOpen, setAccordionOpen] = useState(false);

  const rootClass = embedInPanel
    ? "flex w-full flex-col gap-2 rounded-lg bg-white p-[24px]"
    : "flex w-full flex-col gap-[0.5rem] rounded-lg bg-white p-[1rem] shadow-md md:p-[1.5rem]";

  const titleClass = embedInPanel ? SETTINGS_FAQ_QUESTION : SETTINGS_TOGGLE_TITLE;
  const answerClass = embedInPanel ? SETTINGS_FAQ_ANSWER : SETTINGS_TOGGLE_DESCRIPTION;

  return (
    <div className={rootClass}>
      <button
        type="button"
        aria-expanded={accordionOpen}
        onClick={() => setAccordionOpen(!accordionOpen)}
        className={`flex w-full justify-between gap-3 text-left ${embedInPanel ? "items-center" : "items-start"}`}
      >
        <span className={embedInPanel ? titleClass : `text-left ${titleClass}`}>
          {title}
        </span>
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
        <p className={`overflow-hidden ${answerClass}`}>{answer}</p>
      </div>
    </div>
  );
};

export default Accordion;
