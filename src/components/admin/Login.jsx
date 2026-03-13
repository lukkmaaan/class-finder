import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AiOutlineClose } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

const Login = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      return;
    }

    if (formData.email && formData.password) {
      localStorage.setItem("adminSession", "true");
      onClose();
      navigate("/dashboard");
    } else {
      setError("Invalid credentials");
    }
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      transition: { 
        type: "spring",
        damping: 25,
        stiffness: 300
      } 
    },
    exit: { opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.2 } },
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="bg-white rounded-[2rem] shadow-2xl w-full max-w-md relative z-10 overflow-hidden border border-white/20"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Design Element */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#163201] via-[#1a4d14] to-[#163201]"></div>
            
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 p-2 hover:bg-slate-100 rounded-xl transition-all z-20"
              aria-label="Close"
            >
              <AiOutlineClose size={18} />
            </button>

            <div className="p-10">
              <div className="mb-10 text-center">
                <div className="w-16 h-16 bg-[#163201] rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-xl shadow-[#163201]/20">
                  <span className="text-white font-black text-2xl">C</span>
                </div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                  Admin Console
                </h2>
                <p className="text-slate-500 text-sm mt-2 font-medium">
                  Secure access for ClassFinder administrators
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[13px] font-bold text-slate-700 ml-1 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:ring-4 focus:ring-[#163201]/10 focus:border-[#163201] outline-none transition-all font-medium text-sm"
                    placeholder="admin@classfinder.com"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[13px] font-bold text-slate-700 ml-1 uppercase tracking-wider">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:ring-4 focus:ring-[#163201]/10 focus:border-[#163201] outline-none transition-all font-medium text-sm"
                    placeholder="••••••••••••"
                    required
                  />
                </div>

                <AnimatePresence mode="wait">
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-rose-50 border border-rose-100 text-rose-600 px-4 py-3 rounded-2xl text-[13px] text-center font-bold"
                    >
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-all shadow-xl shadow-slate-200 hover:shadow-slate-300 active:scale-[0.98] mt-4"
                >
                  Authorize & Sign In
                </button>
              </form>

              <div className="mt-10 flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest border-t border-slate-100 pt-8">
                <span>ClassFinder Admin V2.0</span>
                <span>© {new Date().getFullYear()}</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Login;
