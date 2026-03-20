import { useState, useRef, useEffect } from "react";
import { useField, useFormikContext } from "formik";

const MAX_SUGGESTIONS = 8;

export default function RoleTypeahead({ name, label, suggestions = [], placeholder }) {
  const [field, meta] = useField(name);
  const { submitCount } = useFormikContext();
  const [inputValue, setInputValue] = useState(field.value ?? "");
  const [isOpen, setIsOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const containerRef = useRef(null);

  const filtered = suggestions.filter((role) =>
    role.toLowerCase().includes((inputValue || "").trim().toLowerCase())
  );
  const showList = isOpen && inputValue.trim() && filtered.length > 0;
  const displayList = filtered.slice(0, MAX_SUGGESTIONS);

  useEffect(() => {
    setInputValue(field.value ?? "");
  }, [field.value]);

  useEffect(() => {
    if (!showList) setHighlightIndex(-1);
    else setHighlightIndex((i) => (i >= displayList.length ? displayList.length - 1 : i));
  }, [showList, displayList.length]);

  const handleChange = (e) => {
    const val = e.target.value;
    setInputValue(val);
    field.onChange(e);
    setIsOpen(true);
  };

  const handleSelect = (role) => {
    setInputValue(role);
    field.onChange({ target: { name: field.name, value: role } });
    setIsOpen(false);
    setHighlightIndex(-1);
  };

  const handleBlur = (e) => {
    field.onBlur(e);
    setTimeout(() => setIsOpen(false), 150);
  };

  const handleKeyDown = (e) => {
    if (!showList) {
      if (e.key === "ArrowDown" && filtered.length > 0) setIsOpen(true);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((i) => (i < displayList.length - 1 ? i + 1 : i));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((i) => (i > 0 ? i - 1 : -1));
    } else if (e.key === "Enter" && highlightIndex >= 0 && displayList[highlightIndex]) {
      e.preventDefault();
      handleSelect(displayList[highlightIndex]);
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setHighlightIndex(-1);
    }
  };

  const hasError = Boolean(meta.error && (meta.touched || submitCount > 0));

  return (
    <div className="flex w-full flex-col gap-[0.4rem]" ref={containerRef}>
      <label
        className="font-inter text-[14px] font-normal leading-[150%] text-neutral-60"
        htmlFor={name}
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={name}
          type="text"
          value={inputValue}
          onChange={handleChange}
          onBlur={handleBlur}
          onFocus={() => inputValue.trim() && filtered.length > 0 && setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={showList}
          aria-controls={showList ? `${name}-listbox` : undefined}
          aria-activedescendant={
            showList && highlightIndex >= 0 ? `${name}-opt-${highlightIndex}` : undefined
          }
          className={`w-full rounded-[0.25rem] border-[1.5px] border-b bg-primary-100 px-[1rem] py-[0.7rem] font-inter text-neutral-60 placeholder:text-[0.87rem] placeholder:text-sm placeholder:font-normal placeholder:leading-normal placeholder:text-neutral-80 focus-visible:border-primary-10/70 focus-visible:outline-none ${
            hasError ? "border-accent-80" : "border-neutral-80"
          }`}
        />
        {showList && (
          <ul
            id={`${name}-listbox`}
            role="listbox"
            className="absolute z-10 mt-1 max-h-[240px] w-full overflow-auto rounded-lg border border-neutral-80 bg-white py-1 shadow-lg"
          >
            {displayList.map((role, index) => (
              <li
                key={role}
                id={`${name}-opt-${index}`}
                role="option"
                aria-selected={index === highlightIndex}
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleSelect(role);
                }}
                onMouseEnter={() => setHighlightIndex(index)}
                className={`cursor-pointer px-3 py-2 font-inter text-Regular-Body-Medium text-neutral-20 ${
                  index === highlightIndex ? "bg-primary-98 text-primary-10" : "hover:bg-neutral-95"
                }`}
              >
                {role}
              </li>
            ))}
          </ul>
        )}
      </div>
      {hasError && (
        <div className="font-inter text-xs font-normal leading-[20px] tracking-[0.25px] text-accent-60">
          {meta.error}
        </div>
      )}
    </div>
  );
}
