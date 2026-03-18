import React, { useState, useEffect, useRef } from "react";
import {
    HiOutlineExclamationCircle,
    HiOutlineDocumentText,
    HiOutlinePhotograph,
} from "react-icons/hi";
import { FaChair } from "react-icons/fa";
import { Link } from "react-router-dom";
import { parseNominalRollPDF } from "../../utils/parseNominalRollPDF";
import { useDepartmentCodes } from "../../hooks/useDepartmentCodes";

const REGISTER_NO_PATTERN = /^(?=.*[A-Z])(?=.*\d)[A-Z0-9/-]{8,20}$/;

const extractRegisterNumber = (...values) => {
    for (const value of values) {
        const text = (value || "").toString().trim().toUpperCase();
        if (!text) continue;

        const directMatch = text.match(/\b(?=.*[A-Z])(?=.*\d)[A-Z0-9/-]{8,20}\b/);
        if (directMatch) return directMatch[0];
    }
    return "";
};

const normalizeStudent = (student, fallbackPaper = "") => {
    const registerNumber = extractRegisterNumber(
        student?.registerNumber,
        student?.regno,
        student?.registerNo,
        student?.name
    );

    const rawName = (student?.name || "").toString().trim();
    const cleanName = registerNumber && rawName.toUpperCase() === registerNumber ? "" : rawName;

    return {
        registerNumber,
        name: cleanName,
        paper: student?.paper || fallbackPaper,
        department: student?.department || "",
    };
};

const AdminPDFUpload = () => {
    const { getDepartmentFromRegNo, parseRegNo } = useDepartmentCodes();

    const [allExamData, setAllExamData] = useState(() => {
        try {
            const savedData = localStorage.getItem("adminComp_examData");
            return savedData ? JSON.parse(savedData) : {};
        } catch {
            return {};
        }
    });

    useEffect(() => {
        localStorage.setItem("adminComp_examData", JSON.stringify(allExamData));
    }, [allExamData]);

    const [activeExamCode, setActiveExamCode] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [importMode, setImportMode] = useState("pdf"); // pdf | csv | json
    const [importText, setImportText] = useState("");
    const [pdfFile, setPdfFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const pdfInputRef = useRef(null);
    const [importMeta, setImportMeta] = useState({
        collegeName: "",
        examName: "",
        scheme: "CBCSS",
        paper: "",
        examDate: new Date().toISOString().split("T")[0],
        examTime: "10:00 AM",
    });

    const normalizeKey = (code, name, scheme) => {
        const fullString = `${scheme || ""} ${name || ""} ${code || ""}`.toLowerCase();
        if (fullString.includes("cucbcss")) return "cucbcss";
        if (fullString.includes("fyugp")) return "fyugp";
        if (fullString.includes("cbcss")) return "cbcss";
        return (code || name || "unknown").toLowerCase().replace(/[^a-z0-9]/g, "");
    };

    const parseCSV = (text) => {
        const lines = text.trim().split(/\r?\n/).filter((l) => l.trim());
        if (lines.length < 2) return [];

        const headers = lines[0].split(/[,\t]/).map((c) => c.trim().toLowerCase());
        const regIdx = headers.findIndex((h) => h.includes("regno") || h.includes("register"));
        const nameIdx = headers.findIndex((h) => h.includes("name"));
        const paperIdx = headers.findIndex((h) => h.includes("paper") || h.includes("subject"));

        const students = [];
        for (let i = 1; i < lines.length; i++) {
            const cols = lines[i].split(/[,\t]/).map((c) => c.trim());
            const student = normalizeStudent(
                {
                    registerNumber: regIdx >= 0 ? cols[regIdx] : cols[0],
                    name: nameIdx >= 0 ? cols[nameIdx] : cols[1] || "",
                    paper: paperIdx >= 0 ? cols[paperIdx] : importMeta.paper,
                },
                importMeta.paper
            );

            if (REGISTER_NO_PATTERN.test(student.registerNumber)) {
                students.push(student);
            }
        }
        return students;
    };

    const parseJSON = (text) => {
        try {
            const data = JSON.parse(text);
            const arr = Array.isArray(data) ? data : data.students || [];
            return arr
                .map((s) => normalizeStudent(s, importMeta.paper))
                .filter((s) => REGISTER_NO_PATTERN.test(s.registerNumber));
        } catch {
            return [];
        }
    };

    const doImport = (students, meta) => {
        const m = meta || importMeta;
        const examKey = normalizeKey("", m.examName, m.scheme);
        const studentsWithDept = students
            .map((s) => normalizeStudent(s, m.paper))
            .filter((s) => REGISTER_NO_PATTERN.test(s.registerNumber))
            .map((s) => ({
                ...s,
                paper: s.paper || m.paper,
                department: s.department || getDepartmentFromRegNo(s.registerNumber) || "",
            }));
        setAllExamData((prev) => {
            const existing = prev[examKey] || {
                collegeName: m.collegeName || "College",
                examName: m.examName || "Exam",
                examType: examKey,
                examTypeLabel: m.scheme,
                examDate: m.examDate,
                examTime: m.examTime,
                students: [],
            };
            return {
                ...prev,
                [examKey]: {
                    ...existing,
                    examDate: m.examDate,
                    examTime: m.examTime,
                    students: [...existing.students, ...studentsWithDept],
                },
            };
        });
        setActiveExamCode(examKey);
    };

    const handlePdfUpload = async () => {
        if (!pdfFile) return;
        setError(null);
        setLoading(true);
        try {
            const parsed = await parseNominalRollPDF(pdfFile);
            if (!parsed.students || parsed.students.length === 0) {
                setError("No student data found in PDF. Ensure it's a Nominal Roll with Reg.No and Name columns.");
                setLoading(false);
                return;
            }
            const studentsWithDept = parsed.students.map((s) => ({
                ...s,
                department: getDepartmentFromRegNo(s.registerNumber) || "",
            }));
            setImportMeta((prev) => ({
                ...prev,
                collegeName: parsed.collegeName || prev.collegeName,
                examName: parsed.examName || prev.examName,
                scheme: parsed.scheme || prev.scheme,
                paper: parsed.paper || prev.paper,
                examDate: parsed.examDate || prev.examDate,
                examTime: parsed.examTime || prev.examTime,
            }));
            doImport(studentsWithDept, {
                ...importMeta,
                collegeName: parsed.collegeName || importMeta.collegeName,
                examName: parsed.examName || importMeta.examName,
                scheme: parsed.scheme || importMeta.scheme,
                paper: parsed.paper || importMeta.paper,
                examDate: parsed.examDate || importMeta.examDate,
                examTime: parsed.examTime || importMeta.examTime,
            });
            setPdfFile(null);
            if (pdfInputRef.current) pdfInputRef.current.value = "";
        } catch (err) {
            setError(err.message || "PDF parsing failed. Try CSV/JSON if PDF is scanned or has unusual format.");
        } finally {
            setLoading(false);
        }
    };

    const setFileFromInput = (file) => {
        setError(null);
        if (file && file.type === "application/pdf") {
            setPdfFile(file);
        } else if (file) {
            setError("Please select a PDF file.");
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer?.files?.[0];
        setFileFromInput(file);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleImport = () => {
        setError(null);
        setLoading(true);
        try {
            const students = importMode === "csv" ? parseCSV(importText) : parseJSON(importText);
            if (students.length === 0) {
                setError("No valid student data found. CSV: regno,name or JSON array with regno/registerNumber, name");
                setLoading(false);
                return;
            }
            doImport(students);
            setImportText("");
        } catch (err) {
            setError(err.message || "Import failed");
        } finally {
            setLoading(false);
        }
    };

    const examData = activeExamCode ? allExamData[activeExamCode] : null;

    const getBadgeColor = (type) => {
        switch (type) {
            case "cbcss":
                return "bg-blue-100 text-blue-700 border-blue-200";
            case "cucbcss":
                return "bg-purple-100 text-purple-700 border-purple-200";
            case "fyugp":
                return "bg-emerald-100 text-emerald-700 border-emerald-200";
            default:
                return "bg-gray-100 text-gray-700 border-gray-200";
        }
    };

    const handleClearData = () => {
        if (window.confirm("Are you sure you want to clear all uploaded data? This action cannot be undone.")) {
            localStorage.removeItem("adminComp_examData");
            setAllExamData({});
            setActiveExamCode(null);
        }
    };

    return (
        <div className="space-y-6 p-4 sm:p-6 lg:p-8 pb-20">

            {/* ===== HEADER ===== */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                    <h1 className="text-gray-800 tracking-tight text-sm sm:text-base md:text-[15px] lg:text-[14px] font-bold">
                        Exam Data Import
                    </h1>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] sm:text-xs md:text-[11px] lg:text-[10px]">
                        Import student lists via CSV or JSON (no backend)
                    </p>
                </div>

                {Object.keys(allExamData).length > 0 && (
                    <button
                        onClick={handleClearData}
                        className="bg-rose-50 text-rose-600 px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-rose-100 transition-all border border-rose-100"
                    >
                        Clear All Data
                    </button>
                )}
            </div>

            {/* ===== EXAM CARDS ===== */}
            {!activeExamCode && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Object.values(allExamData).map((exam) => (
                        <button
                            key={exam.examType}
                            onClick={() => setActiveExamCode(exam.examType)}
                            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-left"
                        >
                            <span
                                className={`text-[9px] sm:text-[10px] md:text-[11px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border mb-3 inline-block ${getBadgeColor(
                                    exam.examType
                                )}`}
                            >
                                {exam.examTypeLabel}
                            </span>

                            <h3 className="font-black text-gray-800 text-[11px] sm:text-base md:text-[15px] lg:text-[14px]">
                                {exam.collegeName}
                            </h3>

                            <p className="text-[9px] sm:text-sm md:text-[12px] lg:text-[11px] text-gray-400 mt-2 italic">
                                {exam.examName}
                            </p>
                        </button>
                    ))}
                </div>
            )}

            {/* ===== ACTIVE EXAM TABLE ===== */}
            {examData && (
                <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">

                    <div className="px-6 py-4 border-b bg-gray-50/50">
                        <h3 className="font-black text-gray-800 text-[11px] sm:text-base md:text-[15px] lg:text-[14px]">
                            {examData.collegeName}
                        </h3>
                        <p className="text-[9px] sm:text-sm md:text-[12px] lg:text-[11px] text-gray-400 italic">
                            {examData.examName}
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px]">

                            <thead className="bg-[#f8fafc] border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-4 text-start font-bold text-slate-400 uppercase tracking-widest text-[10px]">#</th>
                                    <th className="px-6 py-4 text-start font-bold text-slate-400 uppercase tracking-widest text-[10px]">Register No</th>
                                    <th className="px-6 py-4 text-start font-bold text-slate-400 uppercase tracking-widest text-[10px]">Full Name</th>
                                    <th className="px-6 py-4 text-start font-bold text-slate-400 uppercase tracking-widest text-[10px]">Academic Year</th>
                                    <th className="px-6 py-4 text-start font-bold text-slate-400 uppercase tracking-widest text-[10px]">Department</th>
                                    <th className="px-6 py-4 text-start font-bold text-slate-400 uppercase tracking-widest text-[10px]">Subject / Paper</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-50">
                                {examData.students.map((student, idx) => {
                                    const parsed = parseRegNo(student.registerNumber);
                                    return (
                                        <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                                            <td className="px-6 py-4 text-slate-400 font-bold tabular-nums text-xs">
                                                {String(idx + 1).padStart(2, '0')}
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="font-mono font-bold text-sm text-slate-900 bg-slate-100 px-2 py-1 rounded-lg inline-block border border-slate-200">
                                                    {student.registerNumber}
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="font-bold text-sm text-slate-900 uppercase">{student.name}</div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                                                    <span className="text-xs font-bold text-slate-600">{parsed.academicYear}</span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                                    <span className="text-xs font-bold text-slate-600">{parsed.departmentName}</span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="text-[11px] font-medium text-slate-500 italic max-w-[200px] truncate" title={student.paper}>
                                                    {student.paper || "—"}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>

                        </table>
                    </div>

                    {/* ===== SEATING SHORTCUT ===== */}
                    <div className="px-6 py-4 bg-gray-50 border-t flex justify-end">
                        <Link
                            to="/dashboard/seating"
                            state={{ examData }}
                            className="flex items-center gap-2 text-blue-600"
                        >
                            <FaChair />
                            <span className="font-black text-[9px] sm:text-xs md:text-[12px] uppercase tracking-widest">
                                Setup Seating Arrangement →
                            </span>
                        </Link>
                    </div>
                </div>
            )}

            {/* ===== IMPORT BOX ===== */}
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-6">
                <h4 className="font-black text-gray-800 mb-3 text-[11px] sm:text-base md:text-[15px] lg:text-[14px] flex items-center gap-2">
                    <HiOutlineDocumentText className="text-blue-500" />
                    Import Student List
                </h4>
                <p className="text-gray-500 text-[9px] sm:text-xs mb-4">
                    Upload Nominal Roll PDF, or paste CSV/JSON. No backend required.
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                    <button
                        type="button"
                        onClick={() => setImportMode("pdf")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 ${importMode === "pdf" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}
                    >
                        <HiOutlinePhotograph /> PDF
                    </button>
                    <button
                        type="button"
                        onClick={() => setImportMode("csv")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold ${importMode === "csv" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}
                    >
                        CSV
                    </button>
                    <button
                        type="button"
                        onClick={() => setImportMode("json")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold ${importMode === "json" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}
                    >
                        JSON
                    </button>
                </div>

                {/* PDF Upload */}
                {importMode === "pdf" && (
                    <div className="mb-4">
                        <label
                            className={`block h-28 border-2 border-dashed rounded-xl cursor-pointer transition-colors flex flex-col items-center justify-center p-4 ${
                                isDragging
                                    ? "border-blue-500 bg-blue-50"
                                    : "border-gray-200 hover:border-blue-400 hover:bg-blue-50/30"
                            }`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                        >
                            <input
                                ref={pdfInputRef}
                                type="file"
                                accept=".pdf,application/pdf"
                                className="hidden"
                                onChange={(e) => setFileFromInput(e.target.files?.[0] || null)}
                            />
                            <HiOutlinePhotograph className="text-gray-400 text-2xl mb-1" />
                            <span className="text-sm font-medium text-gray-600">
                                {pdfFile ? pdfFile.name : "Drop Nominal Roll PDF or click to browse"}
                            </span>
                            <span className="text-xs text-gray-400 mt-0.5">Supports NOMINAL ROLL format</span>
                        </label>
                        <button
                            type="button"
                            onClick={handlePdfUpload}
                            disabled={!pdfFile || loading}
                            className="w-full mt-3 py-3 rounded-xl font-bold text-xs text-white bg-blue-600 disabled:bg-gray-300 hover:bg-blue-700 transition"
                        >
                            {loading ? "Parsing PDF..." : "Upload & Convert to JSON"}
                        </button>
                    </div>
                )}

                {/* CSV / JSON */}
                {importMode !== "pdf" && (
                <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <input
                        type="text"
                        placeholder="College name"
                        value={importMeta.collegeName}
                        onChange={(e) => setImportMeta((p) => ({ ...p, collegeName: e.target.value }))}
                        className="px-3 py-2 border rounded-lg text-sm"
                    />
                    <input
                        type="text"
                        placeholder="Exam name"
                        value={importMeta.examName}
                        onChange={(e) => setImportMeta((p) => ({ ...p, examName: e.target.value }))}
                        className="px-3 py-2 border rounded-lg text-sm"
                    />
                    <input
                        type="text"
                        placeholder="Scheme (CBCSS, etc)"
                        value={importMeta.scheme}
                        onChange={(e) => setImportMeta((p) => ({ ...p, scheme: e.target.value }))}
                        className="px-3 py-2 border rounded-lg text-sm"
                    />
                    <input
                        type="text"
                        placeholder="Paper / Subject"
                        value={importMeta.paper}
                        onChange={(e) => setImportMeta((p) => ({ ...p, paper: e.target.value }))}
                        className="px-3 py-2 border rounded-lg text-sm"
                    />
                    <input
                        type="date"
                        placeholder="Exam date"
                        value={importMeta.examDate}
                        onChange={(e) => setImportMeta((p) => ({ ...p, examDate: e.target.value }))}
                        className="px-3 py-2 border rounded-lg text-sm"
                    />
                    <input
                        type="text"
                        placeholder="Exam time (e.g. 10:00 AM)"
                        value={importMeta.examTime}
                        onChange={(e) => setImportMeta((p) => ({ ...p, examTime: e.target.value }))}
                        className="px-3 py-2 border rounded-lg text-sm"
                    />
                </div>

                <textarea
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                    placeholder={importMode === "csv" ? "regno,name\n22IT101,John Doe\n22IT102,Jane Smith" : '[{"regno":"22IT101","name":"John Doe"},{"registerNumber":"22IT102","name":"Jane Smith"}]'}
                    className="w-full h-32 px-3 py-2 border rounded-xl text-sm font-mono resize-none"
                    rows={5}
                />

                <button
                    onClick={handleImport}
                    disabled={!importText.trim() || loading}
                    className="w-full mt-4 py-3 rounded-xl font-black text-[11px] text-white bg-blue-600 disabled:bg-gray-300 hover:bg-blue-700 transition"
                >
                    {loading ? "Importing..." : "Import Students"}
                </button>
                </>
                )}

                {error && (
                    <div className="mt-3 text-red-600 font-bold flex gap-2 text-[10px] sm:text-xs md:text-[12px]">
                        <HiOutlineExclamationCircle />
                        {error}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminPDFUpload;
