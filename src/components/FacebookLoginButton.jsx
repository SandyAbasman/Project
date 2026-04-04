import { LoginSocialFacebook } from "reactjs-social-login";
import Button from "./Button";
import facebook from "../assets/facebookIcon.svg";
import { useFacebookLoginMutation } from "../redux/authSlice";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { getApiErrorToastMessage } from "../utils/authApiToast";

const appId = import.meta.env.VITE_FACEBOOK_APP_ID;

/** `data` is spread from FB `authResponse` when `isOnlyGetToken` is set (see reactjs-social-login). */
function getFacebookAccessToken(data) {
  if (!data || typeof data !== "object") return null;
  return (
    data.accessToken ??
    data.access_token ??
    (data.authResponse && data.authResponse.accessToken) ??
    null
  );
}

/**
 * @param {"login" | "signup"} [variant] - `signup` defers the API call to the parent (e.g. completion modal).
 * @param {(accessToken: string) => void} [onSignupFacebookSuccess] - Called with Facebook user access token when `variant` is `signup`.
 */
export default function FacebookLogin({
  variant = "login",
  onSignupFacebookSuccess,
}) {
  const [facebookLogin, { isLoading }] = useFacebookLoginMutation();
  const navigate = useNavigate();

  const handleResolve = async ({ data }) => {
    const accessToken = getFacebookAccessToken(data);
    if (!accessToken) {
      toast.error("Could not read Facebook access token. Please try again.");
      return;
    }
    if (
      variant === "signup" &&
      typeof onSignupFacebookSuccess === "function"
    ) {
      onSignupFacebookSuccess(accessToken);
      return;
    }
    try {
      const response = await facebookLogin({ token: accessToken }).unwrap();

      const { user_class, id } = response.user;
      const { access_token } = response;

      localStorage.setItem(
        "userData",
        JSON.stringify({ user_class, userId: id, access_token }),
      );

      if (response.user.user_class === "employer") {
        navigate("/employer/dashboard");
      } else if (response.user.user_class === "employee") {
        navigate("/employee/dashboard");
      } else {
        navigate("/admin/dashboard");
      }
    } catch (error) {
      toast.error(getApiErrorToastMessage(error));
    }
  };

  return (
    <div className="h-auto w-full">
      <LoginSocialFacebook
        appId={appId ?? ""}
        isOnlyGetToken
        onResolve={handleResolve}
        onReject={(error) => {
          if (import.meta.env.DEV) {
            console.log(error);
          }
          const msg =
            typeof error === "string"
              ? error
              : "Facebook login was cancelled or failed.";
          toast.error(msg);
        }}
      >
        <Button
          type="button"
          disabled={isLoading || !appId}
          className="flex w-full items-center justify-center gap-2 !border !border-solid !border-[#21222D] !bg-white !px-[1.5rem] !py-[0.81rem] text-Medium-Title-Medium !text-primary-10"
        >
          {isLoading ? (
            <div className="">Loading...</div>
          ) : (
            <>
              <img src={facebook} alt="facebook" /> Facebook
            </>
          )}
        </Button>
      </LoginSocialFacebook>
    </div>
  );
}
