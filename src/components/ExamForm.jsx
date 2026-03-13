import React, { useState } from "react";
import { FaChair, FaMapMarkerAlt, FaCompass } from "react-icons/fa";
import examroom from "../assets/examroom.jpg";
import { useDepartmentCodes } from "../hooks/useDepartmentCodes";
import { useDepartments } from "../hooks/useDepartments";

const ExamForm = () => {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const { parseRegNo } = useDepartmentCodes();
  const { departments } = useDepartments();

  const getDeptLocation = (deptName) => {
    if (!deptName) return null;
    const search = deptName.toLowerCase().trim();
    
    // Search in department name OR in the list of programs
    const match = departments.find(d => {
      const deptMatch = d.name.toLowerCase().includes(search) || search.includes(d.name.toLowerCase());
      const progMatch = d.programs && d.programs.some(p => 
        p.toLowerCase().includes(search) || search.includes(p.toLowerCase())
      );
      return deptMatch || progMatch;
    });
    
    return match ? match.buildingLocation : null;
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setResult(null);
    const q = query.trim().toUpperCase();
    if (!q) {
      setResult({ error: "Please enter your register number or room number." });
      return;
    }

    try {
      const batches = JSON.parse(localStorage.getItem("seating_batches") || "[]");
      const examDetails = JSON.parse(localStorage.getItem("exam_details") || "null");

      // Search by register number
      for (const batch of batches) {
        const students = batch.students || [];
        const found = students.find(
          (s) => s.registerNumber && s.registerNumber.toUpperCase() === q
        );
        if (found) {
          const parsed = parseRegNo(found.registerNumber);
          setResult({
            type: "student",
            room: batch.room,
            registerNumber: found.registerNumber,
            name: found.name,
            examDetails,
            department: parsed.departmentName,
            paper: found.paper, // Added paper
            location: getDeptLocation(parsed.departmentName)
          });
          return;
        }
      }

      // Search by room number
      const roomMatch = batches.find(
        (b) => b.room && b.room.toUpperCase().includes(q)
      );
      if (roomMatch) {
        setResult({
          type: "room",
          room: roomMatch.room,
          regRange: roomMatch.regRange,
          students: roomMatch.students || [],
          examDetails,
        });
        return;
      }

      setResult({ error: "No seating data found. Admin may not have uploaded exam data yet." });
    } catch (err) {
      console.error(err);
      setResult({ error: "No seating data found. Admin may not have uploaded exam data yet." });
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-24">
      <div className="max-w-lg w-full">
        <div
          className="relative rounded-2xl overflow-hidden shadow-xl shadow-slate-300/30"
          style={{
            backgroundImage: `url(${examroom})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-slate-900/75" />
          <div className="relative z-10 p-8 sm:p-10">
            <div className="max-w-sm mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-white text-center">
                Locate Your Seat
              </h2>
              <p className="text-slate-300 text-sm text-center mt-2 mb-8">
                Enter your register number or room number to find your exam hall
              </p>

              <form onSubmit={handleSearch} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Register / Room Number
                  </label>
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. 22IT102 or B-110"
                    className="w-full h-12 px-4 rounded-xl bg-white/95 text-slate-800 text-sm placeholder:text-slate-400 focus:ring-2 focus:ring-[#163201]/50 outline-none border-0"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full h-12 rounded-xl bg-[#163201] hover:bg-[#1a4d14] text-white font-semibold text-sm transition-all shadow-lg active:scale-[0.98]"
                >
                  Find My Seat
                </button>
              </form>

              {result && (
                <div
                  className={`mt-6 p-5 rounded-xl ${
                    result.error
                      ? "bg-amber-500/20 border border-amber-400/40"
                      : "bg-white/95 backdrop-blur border border-white/30"
                  }`}
                >
                  {result.error ? (
                    <p className="text-amber-100 text-sm">{result.error}</p>
                  ) : result.type === "student" ? (
                    <div className="text-slate-800">
                      <div className="flex items-center gap-2 mb-2">
                        <FaChair className="text-[#163201] text-lg" />
                        <span className="font-semibold text-sm">Your Exam Room</span>
                      </div>
                      <p className="text-3xl font-black text-[#163201] font-mono mt-1 bg-slate-100/50 px-3 py-1 rounded-lg inline-block border border-slate-200">
                         {result.room}
                      </p>
                      
                      <div className="mt-4 space-y-2 pt-4 border-t border-slate-100">
                        <p className="text-[13px] font-bold text-slate-900 uppercase">
                          {result.name}
                        </p>
                        
                        <div className="space-y-1">
                          <p className="text-[11px] font-medium text-slate-500 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                            {result.registerNumber} • {result.department}
                          </p>
                          
                          {result.paper && (
                            <p className="text-[10px] text-slate-400 font-bold italic line-clamp-2 leading-tight">
                              Paper: {result.paper}
                            </p>
                          )}
                        </div>

                        {result.location && (
                          <p className="text-[11px] font-bold text-[#163201] flex items-center gap-1.5 mt-1 bg-[#163201]/5 px-2 py-1 rounded-md w-fit">
                            <FaCompass size={12} />
                            Block: {result.location}
                          </p>
                        )}
                      </div>

                      {result.examDetails && (
                        <p className="text-[10px] text-slate-400 font-medium mt-3 italic">
                          {result.examDetails.examName} • {result.examDetails.examDate}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="text-slate-800">
                      <div className="flex items-center gap-2 mb-2">
                        <FaMapMarkerAlt className="text-[#163201] text-lg" />
                        <span className="font-semibold text-sm">Room {result.room}</span>
                      </div>
                      <p className="text-xs text-slate-600">Register range: {result.regRange}</p>
                      {result.examDetails && (
                        <p className="text-xs text-slate-500 mt-1">
                          {result.examDetails.examName} • {result.examDetails.examDate}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}

              <p className="text-slate-400 text-xs text-center mt-6">
                Powered by ClassFinder
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExamForm;
