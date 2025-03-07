/* eslint-disable react/prop-types */
const Divider = ({ label }) => {
  return (
    <div className="h-auto w-full">
      <div className="flex h-auto w-full flex-row items-center justify-between">
        <hr className="h-[0.0625rem] w-full border border-[#DCDDDE]" />
        <p className="text-nowrap px-[1rem] text-[1rem] font-normal leading-[1.5rem] text-black">
          {label}
        </p>
        <hr className="h-[0.0625rem] w-full border border-[#DCDDDE]" />
      </div>
    </div>
  );
};

export default Divider;
