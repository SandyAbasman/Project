import Button from "../../components/Button";
import background from "../../assets/authBackground.svg";
import roundedIcon from "../../assets/round-check-icon.svg";
function SentEmail() {
  return (
    <div className="flex h-screen w-full scroll-my-0 flex-row items-center justify-between bg-[#f3f3f3]">
      <div className="flex h-auto w-full flex-col items-center justify-center px-[1rem] py-[1.5rem] md:w-[58%] md:p-6">
        <div className="h-auto w-full rounded-3xl bg-white md:w-[34rem] md:p-[1.5rem]">
          <div className="flex flex-col items-center justify-center gap-1 bg-white">
            <img
              src={roundedIcon}
              className="h-[ 6rem] w-[6rem]"
              alt="rounded-icon"
            />
            <p className="p-[1rem] text-neutral-40">
              Password changed successfully
            </p>

            <div className="flex w-full justify-center bg-white">
              <Button className="w-full">Back to Login</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="h-full w-full border md:w-[42%]">
        <img className="h-full w-full" src={background} alt="background" />
      </div>
    </div>
  );
}

export default SentEmail;
