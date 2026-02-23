/* eslint-disable react/prop-types */
import { Search } from "lucide-react";
import Button from "../../../components/Button";
import { typeMapping } from "./constants";
import { LOCATION_OPTIONS } from "./constants";
import DropDown from "./DropDown";

const FilterComponent = ({
  searchQuery,
  setSearchQuery,
  selectedLocation,
  setSelectedLocation,
  selectedType,
  setSelectedType,
  onSearch,
}) => (
  <div className="flex w-full flex-col items-stretch gap-4 md:gap-3">
    <div className="flex w-full flex-col gap-3 md:flex-row md:gap-4">
      <div className="relative flex-1">
        <input
          type="text"
          placeholder="Search Jobs or keyword..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded border border-neutral-300 p-2 pl-8 text-sm focus:border-primary-40 focus:outline-none focus:ring-1 focus:ring-primary-40 md:p-2.5 md:pl-9 md:text-base"
          onKeyDown={(e) => e.key === "Enter" && onSearch()}
        />
        <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400 md:left-3 md:h-5 md:w-5" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
        <DropDown
          selected={selectedLocation}
          setSelected={setSelectedLocation}
          options={LOCATION_OPTIONS}
        />
        <DropDown
          selected={selectedType}
          setSelected={setSelectedType}
          options={Object.keys(typeMapping)}
        />
      </div>
      <div className="flex">
        <Button
          onClick={onSearch}
          className="flex w-full items-center justify-center gap-2 px-4 py-2 text-sm md:w-auto md:px-5 md:py-2.5 md:text-base"
        >
          <Search className="h-4 w-4 md:h-5 md:w-5" />
          <span>Find Jobs</span>
        </Button>
      </div>
    </div>
  </div>
);

export default FilterComponent;
