import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
    HiOutlineDocumentDownload,
    HiOutlineExclamationCircle,
    HiOutlineArrowLeft,
} from "react-icons/hi";
import { FaChair, FaEdit } from "react-icons/fa";

const getCleanRegisterNumber = (value) => {
    const raw = (value || "").toString().trim().toUpperCase();
    const match = raw.match(/[A-Z0-9/-]+/);
    return match ? match[0] : raw;
};

const AVAILABLE_ROOMS = [
    "A-101", "A-102", "A-103", "A-104", "A-105",
    "B-201", "B-202", "B-203", "B-204", "B-205",
    "C-301", "C-302", "C-303", "C-304", "C-305",
    "D-401", "D-402", "D-403", "D-404", "D-405"
];

const SeatingArrangement = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const [seatingData, setSeatingData] = useState(() => {
        const saved = localStorage.getItem("seating_batches");
        return saved ? JSON.parse(saved) : [];
    });

    const [examDetails, setExamDetails] = useState(() => {
        const saved = localStorage.getItem("exam_details");
        return saved ? JSON.parse(saved) : null;
    });

    const [loading, setLoading] = useState(true);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedBatch, setSelectedBatch] = useState(null);

    const [editForm, setEditForm] = useState({
        room: "",
        type: "",
        regRange: "",
        regNos: "",
    });

    useEffect(() => {
        localStorage.setItem("seating_batches", JSON.stringify(seatingData));
    }, [seatingData]);

    useEffect(() => {
        if (examDetails) {
            localStorage.setItem("exam_details", JSON.stringify(examDetails));
        }
    }, [examDetails]);

    useEffect(() => {
        if (location.state?.examData) generateSeating(location.state.examData);
        else setLoading(false);
    }, [location.state]);

    const getRangesForStudents = (students) => {
        const groups = {};
        students.forEach((s) => {
            const reg = getCleanRegisterNumber(s.registerNumber);
            if (!reg) return;
            const prefix = reg.substring(0, 7);
            if (!groups[prefix]) groups[prefix] = [];
            groups[prefix].push(reg);
        });

        const ranges = [];
        Object.keys(groups)
            .sort()
            .forEach((prefix) => {
                const regs = groups[prefix].sort();
                if (regs.length === 1) {
                    ranges.push(regs[0]);
                } else if (regs.length <= 5) {
                    // List each reg explicitly so "054 to 079" isn't read as 054–079 inclusive
                    ranges.push(regs.join(", "));
                } else {
                    const first = regs[0];
                    const last = regs[regs.length - 1];
                    const lastSuffix = last.substring(7);
                    ranges.push(`${first} to ${lastSuffix}`);
                }
            });
        return ranges.join("\n");
    };

    const getCondensedList = (students) => {
        const groups = {};
        students.forEach((s) => {
            const reg = getCleanRegisterNumber(s.registerNumber);
            if (!reg) return;
            const prefix = reg.substring(0, 7);
            if (!groups[prefix]) groups[prefix] = [];
            groups[prefix].push(reg.substring(7)); // Store only the roll number
        });

        const sections = [];
        Object.keys(groups)
            .sort()
            .forEach((prefix) => {
                const rolls = groups[prefix].sort();
                const list = [];
                list.push(`${prefix}${rolls[0]}`); // Full first number
                for (let i = 1; i < rolls.length; i++) {
                    list.push(rolls[i]); // Suffixes
                }
                sections.push(list.join(", "));
            });
        return sections.join(", ");
    };

    const generateSeating = (data) => {
        setLoading(true);
        const { students, examName, examDate, examTime, examTypeLabel } = data;
        setExamDetails({ examName, examDate, examTime, examTypeLabel });

        const STUDENTS_PER_ROOM = 30;
        const sortedStudents = [...students].sort((a, b) =>
            getCleanRegisterNumber(a.registerNumber).localeCompare(getCleanRegisterNumber(b.registerNumber))
        );

        const arrangedData = [];
        let currentRoomIndex = 0;

        for (let i = 0; i < sortedStudents.length; i += STUDENTS_PER_ROOM) {
            const chunk = sortedStudents.slice(i, i + STUDENTS_PER_ROOM);
            const roomName =
                AVAILABLE_ROOMS[currentRoomIndex] || `Room-${currentRoomIndex + 1}`;

            arrangedData.push({
                id: currentRoomIndex + 1,
                type: (examTypeLabel || "REG").substring(0, 3).toUpperCase(),
                regRange: getRangesForStudents(chunk),
                regNos: getCondensedList(chunk),
                room: roomName,
                students: chunk,
            });

            currentRoomIndex++;
        }

        setSeatingData(arrangedData);
        setLoading(false);
    };

    const handleEdit = (batch) => {
        setSelectedBatch(batch);
        setEditForm({
            room: batch.room,
            type: batch.type,
            regRange: batch.regRange,
            regNos: batch.regNos,
        });
        setIsEditModalOpen(true);
    };

    const saveUpdate = () => {
        setSeatingData((prev) =>
            prev.map((item) =>
                item.id === selectedBatch.id ? { ...item, ...editForm } : item
            )
        );
        setIsEditModalOpen(false);
    };

    const downloadPDF = () => {
        if (!examDetails || seatingData.length === 0) return;

        const doc = new jsPDF();

        // Title Styling
        doc.setFont("helvetica", "bold");
        doc.setFontSize(16);
        const title = "SEAT ARRANGEMENT - UNIVERSITY EXAMINATION";
        const titleWidth = doc.getTextWidth(title);
        doc.text(title, 105, 20, { align: "center" });
        // Underline title
        doc.setLineWidth(0.5);
        doc.line(105 - titleWidth / 2, 21.5, 105 + titleWidth / 2, 21.5);

        // Date Info
        doc.setFontSize(11);
        doc.setFont("helvetica", "bold");
        
        // Format Date to DD-MM-YYYY
        let formattedDate = examDetails.examDate;
        if (formattedDate.includes("-")) {
            const parts = formattedDate.split("-");
            if (parts[0].length === 4) { // YYYY-MM-DD
                formattedDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
            }
        }

        // Determine FN/AN
        const time = (examDetails.examTime || "").toLowerCase();
        const session = time.includes("pm") ? "AN" : "FN";

        doc.text(`Date of Examination: ${formattedDate}  ${session}`, 15, 35);

        const tableBody = seatingData.map((item, idx) => [
            idx + 1,
            item.type,
            item.room,
            item.regRange,
            item.regNos,
        ]);

        autoTable(doc, {
            startY: 40,
            head: [["SL", "TYPE", "ROOM", "REG NO-RANGE", "REG NOS"]],
            body: tableBody,
            styles: { 
                fontSize: 9, 
                cellPadding: 4, 
                valign: 'middle', 
                lineWidth: 0.1, 
                lineColor: [0, 0, 0],
                textColor: [0, 0, 0],
                font: "helvetica"
            },
            headStyles: { 
                fillColor: [255, 255, 255], 
                textColor: [0, 0, 0], 
                fontStyle: 'bold', 
                halign: 'center',
                lineWidth: 0.1,
                lineColor: [0, 0, 0]
            },
            columnStyles: {
                0: { cellWidth: 10, halign: 'center' },
                1: { cellWidth: 15, halign: 'center' },
                2: { cellWidth: 20, halign: 'center' },
                3: { cellWidth: 60, fontStyle: 'bold' },
                4: { cellWidth: 85 }
            },
            theme: 'grid'
        });

        doc.save(`Seating_Plan_${formattedDate}.pdf`);
    };

    const handleClearArrangement = () => {
        if (window.confirm("Are you sure you want to clear the current seating arrangement?")) {
            localStorage.removeItem("seating_batches");
            localStorage.removeItem("exam_details");
            setSeatingData([]);
            setExamDetails(null);
        }
    };

    return (
        <div className="space-y-6 p-2 sm:p-4 lg:p-6 pb-20">

            {/* ===== HEADER (Same scale as ViewDepartments) ===== */}
            <div className="flex flex-col md:flex-row justify-between gap-4">
                <div>
                    <button
                        onClick={() => navigate(-1)}
                        className="mb-2 flex items-center gap-1 text-gray-400 hover:text-gray-600
            text-[9px] sm:text-xs md:text-[11px] lg:text-[10px]
            font-bold uppercase tracking-widest"
                    >
                        <HiOutlineArrowLeft /> Back
                    </button>

                    <h1 className="text-gray-800 tracking-tight text-sm sm:text-base md:text-[15px] lg:text-[14px] font-bold flex items-center gap-3">
                        <FaChair className="text-blue-600" />
                        Seat Arrangement
                    </h1>
                </div>

                {seatingData.length > 0 && (
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleClearArrangement}
                            className="bg-rose-50 text-rose-600 px-4 py-2.5 rounded-2xl
                            flex items-center gap-2 text-[11px] font-black border border-rose-100 hover:bg-rose-100 transition-all"
                        >
                            <HiOutlineExclamationCircle className="text-lg" />
                            Clear Data
                        </button>
                        <button
                            onClick={downloadPDF}
                            className="bg-gray-900 text-white px-4 py-2.5 rounded-2xl
                            flex items-center gap-2 text-[11px] font-black hover:bg-black transition-all"
                        >
                            <HiOutlineDocumentDownload className="text-lg" />
                            Download PDF
                        </button>
                    </div>
                )}
            </div>

            {/* ===== LOADING / EMPTY ===== */}
            {loading ? (
                <div className="flex flex-col items-center py-20 text-gray-400">
                    <p className="text-[9px] sm:text-xs md:text-[11px] lg:text-[10px] font-bold uppercase tracking-widest">
                        Generating Arrangement...
                    </p>
                </div>
            ) : seatingData.length === 0 ? (
                <div className="flex flex-col items-center py-20">
                    <HiOutlineExclamationCircle className="text-3xl text-gray-300 mb-3" />
                    <p className="text-[11px] sm:text-sm md:text-[13px] text-gray-400 font-bold">
                        No exam data received
                    </p>
                </div>
            ) : (
                <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">

                            {/* ===== TABLE HEAD ===== */}
                            <thead className="bg-gray-50/50 border-b border-gray-100">
                                <tr>
                                    {["SL", "TYPE", "REG RANGE", "REG NOS", "ROOM", "ACTION"].map(
                                        (head, i) => (
                                            <th
                                                key={i}
                                                className="px-6 py-4 font-black text-gray-400 uppercase tracking-widest
                        text-[10px] sm:text-[12px] md:text-[14px]"
                                            >
                                                {head}
                                            </th>
                                        )
                                    )}
                                </tr>
                            </thead>

                            {/* ===== TABLE BODY ===== */}
                            <tbody className="divide-y divide-gray-50">
                                {seatingData.map((item, idx) => (
                                    <tr
                                        key={idx}
                                        className="hover:bg-blue-50/30 transition-colors group"
                                    >
                                        <td className="px-6 py-4 text-gray-400 font-bold tabular-nums
                      text-[10px] sm:text-sm md:text-[13px] lg:text-[12px]">
                                            {idx + 1}
                                        </td>

                                        <td className="px-6 py-4 font-black text-gray-800
                      text-[11px] sm:text-base md:text-[15px] lg:text-[14px]">
                                            {item.type}
                                        </td>

                                        <td className="px-6 py-4 text-blue-600 font-mono font-black
                      text-[11px] sm:text-base md:text-[15px] lg:text-[14px]">
                                            {item.regRange}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600 font-mono
                      text-[9px] sm:text-sm md:text-[12px] lg:text-[11px]">
                                            {item.regNos}
                                        </td>

                                        <td className="px-6 py-4 font-black text-gray-800
                      text-[11px] sm:text-base md:text-[15px] lg:text-[14px]">
                                            {item.room}
                                        </td>

                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="p-2 sm:px-4 sm:py-2 bg-amber-50 text-amber-600 rounded-xl
                        hover:bg-amber-600 hover:text-white transition-all
                        text-[11px] font-black active:scale-95 flex items-center gap-1.5 justify-center"
                                            >
                                                <FaEdit />
                                                <span className="hidden sm:inline  text-[11px]">Edit</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>
                </div>
            )}

            {/* ===== EDIT MODAL ===== */}
            <AnimatePresence>
                {isEditModalOpen && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-xl p-6 w-full max-w-lg"
                        >
                            <h3 className="font-bold text-gray-800 mb-4
                text-[14px] sm:text-base md:text-[15px] lg:text-[14px]">
                                Edit Seating Details
                            </h3>

                            <input
                                value={editForm.room}
                                onChange={(e) =>
                                    setEditForm({ ...editForm, room: e.target.value })
                                }
                                className="w-full mb-3 px-3 py-2 border rounded
                text-[11px] sm:text-base md:text-[15px] lg:text-[14px]"
                            />

                            <textarea
                                value={editForm.regNos}
                                onChange={(e) =>
                                    setEditForm({ ...editForm, regNos: e.target.value })
                                }
                                className="w-full px-3 py-2 border rounded
                text-[9px] sm:text-sm md:text-[12px] lg:text-[11px]"
                            />

                            <div className="flex gap-3 mt-4">
                                <button
                                    onClick={() => setIsEditModalOpen(false)}
                                    className="flex-1 py-2 bg-gray-100 rounded
                  text-[11px] font-black uppercase"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={saveUpdate}
                                    className="flex-1 py-2 bg-blue-600 text-white rounded
                  text-[11px] font-black uppercase"
                                >
                                    Save
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </div>
    );
};

export default SeatingArrangement;
