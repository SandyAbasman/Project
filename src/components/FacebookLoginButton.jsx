import { LoginSocialFacebook } from "reactjs-social-login";
import Button from "./Button";
import facebook from "../assets/facebookIcon.svg";

function FacebookLogin() {
  return (
    <div className="h-auto w-full">
      <LoginSocialFacebook
        appId="1438966300409721"
        onResolve={(response) => {
          console.log(response);
        }}
        onReject={(error) => {
          console.log(error);
        }}
      >
        <Button
          type="button"
          className="flex w-full items-center justify-center gap-2 !border !border-solid !border-[#21222D] !bg-white !px-[1.5rem] !py-[0.81rem] text-Medium-Title-Medium !text-primary-10"
        >
          <>
            <img src={facebook} alt="google" /> Facebook
          </>
        </Button>
      </LoginSocialFacebook>
    </div>
  );
}

export default FacebookLogin;
