export default function Profile() {
  return (
    <div className="flex w-full flex-row items-center justify-start gap-[0.75rem] self-start text-white">
      <div className="h-auto w-fit">
        <img
          src="/images/avatar.svg"
          className="h-[2.75rem] w-[2.75rem] rounded-[2.26381rem]"
        />
      </div>

      <div className="flex flex-1 flex-col items-start justify-start">
        <p className="text-Regular-Body-Medium text-[#B3B3B3]">Employer</p>
        <p className="text-Regular-Title-Medium text-white">BuildPro Ltd</p>
      </div>
    </div>
  );
}
