import { useNavigate } from "react-router";
import { removeToken } from "../utils/token";

export default function Logout() {
  const navigate = useNavigate();

  const logouthandler = () => {
    removeToken();
    navigate("login");
  };
  return (
    <div
      onClick={logouthandler}
      className="flex cursor-pointer gap-[0.625rem] self-stretch rounded-[0.5rem] px-[1.5rem] py-[0.75rem] text-white hover:bg-primary-40/50"
    >
      <img src="/images/logout.svg" />
      <p className="text-Medium-Body-Large text-white">Log Out</p>
    </div>
  );
}
