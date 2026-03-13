import React from "react";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaPlus, FaTrash, FaBook } from "react-icons/fa";
import { useDepartments } from "../../hooks/useDepartments";

const ViewDepartments = () => {
  const navigate = useNavigate();
  const { departments, deleteDepartment } = useDepartments();

  const handleAdd = () => navigate("/dashboard/add-department");
  const handleEdit = (dept) =>
    navigate(`/dashboard/edit-department`, { state: { department: dept } });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this department?")) {
      deleteDepartment(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search & Actions Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="text-sm text-slate-500 font-medium">
          Showing <span className="text-slate-900 font-bold">{departments.length}</span> departments
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#163201] text-white rounded-xl hover:bg-[#1a4d14] transition-all shadow-lg shadow-[#163201]/20 text-sm font-bold active:scale-95 w-full sm:w-auto justify-center"
        >
          <FaPlus size={14} />
          New Department
        </button>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">#</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Preview</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Department Details</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Programs</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {departments.length > 0 ? (
                departments.map((dept, index) => (
                  <tr key={dept.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4 text-xs font-bold text-slate-400 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-14 h-10 rounded-lg overflow-hidden border border-slate-100 bg-slate-50 relative group-hover:shadow-md transition-all">
                        {dept.image ? (
                          <img src={dept.image} alt={dept.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[10px] font-bold text-slate-300">N/A</div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-bold text-slate-900 group-hover:text-[#163201] transition-colors">{dept.name}</div>
                        <div className="text-[11px] text-slate-500 font-medium mt-0.5 flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                          {dept.buildingLocation || "Main Campus"}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {dept.programs.slice(0, 3).map((program, i) => (
                          <span key={i} className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md text-[10px] font-bold border border-slate-200/50">
                            {program}
                          </span>
                        ))}
                        {dept.programs.length > 3 && (
                          <span className="text-[10px] font-bold text-slate-400 pl-1">+{dept.programs.length - 3} more</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(dept)}
                          className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all active:scale-90"
                          title="Edit"
                        >
                          <FaEdit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(dept.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all active:scale-90"
                          title="Delete"
                        >
                          <FaTrash size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                        <FaBook size={20} />
                      </div>
                      <div className="text-sm font-bold text-slate-400">No departments cataloged yet</div>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ViewDepartments;
