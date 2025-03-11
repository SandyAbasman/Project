export default function Search() {
  return (
    <div className="relative w-full">
      <input
        type="text"
        placeholder="Search"
        className="flex w-full items-center self-stretch rounded-[0.25rem] border border-neutral-90 bg-white px-[1rem] py-[0.9125rem]"
      />
      <img
        src="/images/search.svg"
        className="absolute right-4 top-4 cursor-pointer"
      />
    </div>
  );
}
