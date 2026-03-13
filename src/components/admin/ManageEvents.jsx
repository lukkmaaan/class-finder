import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash, FaPlus, FaCalendarAlt } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useEvents } from "../../hooks/useEvents";


const ManageEvents = () => {
  const { events, addEvent, updateEvent, deleteEvent } = useEvents();

  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const emptyEvent = {
    name: "",
    date: "",
    venue: "",
    description: "",
    image: null,
  };

  const [formData, setFormData] = useState(emptyEvent);

  const handleChange = (e) => {
    if (e.target.type === "file") {
      const file = e.target.files[0];
      setFormData({ ...formData, [e.target.name]: file });

      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => setImagePreview(reader.result);
        reader.readAsDataURL(file);
      } else {
        setImagePreview(null);
      }
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingEvent) {
        await updateEvent(editingEvent.id, formData);
      } else {
        await addEvent(formData);
      }

      setShowForm(false);
      setEditingEvent(null);
      setFormData(emptyEvent);
      setImagePreview(null);
    } catch (error) {
      console.error('Error saving event:', error);
    }
  };

  return (
    <div className="space-y-8">
      {/* Search & Actions Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="text-sm text-slate-500 font-medium">
          Managing <span className="text-slate-900 font-bold">{events.length}</span> Scheduled Events
        </div>
        {!showForm && (
          <button
            onClick={() => {
              setShowForm(true);
              setEditingEvent(null);
              setFormData(emptyEvent);
              setImagePreview(null);
            }}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#163201] text-white rounded-xl hover:bg-[#1a4d14] transition-all shadow-lg shadow-[#163201]/20 text-sm font-bold active:scale-95 w-full sm:w-auto justify-center"
          >
            <FaPlus size={14} />
            Create Event
          </button>
        )}
      </div>

      {/* FORM MODAL-LIKE (Inline for now but styled) */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-slate-900">
                {editingEvent ? "Update Event Details" : "Schedule New Event"}
              </h2>
              <button 
                onClick={() => setShowForm(false)}
                className="p-2 text-slate-400 hover:text-slate-900 transition-colors"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Event Name</label>
                  <input
                    name="name"
                    className="input"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Annual Tech Symposium"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Venue</label>
                  <input
                    name="venue"
                    className="input"
                    value={formData.venue}
                    onChange={handleChange}
                    placeholder="e.g. Main Auditorium"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Date</label>
                  <input
                    type="date"
                    name="date"
                    className="input"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Featured Image</label>
                  <div className="flex items-center gap-4">
                    <label className="flex-1 border-2 border-dashed border-slate-200 rounded-xl p-3 hover:border-[#163201] hover:bg-slate-50 transition-all cursor-pointer text-center">
                      <input
                        type="file"
                        name="image"
                        accept="image/*"
                        className="hidden"
                        onChange={handleChange}
                      />
                      <span className="text-xs font-semibold text-slate-500">
                        {formData.image ? formData.image.name : "Click to upload image"}
                      </span>
                    </label>

                    {(imagePreview || editingEvent?.img) && (
                      <div className="w-14 h-14 rounded-xl overflow-hidden shadow-sm border border-slate-100 bg-slate-50">
                        <img
                          src={imagePreview || editingEvent?.img}
                          alt="preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Description</label>
                  <textarea
                    name="description"
                    rows="3"
                    className="input min-h-[100px] resize-none"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe the event purpose and details..."
                    required
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-50">
                <button type="submit" className="flex-1 btn-primary">
                  {editingEvent ? "Confirm Updates" : "Publish Event"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-8 py-3 bg-slate-50 text-slate-500 font-bold rounded-xl hover:bg-slate-100 transition-colors"
                >
                  Discard
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TABLE */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">#</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Visual</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider w-1/3">Event Snapshot</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Timing & Venue</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {events.length > 0 ? (
                events.map((event, index) => (
                  <tr key={event.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4 text-xs font-bold text-slate-400 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-16 h-12 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 relative group-hover:shadow-md transition-all">
                        {event.img ? (
                          <img src={event.img} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-200 bg-slate-50">
                             <FaCalendarAlt size={16} />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-bold text-slate-900 group-hover:text-[#163201] transition-colors">{event.title}</div>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed line-clamp-2 max-w-xs">{event.description}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1.5">
                        <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-1 rounded-lg w-fit">
                          {event.date}
                        </span>
                        <span className="text-[11px] font-medium text-slate-500 px-1">{event.venue}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            setEditingEvent(event);
                            setFormData({
                              name: event.title,
                              date: event.date,
                              venue: event.venue,
                              description: event.description,
                              image: null,
                            });
                            setShowForm(true);
                          }}
                          className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all active:scale-90"
                          title="Edit"
                        >
                          <FaEdit size={16} />
                        </button>
                        <button
                          onClick={() => deleteEvent(event.id)}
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
                        <FaCalendarAlt size={20} />
                      </div>
                      <div className="text-sm font-bold text-slate-400">No events currently scheduled</div>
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

export default ManageEvents;
