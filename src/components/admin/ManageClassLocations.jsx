import { useState } from "react";
import { FaPlus, FaTrash, FaEdit, FaMapMarkerAlt } from "react-icons/fa";
import { useClassLocations } from "../../hooks/useClassLocations";
import { BUILDING_OPTIONS, useDepartments } from "../../hooks/useDepartments";

const YEAR_OPTIONS = ["1st Year", "2nd Year", "3rd Year", "Final Year"];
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

const ManageClassLocations = () => {
  const { departments } = useDepartments();
  const { locations, addLocation, updateLocation, deleteLocation } = useClassLocations();

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    departmentId: "",
    departmentName: "",
    className: "",
    academicYear: "",
    buildingLocation: "",
    room: "",
    seatCapacity: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ room: "", seatCapacity: "" });

  const selectedDepartment = departments.find((department) => department.id === form.departmentId);
  const programmeOptions = getDepartmentProgrammes(selectedDepartment);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.departmentId || !form.className || !form.academicYear || !form.buildingLocation || !form.room.trim()) {
      alert("Please fill all fields");
      return;
    }
    addLocation(form);
    setForm({
      departmentId: "",
      departmentName: "",
      className: "",
      academicYear: "",
      buildingLocation: "",
      room: "",
      seatCapacity: "",
    });
    setShowForm(false);
  };

  const startEdit = (loc) => {
    setEditingId(loc.id);
    setEditForm({ room: loc.room, seatCapacity: loc.seatCapacity ?? "" });
  };

  const saveEdit = () => {
    if (!editForm.room.trim()) {
      alert("Room number is required");
      return;
    }
    updateLocation(editingId, { room: editForm.room.trim(), seatCapacity: editForm.seatCapacity });
    setEditingId(null);
    setEditForm({ room: "", seatCapacity: "" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ room: "", seatCapacity: "" });
  };

  const handleDeptChange = (e) => {
    const id = e.target.value;
    const dept = departments.find((d) => d.id === id);
    setForm((prev) => ({
      ...prev,
      departmentId: id,
      departmentName: dept?.name || "",
      className: "",
      buildingLocation: dept?.buildingLocation || "",
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-gray-800 tracking-tight text-sm sm:text-base md:text-[15px] lg:text-[14px] font-bold flex items-center gap-2">
            <FaMapMarkerAlt className="text-blue-600" />
            Class Locations
          </h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] sm:text-xs md:text-[11px] lg:text-[10px]">
            Map department, programme and year to room numbers
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2.5 rounded-2xl hover:bg-blue-700 transition-all shadow-lg flex items-center gap-2 text-[11px] font-black"
        >
          <FaPlus /> Add Location
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4"
        >
          <h3 className="font-bold text-gray-800 text-sm">Add Programme Location</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Department</label>
              <select
                value={form.departmentId}
                onChange={handleDeptChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                required
              >
                <option value="">Select department</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Programme</label>
              <select
                value={form.className}
                onChange={(e) => setForm((p) => ({ ...p, className: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                required
                disabled={!form.departmentId}
              >
                <option value="">{form.departmentId ? "Select programme" : "Select department first"}</option>
                {programmeOptions.map((programme, index) => (
                  <option key={`${programme}-${index}`} value={programme}>
                    {programme}
                  </option>
                ))}
              </select>
              {form.departmentId && programmeOptions.length === 0 && (
                <p className="mt-1 text-xs text-amber-600">
                  No programmes found for this department yet.
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Year</label>
              <select
                value={form.academicYear}
                onChange={(e) => setForm((p) => ({ ...p, academicYear: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                required
              >
                <option value="">Select year</option>
                {YEAR_OPTIONS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Building Location</label>
              <select
                value={form.buildingLocation}
                onChange={(e) => setForm((p) => ({ ...p, buildingLocation: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                required
              >
                <option value="">Select building location</option>
                {BUILDING_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Room Number</label>
              <input
                type="text"
                value={form.room}
                onChange={(e) => setForm((p) => ({ ...p, room: e.target.value }))}
                placeholder="e.g. A-101"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Seat Capacity</label>
              <input
                type="number"
                min={1}
                value={form.seatCapacity}
                onChange={(e) => setForm((p) => ({ ...p, seatCapacity: e.target.value }))}
                placeholder="e.g. 60"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold">
              Save
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-bold"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[600px]">
            <thead className="bg-gray-50/50 border-b border-gray-100">
              <tr>
                {["#", "Department", "Programme", "Year", "Building", "Room", "Seat Capacity", "Actions"].map((h, i) => (
                  <th
                    key={i}
                    className="px-4 py-4 font-black text-gray-400 uppercase tracking-widest text-[10px] sm:text-[12px]"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {locations.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-gray-400 text-sm">
                    No programme locations yet. Add one to help students find their classrooms.
                  </td>
                </tr>
              ) : (
                locations.map((loc, idx) => (
                  <tr key={loc.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-4 py-3 text-gray-400 font-bold tabular-nums text-sm">{idx + 1}</td>
                    <td className="px-4 py-3 text-gray-800 font-bold text-sm">{loc.departmentName}</td>
                    <td className="px-4 py-3 text-gray-600 text-sm">{loc.className}</td>
                    <td className="px-4 py-3 text-gray-600 text-sm">{loc.academicYear}</td>
                    <td className="px-4 py-3 text-gray-600 text-sm">{loc.buildingLocation || "-"}</td>
                    {editingId === loc.id ? (
                      <>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={editForm.room}
                            onChange={(e) => setEditForm((p) => ({ ...p, room: e.target.value }))}
                            placeholder="Room"
                            className="w-full px-2 py-1.5 border rounded text-sm font-mono"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            min={1}
                            value={editForm.seatCapacity}
                            onChange={(e) => setEditForm((p) => ({ ...p, seatCapacity: e.target.value }))}
                            placeholder="Seats"
                            className="w-full px-2 py-1.5 border rounded text-sm"
                          />
                        </td>
                        <td className="px-4 py-3 flex gap-1">
                          <button
                            type="button"
                            onClick={saveEdit}
                            className="px-2 py-1 text-xs font-bold text-emerald-600 hover:bg-emerald-50 rounded-lg"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={cancelEdit}
                            className="px-2 py-1 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-lg"
                          >
                            Cancel
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="px-4 py-3 text-blue-600 font-mono font-bold text-sm">{loc.room}</td>
                        <td className="px-4 py-3 text-gray-600 text-sm">{loc.seatCapacity || "—"}</td>
                        <td className="px-4 py-3 flex gap-1">
                          <button
                            onClick={() => startEdit(loc)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <FaEdit className="text-sm" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm("Delete this location?")) deleteLocation(loc.id);
                            }}
                            className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <FaTrash className="text-sm" />
                          </button>
                        </td>
                      </>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageClassLocations;
