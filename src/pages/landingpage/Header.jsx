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
    <Layout
      shellClassName="fixed top-0 left-0 right-0 z-[100] hidden bg-white/20 py-[0.5rem] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.2)] backdrop-blur-lg md:block"
      constrainContent={false}
    >
      <header className="relative flex h-auto w-full flex-row items-center justify-between py-[1rem]">
        <div className="h-auto min-w-0 w-1/3 max-w-[10rem] sm:max-w-none">
          <img
            src={Logo}
            alt="logo"
            className="h-8 w-auto sm:h-9 md:h-10"
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="h-auto w-1/3 flex justify-center min-[2560px]:absolute min-[2560px]:inset-y-0 min-[2560px]:left-0 min-[2560px]:right-0 min-[2560px]:w-full min-[2560px]:items-center min-[2560px]:justify-center">
          <ul className="flex h-auto w-full flex-row items-center justify-between text-[1rem] font-medium text-primary-40 min-[2560px]:mx-auto min-[2560px]:w-full min-[2560px]:max-w-[1040px]">
            {["home", "about", "testimonial", "contact", "faq"].map((section) => (
              <li key={section}>
                <a
                  className={
                    activeSection === section
                      ? "active"
                      : "inline-flex items-center justify-center rounded-[6.25rem] px-4 py-[0.65rem] transition-colors duration-150 hover:bg-primary-40 hover:text-white"
                  }
                  onClick={(e) => handleClick(section, e)}
                  href={`#${section}`}
                >
                  {section === "faq"
                    ? "FAQ"
                    : section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex h-auto w-1/3 flex-row items-center justify-end">
          {!isAuthenticated ? (
            <div className="relative isolate inline-flex items-stretch rounded-[6.25rem] bg-primary-40 px-[0.094rem] py-[0.125rem] font-medium">
              <NavLink
                to="/signup"
                className="peer/signup relative z-10 inline-flex items-center justify-center rounded-[6.25rem] px-[1rem] py-[0.375rem] text-Medium-Body-Small font-medium text-white transition-colors duration-300 hover:text-primary-40 md:py-[0.75rem] md:text-Medium-Body-Large lg:py-[0.625rem]"
              >
                Sign Up
              </NavLink>
              <NavLink
                to="/login"
                className="peer/login relative z-10 inline-flex items-center justify-center rounded-[6.25rem] px-[1rem] py-[0.375rem] text-Medium-Body-Small font-medium text-primary-40 transition-colors duration-300 peer-hover/signup:text-white md:py-[0.75rem] md:text-Medium-Body-Large lg:py-[0.625rem]"
              >
                Log In
              </NavLink>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-[2px] right-[2px] z-[1] w-[calc(50%-2px)] rounded-[6.25rem] bg-white shadow-sm transition-transform duration-300 ease-out peer-hover/signup:-translate-x-full motion-reduce:transition-none"
              />
            </div>
          ) : (
            <div className="text-1rem items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-40 px-[0.094rem] py-[0.125rem] font-medium text-OnPrimaryColor">
              <Button
                onClick={handleLogout}
                className="bg-white text-primary-40"
              >
                Logout
              </Button>
            </div>
          )}
        </div>
      </header>
    </Layout>
  );
}
