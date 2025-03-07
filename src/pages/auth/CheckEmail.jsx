// import Button from "../../components/Button";
// import background from "../../assets/authBackground.svg";
import { useLocation } from "react-router";
function CheckEmail() {
  const location = useLocation();
  let { email } = location.state;

  return (
    <div className="flex h-screen w-full flex-row items-center justify-center bg-[#f3f3f3]">
      <div className="flex h-auto w-full flex-col items-center justify-center lg:w-[60%]">
        <div className="h-auto w-full rounded-3xl bg-white px-[1rem] py-[1.5rem] lg:w-[29.5625rem] lg:p-[1.5rem]">
          <div className="flex flex-col justify-center gap-1 bg-white align-middle">
            <h2 className="bg-white pb-2 text-center text-Semi-bold-Title-Large font-semibold text-primary-10">
              Check your email
            </h2>
            <p className="bg-white pb-4 text-center text-Regular-Body-Large font-normal text-neutral-50">
              We have sent an email to
              <span className="font-bold"> {email}</span> with password reset
              instructions. Check your spam folder if you don’t see it in your
              inbox.
            </p>

            <div className="flex justify-center bg-white">
              {/* <Button
                // onClick={() => navigate("/changepassword")}
                className="w-full"
              >
                Back to Login
              </Button> */}
            </div>
          </div>
        </div>
      </div>

      {/* <div className="h-auto w-1/2">
        <img className="h-full w-full" src={background} alt="background" />
      </div> */}
    </div>
  );
}

export default CheckEmail;
