import Layout from "./Layout";
import Logo from "../../assets/UwaLogo.png";
import Button from "../../components/Button";
import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { getToken, removeToken } from "../../utils/token";

export default function Header() {
  const [activeSection, setActiveSection] = useState("home");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setIsAuthenticated(!!getToken());
  }, []);

  const handleClick = (section, event) => {
    event.preventDefault();
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLogout = () => {
    removeToken(); 
    window.location.reload()
  };

  return (
    <Layout className="fixed top-0 z-10 hidden bg-white/20 px-[1rem] py-[0.5rem] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.2)] backdrop-blur-lg md:hidden lg:block lg:px-[4rem]">
      <header className="flex h-auto w-full flex-row items-center justify-between py-[1rem]">
        <div className="h-auto w-1/3">
          <img src={Logo} alt="logo" />
        </div>

        <div className="h-auto w-1/3">
          <ul className="flex h-auto w-full flex-row items-center justify-between text-[1rem] font-medium text-primary-40">
            {["home", "about", "testimonial", "contact"].map((section) => (
              <li key={section}>
                <a
                  className={
                    activeSection === section
                      ? "active"
                      : "hover:text-primary-40/70"
                  }
                  onClick={(e) => handleClick(section, e)}
                  href={`#${section}`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex h-auto w-1/3 flex-row items-center justify-end">
          <div className="text-1rem items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-40 px-[0.094rem] py-[0.125rem] font-medium text-OnPrimaryColor">
            {!isAuthenticated ? (
              <>
                <NavLink to="/signup">
                  <Button className="hover:bg-opacity-0 hover:text-white/50">
                    Sign Up
                  </Button>
                </NavLink>
                <NavLink to="/login">
                  <Button className="bg-white text-primary-40">Log In</Button>
                </NavLink>
              </>
            ) : (
              <Button
                onClick={handleLogout}
                className="bg-white text-primary-40"
              >
                Logout
              </Button>
            )}
          </div>
        </div>
      </header>
    </Layout>
  );
}
