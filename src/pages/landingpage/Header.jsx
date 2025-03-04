import Layout from "./Layout";
import Logo from "../../assets/UwaLogo.png";
import Button from "../../components/Button";
import { useState } from "react";
import { NavLink } from "react-router";

export default function Header() {
  const [activeSection, setActiveSection] = useState("home");

  const handleClick = (section, event) => {
    event.preventDefault();
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Layout className="fixed top-0 z-10 hidden bg-white/20 px-[1rem] py-[0.5rem] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.2)] backdrop-blur-lg md:hidden lg:block lg:px-[4rem]">
      <header className="flex h-auto w-full flex-row items-center justify-between py-[1rem]">
        <div className="h-auto w-1/3">
          <img src={Logo} alt="logo" />
        </div>

        <div className="h-auto w-1/3">
          <ul className="flex h-auto w-full flex-row items-center justify-between text-[1rem] font-medium text-primary-40">
            <li>
              <a
                className={
                  activeSection === "home"
                    ? "active"
                    : "hover:text-primary-40/70"
                }
                onClick={(e) => handleClick("home", e)}
                href="#home"
              >
                Home
              </a>
            </li>
            <li>
              <a
                className={
                  activeSection === "about"
                    ? "active"
                    : "hover:text-primary-40/70"
                }
                onClick={(e) => handleClick("about", e)}
                href="#about"
              >
                About
              </a>
            </li>
            <li>
              <a
                className={
                  activeSection === "testimonial"
                    ? "active"
                    : "hover:text-primary-40/70"
                }
                onClick={(e) => handleClick("testimonial", e)}
                href="#testimonial"
              >
                Testimonials
              </a>
            </li>
            <li>
              <a
                className={
                  activeSection === "contact"
                    ? "active"
                    : "hover:text-primary-40/70"
                }
                onClick={(e) => handleClick("contact", e)}
                href="#contact"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        <div className="flex h-auto w-1/3 flex-row items-center justify-end">
          <div className="text-1rem items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-40 px-[0.094rem] py-[0.125rem] font-medium text-OnPrimaryColor">
            <NavLink to={"/signup"}>
              {/*  */}
              <Button className="hover:bg-opacity-0 hover:text-white/50">
                {" "}
                Sign Up
              </Button>
            </NavLink>
            <NavLink to={"/login"}>
              <Button className="bg-white text-primary-40">
                {/* " */}
                Log In
              </Button>
            </NavLink>
          </div>
        </div>
      </header>
    </Layout>
  );
}

// // export default Header;
// import { Menu } from "lucide-react";
// import { useState } from "react";
// // import { navbarData } from "./navbarData";
// import { X } from "lucide-react";
// // import { Link as ScrollLink } from "react-scroll";
// import Logo from "../../assets/UwaLogo.png";
// import Button from "../../components/Button";
// import { NavLink } from "react-router";

// const navbarData = [
//   {
//     title: "Home",
//     href: "#home",
//     cname: "",
//   },
//   {
//     title: "About",
//     href: "#about",
//     cname: "",
//   },
//   {
//     title: "Contact Us",
//     href: "#contact",
//     cname: "",
//   },
//   {
//     title: "Testimonials",
//     href: "#testimonial",
//     cname: "",
//   },
// ];

// export default function Header() {
//   const [toggle, setToggle] = useState(false);

//   const showNav = () => {
//     setToggle(!toggle);
//   };

//   // start mobile first plus facile
//   return (
//     <nav className="fixed top-0 z-20 flex w-full items-center rounded-lg bg-white/20 px-[1rem] py-[1.5rem] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.2)] backdrop-blur-lg lg:px-[4rem]">
//       <div className="flex w-full flex-wrap items-center justify-between md:flex-nowrap">
//         <img
//           src={Logo}
//           className="h-[2.125rem] w-[6rem] lg:h-[3.0625rem] lg:w-[7rem]"
//           alt="Logo"
//         />

//         {/* <h1 className="cursor-pointer text-xl font-bold text-primary-50">
//           Logo
//         </h1> */}

//         <button
//           className="flex justify-end rounded md:hidden"
//           onClick={showNav}
//         >
//           {toggle ? <X /> : <Menu />}
//         </button>

//         <ul
//           className={`${
//             toggle ? "flex" : "hidden"
//           } mb-6 w-full flex-col items-center justify-center gap-6 text-[1rem] font-medium text-primary-40 first:mt-2 md:flex md:w-1/3 md:flex-row md:justify-between md:space-x-10 lg:gap-0`}
//         >
//           {navbarData.map((link, index) => {
//             return (
//               <li key={index} className={link.cname}>
//                 {/* <Link
//                   className="hover:text-sky-500"
//                   to={link.href}
//                   onClick={showNav}
//                 >
//                   {link.title}
//                 </Link> */}
//                 <li key={index}>
//                   <NavLink
//                     to="#contact"
//                     // Adjust this based on your header height

//                     className="w-1/4 cursor-pointer text-nowrap hover:opacity-90"
//                     // activeClass="" // Add your active style here
//                     onClick={showNav}
//                   >
//                     {link.title}
//                   </NavLink>
//                 </li>
//               </li>
//             );
//           })}
//         </ul>

//         <div
//           className={`${toggle ? "flex" : "hidden"} w-full flex-row justify-center md:flex lg:w-auto lg:justify-end`}
//         >
//           <div
//             className={`flex-row rounded-[6.25rem] bg-primary-40 p-[0.1rem] md:flex lg:p-1`}
//           >
//             <NavLink to={"signup"}>
//               <Button
//                 className="px-[1.5rem] py-[0.25rem] hover:bg-primary-100/10 lg:py-[0.625rem]"
//                 // className={`${
//                 //   toggle ? "flex" : "hidden"
//                 // } mx-auto mt-4 w-24 items-center justify-center rounded-lg bg-gray-100 p-2 px-1 font-medium text-primary-40 hover:bg-gray-300 md:mx-0 md:mt-0 md:flex`}
//               >
//                 Sign Up
//               </Button>
//             </NavLink>

//             <NavLink to={"/login"}>
//               <Button
//                 // className={`${
//                 //   toggle ? "flex" : "hidden"
//                 // } mx-auto mt-4 w-24 items-center justify-center rounded-lg bg-gray-100 p-2 px-1 font-medium text-primary-40 hover:bg-gray-300 md:mx-0 md:mt-0 md:flex`}
//                 className="bg-white px-[1.5rem] py-[0.25rem] text-primary-40 lg:py-[0.625rem]"
//               >
//                 Login
//               </Button>
//             </NavLink>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }
