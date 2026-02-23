/* eslint-disable react/prop-types */
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const Accordion = ({ title, answer }) => {
  const [accordionOpen, setAccordionOpen] = useState(false);

  return (
    <div className="flex w-full flex-col gap-[0.5rem] rounded-lg bg-white p-[1rem] shadow-md md:p-[1.5rem]">
      <button
        onClick={() => setAccordionOpen(!accordionOpen)}
        className="flex w-full items-center justify-between"
      >
        <span className="text-Medium-Title-Medium text-primary-10 md:text-Medium-Title-Large">
          {title}
        </span>
        {accordionOpen ? (
          <ChevronUp className="h-[1.25rem] w-[1.25rem]" />
        ) : (
          <ChevronDown className="h-[1.25rem] w-[1.25rem]" />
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
