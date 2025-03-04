import AuthTitle from "./authTitle";
import completed from "../../assets/completed.svg";
import Button from "../../components/Button";
// import background from "../../assets/authBackground.svg";

const Completed = () => {
  const Center = () => (
    <div className="flex h-auto w-full flex-col justify-start rounded-[2rem] bg-white py-[1.5rem] lg:w-[50%] lg:px-[4rem] lg:py-[1rem]">
      <div className="flex h-auto w-full shrink-0 flex-col items-center gap-[0.5rem] rounded-[1.5rem] bg-white lg:px-[3rem] lg:py-[2rem]">
        <AuthTitle title="Account Setup Completed" />

        <div className="flex h-auto w-full flex-col items-center gap-[0.4rem]">
          <img src={completed} className="h-[7.875rem] w-[6rem]" alt="email" />

          <div className="flex flex-col items-center gap-[0.5rem]"></div>

          <form className="flex w-full flex-col items-center gap-[1rem]">
            <p className="text-Regular-Body-Large text-neutral-50">
              Account verified successfully
            </p>

            <div className="flex w-full flex-row items-center justify-center pt-[1rem]">
              <Button>Continue to Dashboard</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  //   const RightVerify = () => (
  //     <div className="h-full w-1/2">
  //       <img className="h-auto w-full" src={background} alt="background" />
  //     </div>
  //   );

  return (
    <div className="flex h-screen w-full flex-row items-center justify-center bg-[#F3F3F3] px-[1rem] lg:px-0">
      <Center />
    </div>
  );
};

export default Completed;
