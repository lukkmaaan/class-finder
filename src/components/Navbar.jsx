import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { AiOutlineClose } from "react-icons/ai";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Departments", path: "/departments" },
  { name: "Exams", path: "/exams" },
  { name: "Events", path: "/events" },
  { name: "About", path: "/aboutus" },
  { name: "Contact", path: "/contactus" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const mobileMenuVariants = {
    hidden: { x: "100%", opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] } },
    exit: { x: "100%", opacity: 0, transition: { duration: 0.2 } },
  };

  return (
    <header className="w-full bg-[#163201] fixed top-0 z-50 shadow-lg shadow-black/10">
      <div className="max-w-7xl w-full mx-auto h-16 px-4 sm:px-6 flex justify-between items-center">
        <Link
          to="/"
          className="text-[15px] sm:text-xl font-semibold text-white tracking-tight hover:text-white/90 transition-colors"
        >
          ClassFinder
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== "/" && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`px-4 py-2 rounded-lg text-[13px] font-medium transition-all duration-200 ${
                  isActive ? "text-white bg-white/15" : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          className="lg:hidden p-2 -mr-2 text-white hover:bg-white/10 rounded-lg transition-colors"
          onClick={() => setOpen(!open)}
        >
          {open ? <AiOutlineClose className="text-xl" /> : <GiHamburgerMenu className="text-xl" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed top-0 right-0 w-72 max-w-[85vw] h-full bg-white z-50 shadow-2xl flex flex-col pt-20 px-6 lg:hidden"
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className="block px-4 py-3 rounded-xl text-slate-700 font-medium hover:bg-slate-100 hover:text-[#163201] transition-colors"
                      onClick={() => setOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
