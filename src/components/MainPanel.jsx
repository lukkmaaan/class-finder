import React from "react";
import { HiArrowRight, HiAcademicCap, HiClipboardList, HiCalendar } from "react-icons/hi";
import exam from "../assets/exam.webp";
import events from "../assets/events.webp";
import departments from "../assets/departments.webp";
import { Link } from "react-router-dom";

const icons = {
  Departments: HiAcademicCap,
  Exams: HiClipboardList,
  Events: HiCalendar,
};

const Card = ({ img, title, description, path }) => {
  const Icon = icons[title];
  return (
    <Link to={path} className="group block">
      <article className="h-full bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/40 hover:border-slate-200 hover:-translate-y-0.5">
        <div className="p-8 sm:p-10 flex flex-col h-full">
          <div className="flex items-start justify-between mb-6">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center group-hover:bg-[#163201]/5 transition-colors duration-300">
              <img src={img} alt={title} className="w-9 h-9 object-contain" />
            </div>
            {Icon && (
              <span className="text-slate-200 group-hover:text-[#163201]/30 transition-colors">
                <Icon className="w-8 h-8" />
              </span>
            )}
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-3 group-hover:text-[#163201] transition-colors">
            {title}
          </h3>
          <p className="text-slate-600 text-[15px] leading-relaxed flex-1">
            {description}
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#163201] group-hover:gap-3 transition-all">
            Get started
            <HiArrowRight className="w-4 h-4" />
          </span>
        </div>
      </article>
    </Link>
  );
};

const MainPanel = () => {
  const cards = [
    {
      img: departments,
      path: "/departments",
      title: "Departments",
      description: "Locate year-wise classrooms, staff offices, and department blocks with ease.",
    },
    {
      img: exam,
      path: "/exams",
      title: "Exams",
      description: "Find your exam hall by register number. Quick and accurate seat allocation.",
    },
    {
      img: events,
      path: "/events",
      title: "Events",
      description: "Discover event venues and navigate to seminars, workshops, and cultural programs.",
    },
  ];

  return (
    <section className="w-full py-20 sm:py-28 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-[#163201] font-semibold text-sm uppercase tracking-widest mb-3">
            Services
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Find Your Class
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Navigate your campus with ease. Choose a service below to get started.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((c) => (
            <Card
              key={c.title}
              img={c.img}
              title={c.title}
              description={c.description}
              path={c.path}
            />
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-20 text-center">
          <p className="text-slate-500 text-sm">
            Need help?{" "}
            <Link to="/contactus" className="text-[#163201] font-semibold hover:underline">
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default MainPanel;
