/* eslint-disable react/prop-types */
import DropDown from "./DropDown";
import {
  CATEGORY_OPTIONS,
  STATUS_OPTIONS,
  PRIORITY_OPTIONS,
} from "./constants";

const FilterComponent = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedStatus,
  setSelectedStatus,
  selectedPriority,
  setSelectedPriority,
}) => {
  return (
    <div className="flex w-full items-center justify-center p-[1rem]">
      <div className="flex w-full flex-col gap-[1rem] md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:w-[40%]">
          <input
            type="text"
            placeholder="Search Tickets"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex h-[3.875rem] w-full items-center self-stretch rounded-[0.25rem] border border-neutral-90 bg-white p-[0.525rem]"
          />
          <img
            src="/images/search.svg"
            className="absolute right-4 top-5 cursor-pointer"
            alt="Search"
          />
        </div>

        <div className="grid w-full grid-cols-1 gap-[1rem] md:grid-cols-3 lg:flex lg:gap-[1rem]">
          <DropDown
            selected={selectedCategory}
            setSelected={setSelectedCategory}
            options={CATEGORY_OPTIONS}
          />
          <DropDown
            selected={selectedStatus}
            setSelected={setSelectedStatus}
            options={STATUS_OPTIONS}
          />
          <DropDown
            selected={selectedPriority}
            setSelected={setSelectedPriority}
            options={PRIORITY_OPTIONS}
          />
        </div>
      </div>
    </div>
  );
};

export default FilterComponent;
