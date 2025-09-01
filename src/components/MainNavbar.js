// //inl
// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { Menu, X } from "lucide-react";
// import "./MainNavbar.css";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { TopNavbar } from "./Navbar";

// const MainNavbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null);

//   const toggleDropdown = (key) => {
//     setOpenDropdown(openDropdown === key ? null : key);
//   };

//   const menuItems = [
//     { title: "Home", path: "/" },
//     { title: "About", path: "/about" },
//     {
//       title: "Full Stack Courses",
//       key: "fullstack",
//       items: ["MERN Stack", "MEAN Stack", "Java Full Stack"],
//     },
//     {
//       title: "Software Courses",
//       key: "software",
//       items: ["Java", "Python", "DotNet"],
//     },
//     {
//       title: "AI Courses",
//       key: "ai",
//       items: ["AI with Python", "Machine Learning", "Data Science"],
//     },
//     {
//       title: "Desktop Courses",
//       key: "desktop",
//       items: ["C", "C++", "VB.Net"],
//     },
//     {
//       title: "Non-Coding Courses",
//       key: "noncoding",
//       items: ["UI/UX Design", "Project Management", "Digital Marketing"],
//     },
//   ];

//   return (
//     <>
//       <header className="bg-light border-bottom sticky-top">
//         <TopNavbar />
//         <div className="d-flex justify-content-between align-items-center px-4 py-3 d-lg-none">
// <Link
//   to="/"
//   className="text-3xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent transition-all duration-300 hover:drop-shadow-md hover:scale-105"
// >
//   Infronex
// </Link>
//           <div
//             onClick={() => setMenuOpen(!menuOpen)}
//             style={{ cursor: "pointer" }}
//           >
//             {menuOpen ? <X size={28} /> : <Menu size={28} />}
//           </div>
//         </div>

//         {/* Desktop layout */}
//         <div className="d-none d-lg-flex justify-content-between align-items-center px-5 py-3">
//           <Link
//             to="/"
//             className="text-3xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent transition-all duration-300 hover:drop-shadow-md hover:scale-105"
//           >
//             Infronex
//           </Link>
//           <nav className="d-flex align-items-center gap-4 fw-semibold poppins-font">
//             {menuItems.map((item, index) =>
//               item.path ? (
//                 <Link
//                   key={index}
//                   to={item.path}
//                   className="text-dark text-decoration-none hover-effect"
//                 >
//                   {item.title}
//                 </Link>
//               ) : (
//                 <div key={index} className="dropdown">
//                   <span
//                     className="dropdown-toggle text-dark text-decoration-none hover-effect"
//                     data-bs-toggle="dropdown"
//                     aria-expanded="false"
//                     style={{ cursor: "pointer" }}
//                   >
//                     {item.title}
//                   </span>
//                   <ul className="dropdown-menu">
//                     {item.items.map((subItem, i) => (
//                       <li key={i}>
//                         <span
//                           className="dropdown-item"
//                           style={{ cursor: "pointer" }}
//                         >
//                           {subItem}
//                         </span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )
//             )}
//             <Link to="/contact" className="btn btn-dark btn-sm px-3">
//               Contact Us
//             </Link>
//           </nav>
//         </div>

//         {/* Mobile Menu */}
//         {menuOpen && (
//           <div className="d-lg-none border-top px-3 poppins-font">
//             {menuItems.map((item, index) => (
//               <div key={index} className="border-bottom py-2">
//                 {item.path ? (
//                   <Link
//                     to={item.path}
//                     className="text-dark text-decoration-none d-block"
//                   >
//                     {item.title}
//                   </Link>
//                 ) : (
//                   <>
//                     <div
//                       onClick={() => toggleDropdown(item.key)}
//                       className="d-flex justify-content-between align-items-center fw-semibold"
//                       style={{ cursor: "pointer" }}
//                     >
//                       <span
//                         className={
//                           openDropdown === item.key ? "text-danger" : ""
//                         }
//                       >
//                         {item.title}
//                       </span>
//                       <span
//                         className={
//                           openDropdown === item.key ? "text-danger" : ""
//                         }
//                       >
//                         {openDropdown === item.key ? "−" : "+"}
//                       </span>
//                     </div>
//                     {openDropdown === item.key && (
//                       <div className="ps-3 pt-2">
//                         {item.items.map((sub, i) => (
//                           <div key={i} className="py-1">
//                             {sub}
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                   </>
//                 )}
//               </div>
//             ))}
//             <div className="py-3">
//               <Link to="/contact" className="btn btn-dark w-100">
//                 Contact Us
//               </Link>
//             </div>
//           </div>
//         )}
//       </header>
//     </>
//   );
// };

// export default MainNavbar;

//

import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Cpu,
  BrainCircuit,
  Bot,
  Image,
  Smartphone,
  MonitorSmartphone,
  BadgeCheck,
  Code2,
  Braces,
  Database,
  Server,
  GitBranch,
  Plug,
  Cloud,
  BookOpen,
  TerminalSquare,
  FileCode2,
  CircleDot,
  ShieldPlus,
  Users,
  Dessert,
  Lock,
  ChevronDown,
  X,
  Menu,
} from "lucide-react";
import "./MainNavbar.css";
import { TopNavbar } from "./Navbar";

const Menus = [
  { name: "Home", to: "/" },
  {
    name: "About",
    subMenu: [
      { name: "About us", icon: BadgeCheck, to: "/about/aboutus" },
      { name: "Our Vision", icon: BadgeCheck, to: "/about/vision" },
      { name: "Mission", icon: ShieldPlus, to: "/about/mission" },
    ],
    gridCols: 2,
  },
  {
    name: "Full stack courses",
    subMenu: [
      { name: "MERN Stack", icon: Braces, to: "/courses/mern-stack" },
      { name: "MEAN Stack", icon: Code2, to: "/courses/mean-stack" },
      {
        name: "Java Full Stack",
        icon: MonitorSmartphone,
        to: "/courses/java-full-stack",
      },
      {
        name: "Python Full Stack",
        icon: Cpu,
        to: "/courses/python-full-stack",
      },
      { name: "PHP Full Stack", icon: Server, to: "/courses/php-full-stack" },
      {
        name: "DotNet Full Stack",
        icon: Database,
        to: "/courses/dotnet-full-stack",
      },
    ],
    gridCols: 2,
  },
  {
    name: "Software Courses",
    subMenu: [
      { name: "C Programming", icon: Code2, to: "/courses/c programming" },
      { name: "C++ Programming", icon: Braces, to: "/courses/cpp" },
      { name: "Java", icon: MonitorSmartphone, to: "/courses/java" },
      { name: "ASP.NET", icon: Server, to: "/courses/asp-net" },
    ],
    gridCols: 1,
  },
  {
    name: "AI Courses",
    subMenu: [
      { name: "Data science", icon: BrainCircuit, to: "/courses/data-science" },
      { name: "Machine learning", icon: Bot, to: "/courses/machine-learning" },
      {
        name: "Data Analytics",
        icon: BookOpen,
        to: "/courses/data-analytics",
      },
      { name: "AI&ML", icon: Image, to: "/courses/ai-ml" },
    ],
    gridCols: 2,
  },
  {
    name: "Mobile App Courses",
    subMenu: [
      { name: "Flutter", icon: Smartphone, to: "/courses/flutter" },
      {
        name: "React Native",
        icon: MonitorSmartphone,
        to: "/courses/react-native",
      },
      {
        name: "Android (Java/Kotlin)",
        icon: TerminalSquare,
        to: "/courses/android-native",
      },
      { name: "iOS (Swift)", icon: CircleDot, to: "/courses/ios-swift" },
    ],
    gridCols: 2,
  },

  // { name: "Pricing", to: "/pricing" },
  { name: "Contact", to: "/contact" },
];

export default function MainNavbar() {
  const [isHover, setIsHover] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [clicked, setClicked] = useState(null);

  const toggleDrawer = () => {
    setIsOpen(!isOpen);
    setClicked(null);
  };

  const subMenuAnimate = {
    enter: {
      opacity: 1,
      rotateX: 0,
      transition: { duration: 0.5 },
      display: "block",
    },
    exit: {
      opacity: 0,
      rotateX: -15,
      transition: { duration: 0.5 },
      transitionEnd: { display: "none" },
    },
  };

  // const subMenuDrawer = {
  //   enter: { height: "auto", overflow: "hidden" },
  //   exit: { height: 0, overflow: "hidden" },
  // };

  const subMenuDrawer = {
    enter: {
      height: "auto",
      opacity: 1,
      transition: { duration: 0.3, ease: "easeInOut" },
    },
    exit: {
      height: 0,
      opacity: 0,
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  };

  return (
    <>
      {/* <TopNavbar /> */}

      <header className="h-16 text-[15px] fixed inset-0 flex-center bg-[#0A1D3A] z-50 ">
        <nav className="px-3.5 flex-center-between w-full max-w-7xl mx-auto">
          <div className="flex-center gap-x-3 z-[999] relative">
            <Link
              to="/"
              style={{
                animation: "zoomInOut 2.5s ease-in-out infinite",
              }}
              className="text-3xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent transition-all duration-300 hover:drop-shadow-md hover:scale-105"
            >
              INFRONEX
            </Link>
          </div>

          {/* Desktop */}
          <ul
            className="gap-x-1 lg:flex-center hidden  "
            style={{ color: "white" }}
          >
            {Menus.map((menu, index) => {
              const hasSubMenu = menu?.subMenu?.length;
              return (
                <motion.li
                  key={menu.name}
                  className="group/link desktop  "
                  // style={{ backgroundColor: "blue", borderRadius: "5px" }}
                  onHoverStart={() => setIsHover(index)}
                  onHoverEnd={() => setIsHover(null)}
                >
                  {hasSubMenu ? (
                    <span className="flex-center gap-1 hover:bg-white/5 cursor-pointer px-3 py-1 rounded-xl">
                      {menu.name}
                      <ChevronDown className="mt-[0.6px] group-hover/link:rotate-180 duration-200" />
                    </span>
                  ) : (
                    <Link
                      to={menu.to}
                      className="flex-center gap-1 hover:bg-white/5 px-3 py-1 rounded-xl"
                    >
                      {menu.name}
                    </Link>
                  )}

                  {hasSubMenu && (
                    <motion.div
                      className="sub-menu absolute mt-2 p-4 rounded-lg  bg-[#0A1D3A] text-white  shadow-lg"
                      initial="exit"
                      animate={isHover === index ? "enter" : "exit"}
                      variants={subMenuAnimate}
                    >
                      <div
                        className={`grid gap-7 ${
                          menu.gridCols === 2 ? "grid-cols-2" : "grid-cols-1"
                        }`}
                      >
                        {menu.subMenu.map((submenu, i) => (
                          <Link
                            to={submenu.to}
                            key={i}
                            className="relative cursor-pointer"
                          >
                            <div className="flex-center gap-x-4 group/menubox">
                              <div className="bg-white/5 w-fit p-2 rounded-md group-hover/menubox:bg-white group-hover/menubox:text-gray-900 duration-300">
                                <submenu.icon />
                              </div>
                              <div>
                                <h6 className="font-semibold bg-white/5 w-fit p-2 rounded-md group-hover/menubox:bg-white group-hover/menubox:text-gray-900 duration-300">
                                  {submenu.name}
                                </h6>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </motion.li>
              );
            })}
          </ul>

          {/* Right Side + Mobile */}
          <div className="flex-center gap-x-5">
            <div className="lg:hidden z-[999]">
              <button onClick={toggleDrawer}>
                {isOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {/* <motion.div
          className="fixed left-0 right-0 top-16 overflow-y-auto h-full  bg-[#0A1D3A] backdrop-blur text-white p-6 pb-20 z-40"
          initial={{ x: "-100%" }}
          animate={{ x: isOpen ? "0%" : "-100%" }}
        > */}
        <motion.div
          className="fixed left-0 right-0 top-16 overflow-y-auto h-full bg-[#0A1D3A] backdrop-blur text-white p-6 pb-20 z-40"
          initial={{ x: "-100%" }}
          animate={{ x: isOpen ? "0%" : "-100%" }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <ul>
            {Menus.map(({ name, to, subMenu }, i) => {
              const isClicked = clicked === i;
              const hasSubMenu = subMenu?.length;

              return (
                <li key={name}>
                  {/* <span
                    className="flex-center-between p-4 hover:bg-white/5 rounded-md cursor-pointer"
                    onClick={() => setClicked(isClicked ? null : i)}
                  >
                    {hasSubMenu ? (
                      name
                    ) : (
                      <Link to={to} onClick={() => setIsOpen(false)}>
                        {name}
                      </Link>
                    )}
                    {hasSubMenu && (
                      <ChevronDown
                        className={`ml-auto ${isClicked && "rotate-180"}`}
                      />
                    )}
                  </span> */}

                  {hasSubMenu ? (
                    <span
                      className="flex-center-between p-4 hover:bg-white/5 rounded-md cursor-pointer"
                      onClick={() => setClicked(isClicked ? null : i)}
                    >
                      {name}
                      <ChevronDown
                        className={`ml-auto ${isClicked && "rotate-180"}`}
                      />
                    </span>
                  ) : (
                    <Link
                      to={to}
                      onClick={() => setIsOpen(false)}
                      className="flex-center-between p-4 hover:bg-white/5 rounded-md cursor-pointer block"
                    >
                      {name}
                    </Link>
                  )}

                  {hasSubMenu && (
                    <motion.ul
                      initial="exit"
                      animate={isClicked ? "enter" : "exit"}
                      variants={subMenuDrawer}
                      className="ml-5"
                    >
                      {subMenu.map(({ name, icon: Icon, to }) => (
                        // <li
                        //   key={name}
                        //   className="p-2 flex-center hover:bg-white/5  rounded-md gap-x-2 cursor-pointer"
                        // >
                        //   <Icon size={17} />
                        //   <Link to={to} onClick={() => setIsOpen(false)}>
                        //     {name}
                        //   </Link>
                        // </li>
                        <Link
                          to={to}
                          key={name}
                          onClick={() => setIsOpen(false)}
                          className="p-2 flex-center hover:bg-white/5 rounded-md gap-x-2 cursor-pointer"
                        >
                          <Icon size={17} />
                          {name}
                        </Link>
                      ))}
                    </motion.ul>
                  )}
                </li>
              );
            })}
          </ul>
        </motion.div>
      </header>
    </>
  );
}
