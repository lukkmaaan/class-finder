import { useEffect, useRef, useState } from "react";
import { FaChevronDown, FaMapMarkerAlt } from "react-icons/fa";
import cs from "../assets/cs.webp";
import { useDepartments } from "../hooks/useDepartments";
import { useClassLocations } from "../hooks/useClassLocations";

const getDepartmentProgrammes = (department) => {
  if (!department) return [];

  if (Array.isArray(department.programs)) {
    return department.programs.filter(Boolean);
  }

  if (Array.isArray(department.programmes)) {
    return department.programmes.filter(Boolean);
  }

  return [];
};

const DepartmentForm = () => {
  const { departments } = useDepartments();
  const { findLocation } = useClassLocations();
  const adminDepartments = departments;

  const [deptOpen, setDeptOpen] = useState(false);
  const [classOpen, setClassOpen] = useState(false);
  const [yearOpen, setYearOpen] = useState(false);

  const [department, setDepartment] = useState("");
  const [className, setClassName] = useState("");
  const [academicYear, setAcademicYear] = useState("");

  const [expandedDept, setExpandedDept] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [findResult, setFindResult] = useState(null);
  const selectedDepartment = adminDepartments.find((dept) => dept.name === department);

  const departmentOptions = adminDepartments.map((dept) => ({
    id: dept.id,
    name: dept.name,
  }));

  const departmentDetails = adminDepartments.map((dept) => ({
    id: dept.id,
    name: `Dept of ${dept.name}`,
    icon: dept.image || cs,
    programs: getDepartmentProgrammes(dept),
  }));

  const deptRef = useRef(null);
  const classRef = useRef(null);
  const yearRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (deptRef.current && !deptRef.current.contains(e.target))
        setDeptOpen(false);
      if (classRef.current && !classRef.current.contains(e.target))
        setClassOpen(false);
      if (yearRef.current && !yearRef.current.contains(e.target))
        setYearOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const programmeOptions = getDepartmentProgrammes(selectedDepartment).map((program, index) => ({
    id: index + 1,
    name: program,
  }));

  const years = [
    { id: 1, name: "1st Year" },
    { id: 2, name: "2nd Year" },
    { id: 3, name: "3rd Year" },
    { id: 4, name: "Final Year" },
  ];

  const toggleDropdown = (type) => {
    setDeptOpen(type === "dept" ? !deptOpen : false);
    setClassOpen(type === "class" ? !classOpen : false);
    setYearOpen(type === "year" ? !yearOpen : false);
  };

  const handleFindClass = (e) => {
    e.preventDefault();
    setFindResult(null);
    if (!department || !className || !academicYear) {
      setFindResult({ error: "Please select department, programme, and year." });
      return;
    }
    const loc = findLocation(department, className, academicYear);
    if (loc) {
      setFindResult({
        room: loc.room,
        buildingLocation: loc.buildingLocation || "Not assigned",
        department,
        className,
        academicYear,
      });
    } else {
      setFindResult({
        error: "No room assigned yet for this combination. Contact your department admin.",
      });
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 flex flex-col items-center py-24 px-4 sm:px-6 lg:px-8">
      {/* Department Details */}
      <div className="mb-16 w-full max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Department Details
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            Browse departments and their programs below
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {departmentDetails.map((dept) => (
            <div
              key={dept.id}
              className="group w-full h-36 sm:h-44 mx-auto perspective-[1000px] cursor-pointer"
              onClick={() =>
                isMobile &&
                setExpandedDept(expandedDept === dept.id ? null : dept.id)
              }
            >
              <div
                className={`relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d]
                ${
                  isMobile
                    ? expandedDept === dept.id
                      ? "[transform:rotateY(180deg)]"
                      : ""
                    : "group-hover:[transform:rotateY(180deg)]"
                }`}
              >
                {/* Front */}
                <div className="absolute w-full h-full [backface-visibility:hidden] flex flex-col items-center justify-center rounded-xl bg-white border border-slate-200 shadow-sm p-4">
                  <div className="w-12 h-12 p-2 bg-slate-100 rounded-lg mb-2 flex items-center justify-center">
                    <img src={dept.icon} alt={dept.name} className="w-8 h-8 object-contain" />
                  </div>
                  <p className="text-center text-sm font-medium text-slate-800">{dept.name}</p>
                </div>

                {/* Back */}
                <div className="absolute w-full h-full border border-slate-200 [backface-visibility:hidden] rounded-xl bg-white [transform:rotateY(180deg)] p-4 overflow-auto shadow-sm">
                  <p className="text-center font-semibold text-slate-900 text-sm mb-2">Programs</p>
                  <ul className="space-y-1 text-xs text-slate-600 list-disc list-inside max-h-24 overflow-y-auto">
                    {dept.programs.map((program, i) => (
                      <li key={i}>{program}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Locate Your Class */}
      <div className="max-w-xl w-full">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Locate Your Class</h2>
          <p className="mt-1 text-slate-600 text-sm">Select your details to find your classroom</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-200/50 p-6 sm:p-8">
          <form onSubmit={handleFindClass} className="flex flex-col gap-4">
            {/* Department Dropdown */}
            <div className="relative" ref={deptRef}>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Department</label>
              <div
                onClick={() => toggleDropdown("dept")}
                className="h-11 rounded-xl flex justify-between items-center border border-slate-200 px-4 cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors"
              >
                <p className={`text-sm ${department ? "text-slate-900" : "text-slate-500"}`}>
                  {department || "Select department"}
                </p>
                <FaChevronDown className="text-slate-500 text-sm" />
              </div>
              {deptOpen && (
                <ul className="absolute z-20 w-full bg-white border border-slate-200 rounded-xl max-h-48 overflow-y-auto mt-2 shadow-xl py-1">
                  {departmentOptions.map((item) => (
                    <li
                      key={item.id}
                      onClick={() => {
                        setDepartment(item.name);
                        setClassName("");
                        setAcademicYear("");
                        setDeptOpen(false);
                      }}
                      className="px-4 py-2.5 text-sm text-slate-700 cursor-pointer hover:bg-slate-50"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Programme Dropdown */}
            <div className="relative" ref={classRef}>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Programme</label>
              <div
                onClick={() => department && toggleDropdown("class")}
                className={`h-11 rounded-xl flex justify-between items-center border border-slate-200 px-4 transition-colors ${
                  department
                    ? "cursor-pointer bg-slate-50 hover:bg-slate-100"
                    : "cursor-not-allowed bg-slate-100"
                }`}
              >
                <p className={`text-sm ${className ? "text-slate-900" : "text-slate-500"}`}>
                  {className || (department ? "Select programme" : "Select department first")}
                </p>
                <FaChevronDown className="text-slate-500 text-sm" />
              </div>
              {classOpen && (
                <ul className="absolute z-20 w-full bg-white border border-slate-200 rounded-xl max-h-48 overflow-y-auto mt-2 shadow-xl py-1">
                  {programmeOptions.length > 0 ? (
                    programmeOptions.map((item) => (
                      <li
                        key={item.id}
                        onClick={() => {
                          setClassName(item.name);
                          setClassOpen(false);
                        }}
                        className="px-4 py-2.5 text-sm text-slate-700 cursor-pointer hover:bg-slate-50"
                      >
                        {item.name}
                      </li>
                    ))
                  ) : (
                    <li className="px-4 py-2.5 text-sm text-slate-400">
                      No programmes available
                    </li>
                  )}
                </ul>
              )}
            </div>

            {/* Year Dropdown */}
            <div className="relative" ref={yearRef}>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Year</label>
              <div
                onClick={() => toggleDropdown("year")}
                className="h-11 rounded-xl flex justify-between items-center border border-slate-200 px-4 cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors"
              >
                <p className={`text-sm ${academicYear ? "text-slate-900" : "text-slate-500"}`}>
                  {academicYear || "Select year"}
                </p>
                <FaChevronDown className="text-slate-500 text-sm" />
              </div>
              {yearOpen && (
                <ul className="absolute z-20 w-full bg-white border border-slate-200 rounded-xl max-h-48 overflow-y-auto mt-2 shadow-xl py-1">
                  {years.map((item) => (
                    <li
                      key={item.id}
                      onClick={() => {
                        setAcademicYear(item.name);
                        setYearOpen(false);
                      }}
                      className="px-4 py-2.5 text-sm text-slate-700 cursor-pointer hover:bg-slate-50"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#163201] hover:bg-[#1a4d14] text-white font-semibold text-sm mt-6 transition-all shadow-lg shadow-[#163201]/20 active:scale-[0.98]"
            >
              Find your class
            </button>

            {findResult && (
              <div
                className={`mt-6 p-5 rounded-xl flex items-start gap-4 ${
                  findResult.error ? "bg-amber-50 border border-amber-200" : "bg-emerald-50 border border-emerald-200"
                }`}
              >
                {findResult.error ? (
                  <p className="text-amber-800 text-sm">{findResult.error}</p>
                ) : (
                  <>
                    <FaMapMarkerAlt className="text-emerald-600 text-2xl flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-emerald-800 text-sm">Your classroom</p>
                      <p className="text-emerald-700 text-2xl font-bold font-mono mt-0.5">{findResult.room}</p>
                      <p className="text-emerald-700 text-sm font-semibold mt-1">
                        Building: {findResult.buildingLocation}
                      </p>
                      <p className="text-emerald-600 text-xs mt-2">
                        {findResult.department} • {findResult.className} • {findResult.academicYear}
                      </p>
                    </div>
                  </>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default DepartmentForm;
