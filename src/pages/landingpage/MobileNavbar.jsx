import { useEffect, useState } from "react";
import Button from "../../components/Button";
import { NavLink } from "react-router";
import { Menu, X } from "lucide-react";
import Logo from "../../assets/UwaLogo.png";
import { getToken, removeToken } from "../../utils/token";

const navbarData = [
  { title: "Home", href: "#home", cname: "" },
  { title: "About", href: "#about", cname: "" },
  { title: "Testimonials", href: "#testimonials", cname: "" },
  { title: "Contact Us", href: "#contact", cname: "" },
  { title: "FAQ", href: "#faq", cname: "" },
];

export default function MobileNavbar() {
  const [toggle, setToggle] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const showNav = () => {
    setToggle(!toggle);
  };

  useEffect(() => {
    setIsAuthenticated(!!getToken());
  }, []);

  const handleLogout = () => {
    removeToken();
    window.location.reload();
  };

  return (
    <nav className="fixed top-0 z-[100] w-full min-w-0 bg-white/20 px-4 py-3 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.2)] backdrop-blur-lg sm:py-4 md:hidden">
      <div className="flex items-center justify-between gap-2">
        <img
          src={Logo}
          className="h-8 w-auto max-w-[5.5rem] object-contain sm:h-[2.125rem] sm:max-w-[6rem]"
          alt="logo"
          loading="eager"
          decoding="async"
        />
        <button
          type="button"
          onClick={showNav}
          className="min-h-[44px] min-w-[44px] shrink-0 text-primary-40"
          aria-expanded={toggle}
          aria-label={toggle ? "Close menu" : "Open menu"}
        >
          {toggle ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Collapsible Menu */}
      <div className={`${toggle ? "block" : "hidden"} mt-4`}>
        <ul className="flex flex-col items-center gap-6">
          {navbarData.map((link, index) => (
            <li key={index}>
              <a
                href={link.href}
                className="cursor-pointer rounded-[6.25rem] px-4 py-2 text-lg text-primary-40 transition-colors duration-150 hover:bg-primary-40 hover:text-white"
                onClick={showNav}
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-center gap-4">
          {!isAuthenticated ? (
            <>
              <NavLink to="signup" onClick={showNav}>
                <button
                  type="button"
                  className="rounded-[6.25rem] bg-primary-40 px-6 py-2 text-white transition-[filter,transform] duration-200 ease-out hover:brightness-110 active:scale-[0.98] active:brightness-[0.96]"
                >
                  Sign Up
                </button>
              </NavLink>
              <NavLink to="/login" onClick={showNav}>
                <button className="rounded-[6.25rem] bg-white px-6 py-2 font-bold text-[#0A2923]">
                  Login
                </button>
              </NavLink>
            </>
          ) : (
            <Button
              onClick={handleLogout}
              className="rounded-full bg-white px-6 py-2 font-bold text-[#0A2923]"
            >
              Logout
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
