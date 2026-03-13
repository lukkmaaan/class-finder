import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaTachometerAlt,
  FaBook,
  FaCalendarAlt,
  FaFilePdf,
  FaSignOutAlt,
  FaTimes,
  FaChair,
  FaUserShield,
  FaMapMarkerAlt,
  FaCode,
} from "react-icons/fa";

const Sidebar = ({ activePage, isOpen, onClose }) => {
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", key: "dashboard", icon: <FaTachometerAlt />, path: "/dashboard" },
    { name: "Departments", key: "viewalldepartments", icon: <FaBook />, path: "/dashboard/departments" },
    { name: "Dept Codes", key: "deptcodes", icon: <FaCode />, path: "/dashboard/dept-codes" },
    { name: "Class Locations", key: "classlocations", icon: <FaMapMarkerAlt />, path: "/dashboard/class-locations" },
    { name: "Events", key: "manageevents", icon: <FaCalendarAlt />, path: "/dashboard/manage-events" },
    { name: "Seating Arrangement", key: "seating", icon: <FaChair />, path: "/dashboard/seating" },
    { name: "Exam Import", key: "pdfupload", icon: <FaFilePdf />, path: "/dashboard/pdf-upload" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminSession");
    navigate("/");
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-900 border-r border-slate-800 shadow-2xl">
      {/* Sidebar Header */}
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#163201] rounded-xl flex items-center justify-center shadow-lg shadow-[#163201]/40 border border-[#1a4d14]">
            <span className="text-white font-bold text-xl">C</span>
          </div>
          <div className="hidden lg:block">
            <h2 className="text-white font-bold text-lg tracking-tight">
              ClassFinder
            </h2>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest -mt-0.5">
              Admin Console
            </p>
          </div>
          {isOpen && (
            <button
              onClick={onClose}
              className="p-2 sm:hidden hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white absolute right-4 top-6"
            >
              <FaTimes />
            </button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-2 overflow-y-auto px-4 space-y-1.5 custom-scrollbar">
        <p className="hidden lg:block text-[11px] font-semibold text-slate-500 uppercase tracking-[0.15em] px-3 mb-4">
          General Management
        </p>
        {menuItems.map((item) => {
          const isActive = activePage === item.key;
          return (
            <Link
              key={item.key}
              to={item.path}
              className={`group flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-300 relative ${
                isActive
                  ? "bg-gradient-to-r from-[#163201] to-[#1a4d14] text-white shadow-lg shadow-[#163201]/20"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/60"
              }`}
              onClick={() => window.innerWidth < 1024 && onClose()}
              title={item.name}
            >
              <span className={`text-lg transition-transform duration-300 group-hover:scale-110 ${isActive ? "text-white" : "text-slate-500 group-hover:text-slate-200"}`}>
                {item.icon}
              </span>
              <span className="hidden lg:block text-sm font-semibold tracking-wide">{item.name}</span>
              
              {isActive && (
                <motion.div 
                  layoutId="activeIndicator"
                  className="absolute left-[-1rem] w-1.5 h-8 bg-[#163201] rounded-r-full sm:block hidden"
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer / User Profile */}
      <div className="p-4 border-t border-slate-800/50 bg-slate-900/50">
        <div className="hidden lg:flex items-center gap-3 mb-4 p-2 bg-slate-800/40 rounded-xl border border-slate-700/30">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-slate-700 to-slate-600 flex items-center justify-center text-slate-300 border border-slate-600/50">
            <FaUserShield size={16} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-200 truncate">Administrator</p>
            <p className="text-[10px] text-slate-500 font-medium truncate">Master Account</p>
          </div>
        </div>
        
        <button
          onClick={handleLogout}
          className="flex items-center justify-center lg:justify-start gap-3 w-full px-4 py-3 text-slate-400 hover:text-white hover:bg-rose-500/10 hover:text-rose-400 rounded-xl transition-all duration-200 group"
          title="Logout"
        >
          <FaSignOutAlt className="text-lg transition-transform group-hover:-translate-x-1" />
          <span className="hidden lg:block text-sm font-bold tracking-wide">Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
