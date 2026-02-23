import { useState } from "react";
import { ChevronDown } from "lucide-react";

const DropDown = ({ selectedTag, setSelectedTag, tags }) => {
  const [open, setOpen] = useState(false);
  const allTag = { id: "all", text: "All Categories" };
  const options = [allTag, ...tags];

  return (
    <div className="relative w-full md:w-[30%]">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded-[0.25rem] border border-neutral-90 bg-white px-[1rem] py-[0.9125rem] text-Medium-Body-Medium text-neutral-20"
      >
        {selectedTag?.text || "Select Category"}
        <ChevronDown
          className={`h-[1.25rem] w-[1.25rem] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <ul className="absolute left-0 z-10 mt-2 w-full border border-neutral-80 bg-white text-Regular-Body-Medium shadow-lg">
          {options.map((tag) => (
            <li
              key={tag.id}
              className="cursor-pointer px-4 py-2 hover:bg-neutral-40 hover:text-white"
              onClick={() => {
                setSelectedTag(tag);
                setOpen(false);
              }}
            >
              {tag.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DropDown;
