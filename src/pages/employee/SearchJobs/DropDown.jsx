/* eslint-disable react/prop-types */
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const DropDown = ({ selected, setSelected, options }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative min-w-[10rem] sm:min-w-[12rem]">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded border border-neutral-300 bg-white px-3 py-2 text-left text-sm focus:border-primary-40 focus:outline-none focus:ring-1 focus:ring-primary-40 md:py-2.5 md:text-base"
      >
        <span className="truncate pr-1">{selected}</span>
        <ChevronDown
          className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 md:h-5 md:w-5 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <ul className="absolute z-20 mt-1 max-h-60 w-full overflow-y-auto rounded border border-neutral-300 bg-white shadow-lg">
          {options.map((option) => (
            <li
              key={option}
              className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100 md:text-base"
              onClick={() => {
                setSelected(option);
                setOpen(false);
              }}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DropDown;
