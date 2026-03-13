import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import { FaBars, FaSearch, FaBell, FaUserCircle, FaChevronRight } from "react-icons/fa";

export const DashBoard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  // Helper to get active key and title
  const getPageInfo = () => {
    const path = location.pathname;
    if (path.includes("manage-events")) return { key: "manageevents", title: "Events Management" };
    if (path.includes("dept-codes")) return { key: "deptcodes", title: "Department Codes" };
    if (path.includes("class-locations")) return { key: "classlocations", title: "Campus Locations" };
    if (path.includes("departments")) return { key: "viewalldepartments", title: "Departments Overview" };
    if (path.includes("pdf-upload")) return { key: "pdfupload", title: "Exam Schedule Import" };
    if (path.includes("add-department")) return { key: "adddepartment", title: "Add New Department" };
    if (path.includes("edit-department")) return { key: "editdepartment", title: "Edit Department" };
    if (path.includes("seating")) return { key: "seating", title: "Seating Arrangements" };
    return { key: "dashboard", title: "Dashboard Overview" };
  };

  const { key: activePage, title: pageTitle } = getPageInfo();

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden font-jakarta">
      {/* Sidebar Overlay for Mobile */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Container */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar
          activePage={activePage}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 lg:h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0 relative z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg lg:hidden transition-colors"
            >
              <FaBars size={20} />
            </button>
            
            <div className="hidden sm:flex flex-col">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <span>Console</span>
                <FaChevronRight size={8} className="mt-0.5" />
                <span className="text-slate-500 capitalize">{activePage === "dashboard" ? "Home" : activePage.replace("viewall", "")}</span>
              </div>
              <h1 className="text-lg lg:text-xl font-bold text-slate-900 leading-tight">
                {pageTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:gap-5">
            <div className="hidden md:flex items-center bg-slate-100 rounded-xl px-4 py-2 border border-slate-200 focus-within:ring-2 focus-within:ring-[#163201]/20 focus-within:border-[#163201] transition-all">
              <FaSearch className="text-slate-400 mr-3" />
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="bg-transparent border-none outline-none text-sm text-slate-700 w-48 lg:w-64"
              />
            </div>
            
            <button className="relative p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors">
              <FaBell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="h-8 w-px bg-slate-200 mx-1"></div>
            
            <button className="flex items-center gap-3 pl-2 pr-1 py-1 hover:bg-slate-100 rounded-full transition-colors group">
              <div className="hidden lg:block text-right">
                <p className="text-sm font-bold text-slate-900 leading-none">Admin User</p>
                <p className="text-[10px] text-[#163201] font-semibold mt-1">Super Admin</p>
              </div>
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 border border-slate-300 overflow-hidden group-hover:border-[#163201]/50 transition-colors">
                <FaUserCircle size={24} className="group-hover:text-slate-500 transition-colors" />
              </div>
            </button>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="p-4 lg:p-8 max-w-[1600px] mx-auto">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Outlet />
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
};
