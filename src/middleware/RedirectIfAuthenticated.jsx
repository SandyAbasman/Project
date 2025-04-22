import { useEffect } from "react";
import { useNavigate } from "react-router";

const RedirectIfAuthenticated = ({ children }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("userData");

    if (storedUser) {
      const { user_class } = JSON.parse(storedUser);

      // Redirect based on role
      if (user_class === "employee") {
        navigate("/employee/dashboard", { replace: true });
      } else if (user_class === "employer") {
        navigate("/employer/dashboard", { replace: true });
      } else {
        navigate("/admin/dashboard", { replace: true });
      }
    }
  }, [navigate]);

  return children;
};

export default RedirectIfAuthenticated;
