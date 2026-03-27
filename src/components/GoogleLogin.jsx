import { useGoogleLogin } from "@react-oauth/google";
import Button from "./Button";
import google from "../assets/googleIcon.svg";
import { useGoogleLoginMutation } from "../redux/authSlice";
// import { Navigate } from "react-router";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { getApiErrorToastMessage } from "../utils/authApiToast";

/**
 * @param {"login" | "signup"} [variant] - `signup` defers the API call to the parent (e.g. completion modal).
 * @param {(accessToken: string) => void} [onSignupGoogleSuccess] - Called with Google access token when `variant` is `signup`.
 */
export default function GoogleLogin({
  variant = "login",
  onSignupGoogleSuccess,
}) {
  const [googleLogin, { isLoading }] = useGoogleLoginMutation();

  const navigate = useNavigate();

  const loginWithGoggle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      console.log(tokenResponse);
      if (variant === "signup" && typeof onSignupGoogleSuccess === "function") {
        onSignupGoogleSuccess(tokenResponse.access_token);
        return;
      }
      try {
        const response = await googleLogin({
          token: tokenResponse.access_token,
        }).unwrap();
        console.log(response);

        const { user_class, id } = response.user;
        const { access_token } = response;

        const userData = { user_class, userId: id, access_token };

        //save to  local storage
        localStorage.setItem("userData", JSON.stringify(userData));

        // Retrieve the object from storage
        // var retrievedObject = localStorage.getItem('testObject');

        if (response.user.user_class === "employer") {
          navigate("/employer/dashboard");
        } else if (response.user.user_class === "employee") {
          navigate("/employee/dashboard");
        } else {
          navigate("/admin/dashboard");
        }
      } catch (error) {
        console.log(error);
        toast.error(getApiErrorToastMessage(error));
      }
    },
  });

  return (
    <>
      <Button
        type="button"
        onClick={() => loginWithGoggle()}
        className="flex w-full items-center justify-center gap-2 !border !border-solid !border-[#21222D] !bg-white !px-[1.5rem] !py-[0.81rem] text-Medium-Title-Medium !text-primary-10"
      >
        {isLoading ? (
          <div className="">Loading...</div>
        ) : (
          <>
            <img src={google} alt="google" /> Google
          </>
        )}
      </Button>
    </>
  );
}
