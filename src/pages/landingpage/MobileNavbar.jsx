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
    <nav className="fixed top-0 z-20 w-full bg-white/20 px-[1rem] py-4 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.2)] backdrop-blur-lg lg:hidden">
      <div className="flex items-center justify-between">
        <img src={Logo} className="h-[2.125rem] w-[6rem]" alt="logo" />
        <button onClick={showNav} className="text-primary-40">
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
                className="cursor-pointer text-lg text-primary-40 hover:opacity-90"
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
                <button className="rounded-[6.25rem] bg-primary-40 px-6 py-2 text-white">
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
