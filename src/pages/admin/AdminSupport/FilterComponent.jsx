/* eslint-disable react/prop-types */
import DropDown from "./DropDown";
import {
  CATEGORY_OPTIONS,
  STATUS_OPTIONS,
} from "./constants";

const FilterComponent = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedStatus,
  setSelectedStatus,
}) => {
  return (
    <section className="flex w-full flex-col bg-transparent p-0 md:rounded-lg md:bg-white md:p-4">
      <div className="flex w-full flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
        <div className="relative w-full md:w-[20rem]">
          <input
            type="text"
            placeholder="Search Tickets"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-12 w-full rounded-lg border border-neutral-60 bg-white px-[0.875rem] py-[0.625rem] text-Regular-Body-Large text-neutral-60 outline-none placeholder:text-neutral-60 md:h-[3.875rem]"
          />
          <img
            src="/images/search.svg"
            className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 cursor-pointer opacity-70"
            alt="Search"
          />
        </div>

        <div className="grid w-full grid-cols-1 gap-2 md:grid-cols-2 md:gap-4">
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
        </div>
      </div>
    </section>
  );
};

export default FilterComponent;
