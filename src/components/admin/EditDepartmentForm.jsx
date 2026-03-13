import React, { useState, useEffect } from "react";
import {
  FaPlus,
  FaTrash,
  FaCheck,
  FaTimes,
  FaCloudUploadAlt,
} from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { useDepartments, BUILDING_OPTIONS } from "../../hooks/useDepartments";

const EditDepartmentForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { updateDepartment, getDepartmentById } = useDepartments();
  const department = location.state?.department || getDepartmentById(location.state?.departmentId);

  const onBack = () => navigate("/dashboard/departments");
  const onUpdate = (departmentData) => {
    updateDepartment(department.id, departmentData);
    navigate("/dashboard/departments");
  };

  const [name, setName] = useState(department?.name || "");
  const initialPrograms = department?.programs || [];
  const [programs, setPrograms] = useState(
    initialPrograms.length > 0 ? [...initialPrograms] : [""]
  );
  const [image, setImage] = useState(department?.image || "");
  const [buildingLocation, setBuildingLocation] = useState(department?.buildingLocation || "Main");

  useEffect(() => {
    if (department) {
      setName(department.name || "");
      const deptPrograms = department.programs || [];
      setPrograms(deptPrograms.length > 0 ? [...deptPrograms] : [""]);
      setImage(department.image || "");
      setBuildingLocation(department.buildingLocation || "Main");
    }
  }, [department]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  const addProgram = () => setPrograms([...programs, ""]);
  const removeProgram = (i) =>
    setPrograms(programs.filter((_, index) => index !== i));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Please enter a department name");
      return;
    }

    onUpdate({
      id: department.id,
      name: name.trim(),
      programs: programs.filter((p) => p.trim() !== ""),
      image,
      buildingLocation,
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl lg:text-[22px] font-black text-gray-800 tracking-tight">
            Edit Department
          </h1>
          <p className="text-xs sm:text-sm lg:text-[12px] text-gray-400 font-bold uppercase tracking-widest">
            Update existing mission details
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 sm:p-10 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-8"
      >
        <div className="space-y-6">

          {/* Department Name */}
          <div className="space-y-2">
            <label className="text-xs sm:text-sm lg:text-[12px] font-black text-gray-400 uppercase tracking-widest ml-1">
              Department Name
            </label>
            <input
              className="w-full p-4 bg-gray-50 border-none rounded-2xl text-sm sm:text-base lg:text-[14px] font-bold text-gray-800 placeholder:text-gray-300 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
              placeholder="e.g. Computer Science & Engineering"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Building Location */}
          <div className="space-y-2">
            <label className="text-xs sm:text-sm lg:text-[12px] font-black text-gray-400 uppercase tracking-widest ml-1">
              Building Location
            </label>
            <select
              value={buildingLocation}
              onChange={(e) => setBuildingLocation(e.target.value)}
              className="w-full p-4 bg-gray-50 border-none rounded-2xl text-sm sm:text-base lg:text-[14px] font-bold text-gray-800 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
            >
              {BUILDING_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Programs */}
          <div className="space-y-3">
            <div className="flex items-center justify-between ml-1">
              <label className="text-xs sm:text-sm lg:text-[12px] font-black text-gray-400 uppercase tracking-widest">
                Academic Programs
              </label>
              <button
                type="button"
                onClick={addProgram}
                className="text-xs sm:text-sm lg:text-[12px] font-black uppercase tracking-widest text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-1.5"
              >
                <FaPlus className="text-xs" />
                Add New
              </button>
            </div>

            <div className="space-y-2">
              {programs.map((p, i) => (
                <div key={i} className="flex items-center gap-2 group">
                  <input
                    className="flex-1 p-3.5 bg-gray-50 border-none rounded-xl text-sm sm:text-base lg:text-[14px] font-bold text-gray-700 placeholder:text-gray-300 focus:ring-2 focus:ring-blue-500/10 transition-all outline-none"
                    placeholder={`Program #${i + 1}`}
                    value={p}
                    onChange={(e) => {
                      const copy = [...programs];
                      copy[i] = e.target.value;
                      setPrograms(copy);
                    }}
                    required={i === 0}
                  />
                  {programs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeProgram(i)}
                      className="p-3 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all active:scale-90"
                    >
                      <FaTimes className="text-sm" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <label className="text-xs sm:text-sm lg:text-[12px] font-black text-gray-400 uppercase tracking-widest ml-1">
              Logo / Banner Image
            </label>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <input
                type="file"
                id="edit-dept-image"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
              <label
                htmlFor="edit-dept-image"
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 py-4 bg-blue-50/50 border-2 border-dashed border-blue-100 rounded-2xl text-sm sm:text-base lg:text-[13px] font-black text-blue-500 uppercase tracking-widest cursor-pointer hover:bg-blue-50 transition-all"
              >
                <FaCloudUploadAlt className="text-lg" />
                Change Selection
              </label>

              {image && (
                <div className="relative group w-20 h-16 sm:w-24 sm:h-18 rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                  <img src={image} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setImage("")}
                    className="absolute inset-0 bg-rose-600/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <FaTrash className="text-sm" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-50">
          <button
            type="submit"
            className="flex-1 flex items-center justify-center gap-2 bg-gray-900 text-white px-6 py-4 rounded-2xl text-sm sm:text-base lg:text-[14px] font-black uppercase tracking-widest hover:bg-black transition-all active:scale-[0.98] shadow-xl shadow-gray-200"
          >
            <FaCheck />
            Update Department
          </button>
          <button
            type="button"
            onClick={onBack}
            className="flex-1 sm:flex-none px-8 py-4 bg-white text-gray-400 hover:text-gray-800 rounded-2xl text-sm sm:text-base lg:text-[14px] font-black uppercase tracking-widest transition-all text-center"
          >
            Back to List
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditDepartmentForm;
