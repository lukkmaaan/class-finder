import React, { useState } from "react";
import { Link } from "react-router-dom";
import Login from "./admin/Login";

const Footer = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="text-lg font-semibold text-white">
              ClassFinder
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400 max-w-xs">
              Smart campus navigation for students. Locate classrooms, exam halls, and event venues with ease.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", path: "/" },
                { label: "Departments", path: "/departments" },
                { label: "Exams", path: "/exams" },
                { label: "Events", path: "/events" },
                { label: "About", path: "/aboutus" },
                { label: "Contact", path: "/contactus" },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a href="tel:+919895695664" className="hover:text-white transition-colors">
                  +91 98956 95664
                </a>
              </li>
              <li>
                <a href="mailto:classfinder@gmail.com" className="hover:text-white transition-colors">
                  classfinder@gmail.com
                </a>
              </li>
              <li>Kondotty, Kerala, India</li>
            </ul>
          </div>

          {/* Admin */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Admin
            </h4>
            <button
              type="button"
              onClick={() => setShowLoginModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#163201] hover:bg-[#1a4d14] text-white text-sm font-medium transition-colors"
            >
              Admin Login
            </button>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} ClassFinder. All rights reserved.
          </p>
        </div>
      </div>

      <Login isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </footer>
  );
};

export default Footer;
