import AuthTitle from "./authTitle";
import phoneImage from "../../assets/phoneImage.svg";
import { useState, useRef } from "react";
import { useVerifyEmailMutation } from "../../redux/authSlice";
import { useResendOtpMutation } from "../../redux/authSlice";
import Button from "../../components/Button";
import { useNavigate, useLocation } from "react-router";
// import background from "../../assets/authBackground.svg";

const VerifyPhone = () => {
  const [code, setCode] = useState(["", "", "", ""]);
  const [verifyCode, { isLoading, error: errorVerify }] =
    useVerifyEmailMutation();
  const [resendCode] = useResendOtpMutation();
  const inputsRef = useRef([]);

  const location = useLocation();
  const navigate = useNavigate();

  let { phone } = location.state;

  const handleChange = (index, value) => {
    if (/^\d*$/.test(value) && value.length <= 1) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);

      if (value && index < 3) {
        inputsRef.current[index + 1].focus();
      }
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 4);
    if (/^\d{4}$/.test(pastedData)) {
      const newCode = pastedData.split("");
      setCode(newCode);
      inputsRef.current[3].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullCode = code.join("");
    if (fullCode.length === 4) {
      try {
        const payload = {
          otp: String(fullCode),
        };
        const response = await verifyCode(payload).unwrap();
        console.log(response);
        // If verification is successful, navigate to the "/completed" page
        navigate("/completed");
      } catch (err) {
        console.log(err);
      }
    }
  };

  const resendSubmit = async (e) => {
    e.preventDefault();
    setCode(["", "", "", ""]);
    try {
      // Here, we assume the backend requires the email as the identifier for resending the OTP.
      const payload = {
        identifier: phone,
        // identifier: "00000000000",
      };
      await resendCode(payload).unwrap();
    } catch (err) {
      console.log(err);
    }
  };

  const LeftVerify = () => (
    <div className="flex h-screen w-full flex-col justify-center rounded-[2rem] bg-white lg:w-[45%] lg:justify-start">
      <div className="flex h-auto w-full shrink-0 flex-col items-start gap-[1.5rem] rounded-[1.5rem] bg-white px-[1rem] py-[1.5rem] lg:gap-[0.5rem] lg:px-[2rem] lg:py-[2rem]">
        <AuthTitle
          title="You're Almost There!"
          subTitle="For your security, we need to verify your contact information. Enter the code sent to your phone number to get started."
        />

        <div className="flex h-auto w-full flex-col items-center gap-[0.4rem]">
          <img src={phoneImage} className="h-[7.875rem] w-[6rem]" alt="phone" />

          <div className="flex flex-col items-center gap-[0.5rem]">
            <p className="text-Semi-bold-Title-Medium text-primary-10">
              Phone Number Verification
            </p>

            {isLoading && (
              <div className="rounded-[6.25rem] bg-accent-90 px-[0.625rem] py-[0.25rem]">
                <p className="text-accent-60">Pending</p>
              </div>
            )}

            {errorVerify && (
              <div className="rounded-[6.25rem] bg-accent-90 px-[0.625rem] py-[0.25rem]">
                <p className="text-accent-60">{errorVerify.detail}</p>
              </div>
            )}
          </div>

          <form
            className="flex w-full flex-col items-center gap-[1rem]"
            onSubmit={handleSubmit}
          >
            <p className="text-Regular-Body-Large text-neutral-50">
              Enter the code sent to <b>{phone}</b>
            </p>

            <div className="flex gap-[1rem]">
              {code.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onPaste={index === 0 ? handlePaste : undefined}
                  ref={(el) => (inputsRef.current[index] = el)}
                  disabled={isLoading}
                  className="h-[3.75rem] w-[3.75rem] rounded-[0.5rem] border border-neutral-50 text-center text-Regular-Headline-Small focus:border-primary-40 focus:outline-none"
                  autoFocus={index === 0}
                />
              ))}
            </div>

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

export default VerifyPhone;
