import React, { useState } from "react";
import { FaPlus, FaTrash, FaEdit, FaCode } from "react-icons/fa";
import { useDepartmentCodes } from "../../hooks/useDepartmentCodes";

const ManageDepartmentCodes = () => {
  const { 
    codes, 
    acadYears, 
    extraction, 
    addCode, 
    updateCode, 
    deleteCode, 
    addAcadYear, 
    updateAcadYear, 
    deleteAcadYear, 
    setExtractionConfig 
  } = useDepartmentCodes();

  const [editingCode, setEditingCode] = useState(null);
  const [editShortCode, setEditShortCode] = useState("");
  const [editDepartmentName, setEditDepartmentName] = useState("");
  const [showDeptForm, setShowDeptForm] = useState(false);
  const [shortCode, setShortCode] = useState("");
  const [departmentName, setDepartmentName] = useState("");

  const [editingYear, setEditingYear] = useState(null);
  const [editYearCode, setEditYearCode] = useState("");
  const [editYearName, setEditYearName] = useState("");
  const [showYearForm, setShowYearForm] = useState(false);
  const [yearCode, setYearCode] = useState("");
  const [yearName, setYearName] = useState("");

  // Department Handlers
  const handleDeptSubmit = (e) => {
    e.preventDefault();
    if (!shortCode.trim() || !departmentName.trim()) return;
    addCode(shortCode, departmentName);
    setShortCode("");
    setDepartmentName("");
    setShowDeptForm(false);
  };

  const startDeptEdit = (c) => {
    setEditingCode(c.shortCode);
    setEditShortCode(c.shortCode);
    setEditDepartmentName(c.departmentName);
  };

  const saveDeptEdit = () => {
    if (!editShortCode.trim() || !editDepartmentName.trim()) return;
    updateCode(editingCode, editShortCode.trim().toUpperCase(), editDepartmentName.trim());
    setEditingCode(null);
  };

  // Year Handlers
  const handleYearSubmit = (e) => {
    e.preventDefault();
    if (!yearCode.trim() || !yearName.trim()) return;
    addAcadYear(yearCode, yearName);
    setYearCode("");
    setYearName("");
    setShowYearForm(false);
  };

  const startYearEdit = (y) => {
    setEditingYear(y.yearCode);
    setEditYearCode(y.yearCode);
    setEditYearName(y.yearName);
  };

  const saveYearEdit = () => {
    if (!editYearCode.trim() || !editYearName.trim()) return;
    updateAcadYear(editingYear, editYearCode.trim().toUpperCase(), editYearName.trim());
    setEditingYear(null);
  };

  return (
    <div className="space-y-10 pb-20">
      {/* ===== HEADER ===== */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-slate-900 tracking-tight text-lg font-bold flex items-center gap-2">
            <FaCode className="text-[#163201]" />
            Extraction & Mappings
          </h1>
          <p className="text-slate-500 text-xs font-medium">
            Configure how registration numbers are parsed and mapped to departments/years.
          </p>
        </div>
      </div>

      {/* ===== EXTRACTION CONFIG ===== */}
      <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-[#163201]">
              <FaCode size={18} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Reg No Parse Strategy</h3>
              <p className="text-[11px] text-slate-500 font-medium">Define how the register number is split.</p>
            </div>
          </div>
          <button 
            onClick={() => setExtractionConfig({ collegeCodeLength: 3, acadYearCodeLength: 1, deptCodeLength: 3 })}
            className="text-[10px] font-black uppercase tracking-widest text-[#163201] hover:bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 transition-all"
          >
            Reset to Standard (3-1-3)
          </button>
        </div>

        <div className="bg-slate-50 rounded-2xl p-4 mb-8 border border-slate-100">
           <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Live Preview for <span className="text-slate-900">BLAXBCM054</span>:</p>
           <div className="flex gap-1 font-mono text-sm font-black">
              <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded">{"BLAXBCM054".substring(0, extraction.collegeCodeLength)}</span>
              <span className="bg-amber-100 text-amber-600 px-2 py-1 rounded">{"BLAXBCM054".substring(extraction.collegeCodeLength, extraction.collegeCodeLength + extraction.acadYearCodeLength)}</span>
              <span className="bg-emerald-100 text-emerald-600 px-2 py-1 rounded">{"BLAXBCM054".substring(extraction.collegeCodeLength + extraction.acadYearCodeLength, extraction.collegeCodeLength + extraction.acadYearCodeLength + extraction.deptCodeLength)}</span>
              <span className="bg-slate-200 text-slate-500 px-2 py-1 rounded">{"BLAXBCM054".substring(extraction.collegeCodeLength + extraction.acadYearCodeLength + extraction.deptCodeLength)}</span>
           </div>
           <div className="flex gap-4 mt-2 text-[10px] font-bold">
              <span className="text-blue-500 underline decoration-2">College ({extraction.collegeCodeLength})</span>
              <span className="text-amber-500 underline decoration-2">Year ({extraction.acadYearCodeLength})</span>
              <span className="text-emerald-500 underline decoration-2">Dept ({extraction.deptCodeLength})</span>
              <span className="text-slate-400 underline decoration-2">Roll No</span>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">College Code Length</label>
            <input
              type="number"
              min={1}
              value={extraction.collegeCodeLength}
              onChange={(e) => setExtractionConfig({ collegeCodeLength: Math.max(1, parseInt(e.target.value) || 1) })}
              className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-white text-slate-900 focus:ring-4 focus:ring-[#163201]/10 focus:border-[#163201] outline-none transition-all font-bold text-sm"
            />
            <p className="text-[10px] text-slate-400 font-bold px-1">Example: <span className="text-slate-600">BLA</span> = 3 chars</p>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Year Code Length</label>
            <input
              type="number"
              min={1}
              value={extraction.acadYearCodeLength}
              onChange={(e) => setExtractionConfig({ acadYearCodeLength: Math.max(1, parseInt(e.target.value) || 1) })}
              className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-white text-slate-900 focus:ring-4 focus:ring-[#163201]/10 focus:border-[#163201] outline-none transition-all font-bold text-sm"
            />
            <p className="text-[10px] text-slate-400 font-bold px-1">Example: <span className="text-slate-600">X</span> = 1 char</p>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Dept Code Length</label>
            <input
              type="number"
              min={1}
              value={extraction.deptCodeLength}
              onChange={(e) => setExtractionConfig({ deptCodeLength: Math.max(1, parseInt(e.target.value) || 1) })}
              className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-white text-slate-900 focus:ring-4 focus:ring-[#163201]/10 focus:border-[#163201] outline-none transition-all font-bold text-sm"
            />
            <p className="text-[10px] text-slate-400 font-bold px-1">Example: <span className="text-slate-600">BCM</span> = 3 chars</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* ===== DEPARTMENT MAPPING ===== */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="font-bold text-slate-900 uppercase tracking-widest text-xs">Department Codes</h3>
            <button
              onClick={() => setShowDeptForm(!showDeptForm)}
              className="p-1.5 bg-slate-100 text-[#163201] hover:bg-[#163201] hover:text-white rounded-lg transition-all"
            >
              <FaPlus size={14} />
            </button>
          </div>

          {showDeptForm && (
            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 animate-in fade-in slide-in-from-top-4 duration-300">
              <form onSubmit={handleDeptSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    placeholder="Short Code (e.g. BCM)"
                    value={shortCode}
                    onChange={(e) => setShortCode(e.target.value.toUpperCase())}
                    className="px-4 py-3 rounded-xl border border-slate-200 text-sm font-bold"
                  />
                  <input
                    placeholder="Dept Name (e.g. B.Com)"
                    value={departmentName}
                    onChange={(e) => setDepartmentName(e.target.value)}
                    className="px-4 py-3 rounded-xl border border-slate-200 text-sm font-bold"
                  />
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="flex-1 bg-[#163201] text-white py-2.5 rounded-xl text-[11px] font-black uppercase">Add Mapping</button>
                  <button type="button" onClick={() => setShowDeptForm(false)} className="px-4 py-2.5 bg-white text-slate-400 rounded-xl text-[11px] font-black uppercase">Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Code</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Department</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {codes.map((c) => (
                    <tr key={c.shortCode} className="hover:bg-slate-50/50">
                      {editingCode === c.shortCode ? (
                        <td colSpan={3} className="px-4 py-3">
                          <div className="flex gap-2 items-center">
                            <input value={editShortCode} onChange={(e) => setEditShortCode(e.target.value.toUpperCase())} className="w-20 px-3 py-1.5 border rounded-lg text-xs font-bold" />
                            <input value={editDepartmentName} onChange={(e) => setEditDepartmentName(e.target.value)} className="flex-1 px-3 py-1.5 border rounded-lg text-xs font-bold" />
                            <button onClick={saveDeptEdit} className="text-emerald-600 text-[10px] font-black uppercase">Save</button>
                            <button onClick={() => setEditingCode(null)} className="text-slate-400 text-[10px] font-black uppercase">X</button>
                          </div>
                        </td>
                      ) : (
                        <>
                          <td className="px-6 py-3 font-mono font-bold text-xs text-[#163201]">{c.shortCode}</td>
                          <td className="px-6 py-3 font-bold text-xs text-slate-900">{c.departmentName}</td>
                          <td className="px-6 py-3 text-right">
                            <div className="flex justify-end gap-2">
                              <button onClick={() => startDeptEdit(c)} className="p-1.5 text-slate-400 hover:text-amber-600 rounded-lg hover:bg-amber-50"><FaEdit size={14}/></button>
                              <button onClick={() => deleteCode(c.shortCode)} className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"><FaTrash size={14}/></button>
                            </div>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ===== ACADEMIC YEAR MAPPING ===== */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="font-bold text-slate-900 uppercase tracking-widest text-xs">Year Mappings</h3>
            <button
              onClick={() => setShowYearForm(!showYearForm)}
              className="p-1.5 bg-slate-100 text-[#163201] hover:bg-[#163201] hover:text-white rounded-lg transition-all"
            >
              <FaPlus size={14} />
            </button>
          </div>

          {showYearForm && (
            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 animate-in fade-in slide-in-from-top-4 duration-300">
              <form onSubmit={handleYearSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    placeholder="Mnemonic (e.g. X)"
                    value={yearCode}
                    onChange={(e) => setYearCode(e.target.value.toUpperCase())}
                    className="px-4 py-3 rounded-xl border border-slate-200 text-sm font-bold"
                  />
                  <input
                    placeholder="Academic Year (e.g. 2024-25)"
                    value={yearName}
                    onChange={(e) => setYearName(e.target.value)}
                    className="px-4 py-3 rounded-xl border border-slate-200 text-sm font-bold"
                  />
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="flex-1 bg-[#163201] text-white py-2.5 rounded-xl text-[11px] font-black uppercase">Add Mapping</button>
                  <button type="button" onClick={() => setShowYearForm(false)} className="px-4 py-2.5 bg-white text-slate-400 rounded-xl text-[11px] font-black uppercase">Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mnemonic</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Academic Year</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {acadYears.map((y) => (
                    <tr key={y.yearCode} className="hover:bg-slate-50/50">
                      {editingYear === y.yearCode ? (
                        <td colSpan={3} className="px-4 py-3">
                          <div className="flex gap-2 items-center">
                            <input value={editYearCode} onChange={(e) => setEditYearCode(e.target.value.toUpperCase())} className="w-20 px-3 py-1.5 border rounded-lg text-xs font-bold" />
                            <input value={editYearName} onChange={(e) => setEditYearName(e.target.value)} className="flex-1 px-3 py-1.5 border rounded-lg text-xs font-bold" />
                            <button onClick={saveYearEdit} className="text-emerald-600 text-[10px] font-black uppercase">Save</button>
                            <button onClick={() => setEditingYear(null)} className="text-slate-400 text-[10px] font-black uppercase">X</button>
                          </div>
                        </td>
                      ) : (
                        <>
                          <td className="px-6 py-3 font-mono font-bold text-xs text-[#163201]">{y.yearCode}</td>
                          <td className="px-6 py-3 font-bold text-xs text-slate-900">{y.yearName}</td>
                          <td className="px-6 py-3 text-right">
                            <div className="flex justify-end gap-2">
                              <button onClick={() => startYearEdit(y)} className="p-1.5 text-slate-400 hover:text-amber-600 rounded-lg hover:bg-amber-50"><FaEdit size={14}/></button>
                              <button onClick={() => deleteAcadYear(y.yearCode)} className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"><FaTrash size={14}/></button>
                            </div>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageDepartmentCodes;
