/* eslint-disable react/prop-types */
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const DropDown = ({ selected, setSelected, options }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex h-12 w-full items-center justify-between rounded-lg border border-neutral-60 bg-white px-4 py-2.5 text-Regular-Body-Large text-neutral-60 md:h-[3.875rem]"
      >
        {selected}
        <ChevronDown className="h-[1.25rem] w-[1.25rem]" />
      </button>
      {open && (
        <ul className="absolute left-0 z-10 mt-1 max-h-60 w-full overflow-y-auto rounded-lg border border-neutral-90 bg-white text-Regular-Body-Medium shadow-lg">
          {options.map((option) => (
            <li
              key={option}
              className="cursor-pointer px-4 py-2 capitalize text-neutral-40 hover:bg-primary-40 hover:text-white"
              onClick={() => {
                setSelected(option);
                setOpen(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  setSelected(option);
                  setOpen(false);
                }
              }}
              role="option"
              tabIndex={0}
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
