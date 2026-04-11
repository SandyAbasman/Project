import AuthTitle from "./AuthTitle";
import emailImage from "../../assets/emailImage.svg";
import { useState } from "react";
import OtpFourInputs from "./OtpFourInputs";
import { useVerifyEmailMutation } from "../../redux/authSlice";
import { useResendOtpMutation } from "../../redux/authSlice";
import Button from "../../components/Button";
import { useNavigate, useLocation } from "react-router";
import { toast } from "react-toastify";
import { getApiErrorToastMessage } from "../../utils/authApiToast";

const VerifyEmail = () => {
  const [code, setCode] = useState(["", "", "", ""]);
  const [verifyCode, { isLoading }] = useVerifyEmailMutation();
  const [resendCode] = useResendOtpMutation();

  const location = useLocation();
  const navigate = useNavigate();

  let { email } = location.state;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullCode = code.join("");
    if (fullCode.length === 4) {
      try {
        const payload = { otp: fullCode };
        await verifyCode(payload).unwrap();
        navigate("/completed");
      } catch (err) {
        console.log(err);
        toast.error(getApiErrorToastMessage(err));
      }
    }
  };

  const resendSubmit = async (e) => {
    e.preventDefault();
    setCode(["", "", "", ""]);
    try {
      // const payload = { identifier: "abasifrekesandy@gmail.com" };
      const payload = { identifier: email };

      await resendCode(payload).unwrap();
    } catch (err) {
      console.log(err);
      toast.error(getApiErrorToastMessage(err));
    }
  };

  const LeftVerify = () => (
    <div className="flex h-screen w-full flex-col justify-center rounded-[2rem] bg-white lg:w-[45%] lg:justify-start">
      <div className="flex h-auto w-full shrink-0 flex-col items-start gap-[1.5rem] rounded-[1.5rem] bg-white px-[1rem] py-[1.5rem] lg:gap-[0.5rem] lg:px-[2rem] lg:py-[2rem]">
        <AuthTitle
          title="You're Almost There!"
          subTitle="For your security, we need to verify your contact information. Enter the code sent to your email or phone number to get started."
        />

        <div className="flex h-auto w-full flex-col items-center gap-[0.4rem]">
          <img src={emailImage} className="h-[7.875rem] w-[6rem]" alt="email" />

          <p className="text-Semi-bold-Title-Medium text-primary-10">
            Email Verification
          </p>

          <form
            className="flex w-full flex-col items-center gap-[1rem]"
            onSubmit={handleSubmit}
          >
            <p className="text-Regular-Body-Large text-neutral-50">
              Enter the code sent to <b>{email}</b>
            </p>

            <OtpFourInputs
              value={code}
              onChange={setCode}
              disabled={isLoading}
              idPrefix="verify-email-otp"
            />

            <p className="text-center text-Regular-Body-Medium text-neutral-50">
              Messaging rates may apply. We use this for verification purposes
              only and not for marketing purposes.
            </p>

            <div className="flex w-full items-center justify-between pt-[1rem]">
              <p
                onClick={resendSubmit}
                className="cursor-pointer text-Semi-bold-Title-Small text-secondary-50"
              >
                Resend code
              </p>

              <Button
                type="submit"
                disabled={isLoading || code.some((digit) => digit === "")}
                className="cursor-pointer px-[1.5rem] py-[0.75rem]"
              >
                {isLoading ? "Verifying..." : "Complete Setup"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-full w-full flex-row items-center justify-center bg-[#F3F3F3] lg:px-0">
      <LeftVerify />
      {/* Uncomment and update this section if you want a right-side component */}
      {/* <RightVerify /> */}
    </div>
  );
};

export default VerifyEmail;
