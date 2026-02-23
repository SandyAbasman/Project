const ReviewSummaryCards = ({ totalWorkers, laborTypeCount }) => (
  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
    <div className="flex min-h-[176px] w-full max-w-[485px] flex-col items-center justify-center gap-2 rounded-lg bg-secondary-40 p-6">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary-60 sm:h-14 sm:w-14">
        <img src="/images/UsersThree.svg" alt="" className="h-6 w-6 text-white sm:h-7 sm:w-7" aria-hidden />
      </div>
      <span className="text-xl font-semibold leading-8 text-white sm:text-2xl md:text-[28px]">
        {totalWorkers ?? 0}
      </span>
      <span className="text-Regular-Body-Small text-white">Total Workers</span>
    </div>
    <div className="flex min-h-[176px] w-full max-w-[485px] flex-col items-center justify-center gap-2 rounded-lg bg-secondary-40 p-6">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary-60 sm:h-14 sm:w-14">
        <img src="/images/suitcase.svg" alt="" className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden />
      </div>
      <span className="text-xl font-semibold leading-8 text-white sm:text-2xl md:text-[28px]">
        {laborTypeCount ?? 0}
      </span>
      <span className="text-Regular-Body-Small text-white">Labor Type</span>
    </div>
  </div>
);

export default ReviewSummaryCards;
