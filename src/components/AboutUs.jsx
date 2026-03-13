import React from "react";
import {
  FaMapMarkedAlt,
  FaBuilding,
  FaCalendarAlt,
  FaUsers,
} from "react-icons/fa";
import aboutImg from "../assets/banner.jpeg";

const AboutUs = () => {
  const features = [
    { icon: <FaBuilding />, title: "Departments", desc: "Locate classrooms and academic blocks." },
    { icon: <FaMapMarkedAlt />, title: "Exam Halls", desc: "Quick exam hall identification." },
    { icon: <FaCalendarAlt />, title: "Events", desc: "Navigate to seminars and events." },
    { icon: <FaUsers />, title: "All Users", desc: "For students, staff, and visitors." },
  ];

  return (
    <section className="bg-slate-50 pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-[#163201] font-semibold uppercase tracking-wider text-xs mb-3">
            About ClassFinder
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Smart Navigation for Modern Campuses
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-slate-600 text-sm sm:text-base">
            ClassFinder helps students, faculty, and visitors navigate campus spaces effortlessly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center bg-white rounded-2xl border border-slate-100 shadow-lg shadow-slate-200/50 p-6 sm:p-10 lg:p-14">
          <div className="order-2 lg:order-1">
            <div className="rounded-xl overflow-hidden shadow-md">
              <img src={aboutImg} alt="Campus" className="w-full h-64 lg:h-80 object-cover" />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
              What is ClassFinder?
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4 text-sm sm:text-base">
              ClassFinder is an intelligent campus navigation application that helps students, faculty, and visitors quickly locate classrooms, exam halls, and event venues.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8 text-sm sm:text-base">
              Three dedicated modules — <strong>Department</strong>, <strong>Exam Hall</strong>, and <strong>Events</strong> — ensure fast, accurate room identification.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((item, i) => (
                <div key={i} className="flex gap-3 items-start p-3 rounded-xl bg-slate-50">
                  <div className="text-[#163201] text-lg mt-0.5">{item.icon}</div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm">{item.title}</h4>
                    <p className="text-slate-600 text-xs mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-12 text-center text-slate-600 text-sm max-w-2xl mx-auto">
          ClassFinder delivers a smart, user-friendly solution that transforms campus navigation and improves coordination during academic activities.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;
