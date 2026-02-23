import DropDown from "./DropDown";

const Filter = ({
  searchQuery,
  setSearchQuery,
  selectedTag,
  setSelectedTag,
  tags,
}) => (
  <div className="flex h-auto w-full flex-col items-center justify-between gap-4 md:flex-row md:gap-[1rem]">
    <div className="relative w-full">
      <input
        type="text"
        placeholder="Search blog post..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="flex w-full items-center self-stretch rounded-[0.25rem] border border-neutral-90 bg-white px-[1rem] py-[0.9125rem]"
      />
      <img
        src="/images/search.svg"
        className="absolute right-4 top-4 h-5 w-5 cursor-pointer"
        alt="Search"
      />
    </div>
    <DropDown
      selectedTag={selectedTag}
      setSelectedTag={setSelectedTag}
      tags={tags}
    />
  </div>
);

export default Filter;
