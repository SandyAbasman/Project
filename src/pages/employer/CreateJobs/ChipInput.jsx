/* eslint-disable react/prop-types */
import { useState } from "react";
import { X } from "lucide-react";

const ChipInput = ({ label, value = [], onChange, suggestions = [] }) => {
  const [inputValue, setInputValue] = useState("");
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInputValue(val);
    if (val) {
      const filtered = suggestions.filter((skill) =>
        skill.toLowerCase().includes(val.toLowerCase()),
      );
      setFilteredSuggestions(filtered);
    } else {
      setFilteredSuggestions([]);
    }
  };

  const handleAddSkill = (skill) => {
    const trimmedSkill = skill.trim();
    if (!trimmedSkill) return;
    const isDuplicate = value.some(
      (existingSkill) =>
        existingSkill.toLowerCase() === trimmedSkill.toLowerCase(),
    );
    if (!isDuplicate) {
      onChange([...value, trimmedSkill]);
    }
    setInputValue("");
    setFilteredSuggestions([]);
  };

  const handleRemoveSkill = (skillToRemove) => {
    onChange(value.filter((skill) => skill !== skillToRemove));
  };

  const handleKeyDown = (e) => {
    if (["Enter", ","].includes(e.key)) {
      e.preventDefault();
      handleAddSkill(inputValue);
    }
  };

  return (
    <div className="flex w-full flex-col gap-2">
      <label className="text-sm font-medium text-neutral-20">{label}</label>
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder="Type and press enter to add skills"
        className="flex w-full items-center gap-[1rem] self-stretch rounded-[0.25rem] border-[1.5px] border-b bg-primary-100 px-[1rem] py-[0.7rem] text-neutral-60 placeholder:text-[0.87rem] placeholder:text-sm placeholder:font-normal placeholder:leading-normal placeholder:text-neutral-80 focus-visible:border-primary-10/70 focus-visible:outline-none"
      />
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((skill) => (
            <div
              key={skill}
              className="flex items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-secondary-40 px-[1.5rem] py-[0.35rem] text-Medium-Body-Medium text-white"
            >
              {skill}
              <button
                type="button"
                onClick={() => handleRemoveSkill(skill)}
                className="hover:text-primary-40"
              >
                <X className="h-[1.25rem] w-[1.25rem]" />
              </button>
            </div>
          ))}
        </div>
      )}
      {filteredSuggestions.length > 0 && (
        <div className="rounded-lg border bg-white shadow-lg">
          {filteredSuggestions.map((skill) => (
            <button
              type="button"
              key={skill}
              onClick={() => handleAddSkill(skill)}
              className="w-full px-4 py-2 text-left hover:bg-neutral-95"
            >
              {skill}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ChipInput;
