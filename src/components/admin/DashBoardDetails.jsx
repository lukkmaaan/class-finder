import React, { useState, useEffect } from "react";
import {
  FaUsers,
  FaBook,
  FaCalendarAlt,
  FaClipboardList,
} from "react-icons/fa";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Link } from "react-router-dom";
import { useDepartments } from "../../hooks/useDepartments";
import { useEvents } from "../../hooks/useEvents";


const DashboardDetails = () => {
  const { departments } = useDepartments();
  const { events } = useEvents();
  const [examCount, setExamCount] = useState(0);

  useEffect(() => {
    try {
      const data = localStorage.getItem("adminComp_examData");
      setExamCount(data ? Object.keys(JSON.parse(data)).length : 0);
    } catch {
      setExamCount(0);
    }
  }, []);

  const stats = [
    { 
      label: "Total Departments", 
      value: departments.length, 
      icon: <FaBook />, 
      color: "bg-blue-500", 
      lightColor: "bg-blue-50",
      textColor: "text-blue-600",
      path: "/dashboard/departments"
    },
    { 
      label: "Upcoming Events", 
      value: events.length, 
      icon: <FaCalendarAlt />, 
      color: "bg-emerald-500", 
      lightColor: "bg-emerald-50",
      textColor: "text-emerald-600",
      path: "/dashboard/manage-events"
    },
    { 
      label: "Active Exams", 
      value: examCount, 
      icon: <FaClipboardList />, 
      color: "bg-amber-500", 
      lightColor: "bg-amber-50",
      textColor: "text-amber-600",
      path: "/dashboard/pdf-upload"
    },
    { 
      label: "Registered Users", 
      value: "1.2k", 
      icon: <FaUsers />, 
      color: "bg-violet-500", 
      lightColor: "bg-violet-50",
      textColor: "text-violet-600",
      path: "#"
    },
  ];

  const systemAnalyticsData = [
    { month: "Jan", departments: 2, events: 3 },
    { month: "Feb", departments: 3, events: 5 },
    { month: "Mar", departments: 4, events: 8 },
    { month: "Apr", departments: 5, events: 12 },
    { month: "May", departments: 6, events: 15 },
    { month: "Jun", departments: 7, events: 18 },
    { month: "Jul", departments: 8, events: 22 },
    { month: "Aug", departments: departments.length, events: events.length },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">System Overview</h2>
          <p className="text-slate-500 text-sm mt-1">Monitor your campus resources and activity in real-time.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
            Download Report
          </button>
          <Link 
            to="/dashboard/add-department"
            className="px-4 py-2 bg-[#163201] text-white rounded-xl text-sm font-semibold hover:bg-[#1a4d14] transition-all shadow-lg shadow-[#163201]/20"
          >
            Add Department
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <Link
            key={idx}
            to={stat.path}
            className="group bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-24 h-24 ${stat.lightColor} opacity-20 rounded-bl-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500`}></div>
            
            <div className="flex items-start justify-between relative z-10">
              <div className={`p-3.5 rounded-2xl ${stat.lightColor} ${stat.textColor} shadow-inner`}>
                {React.cloneElement(stat.icon, { size: 20 })}
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded-lg">Live</span>
            </div>
            
            <div className="mt-5 relative z-10">
              <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
              <div className="flex items-baseline gap-2 mt-1">
                <h3 className="text-3xl font-black text-slate-900">{stat.value}</h3>
                <span className="text-xs font-bold text-emerald-500 flex items-center bg-emerald-50 px-1.5 py-0.5 rounded-md">
                   +12%
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 lg:p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">System Growth Analytics</h3>
              <p className="text-sm text-slate-500 mt-1">Projected vs actual growth for current term.</p>
            </div>
            <select className="bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-600 rounded-xl px-3 py-1.5 focus:ring-2 focus:ring-[#163201]/10 outline-none">
              <option>Last 8 Months</option>
              <option>Last Year</option>
            </select>
          </div>

          <div className="min-h-[350px] w-full mt-4 relative">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={systemAnalyticsData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorDepts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fontWeight: 500, fill: "#94a3b8" }}
                  dy={15}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fontWeight: 500, fill: "#94a3b8" }}
                />
                <Tooltip
                  cursor={{ stroke: '#f1f5f9', strokeWidth: 2 }}
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                    padding: "12px",
                  }}
                  itemStyle={{ fontSize: '13px', fontWeight: '700' }}
                  labelStyle={{ fontSize: '11px', color: '#94a3b8', marginBottom: '8px', fontWeight: '600' }}
                />
                <Legend
                  verticalAlign="top"
                  align="right"
                  iconType="circle"
                  wrapperStyle={{
                    fontSize: "12px",
                    fontWeight: "600",
                    paddingBottom: "30px",
                    color: "#64748b"
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="departments"
                  stroke="#3b82f6"
                  strokeWidth={4}
                  dot={{ r: 0 }}
                  activeDot={{ r: 6, strokeWidth: 0, fill: '#3b82f6' }}
                  name="Departments"
                />
                <Line
                  type="monotone"
                  dataKey="events"
                  stroke="#10b981"
                  strokeWidth={4}
                  dot={{ r: 0 }}
                  activeDot={{ r: 6, strokeWidth: 0, fill: '#10b981' }}
                  name="Events"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Insights / Recent Activity */}
        <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#163201] opacity-40 blur-3xl rounded-full -mr-20 -mt-20"></div>
          
          <div className="relative z-10">
            <h3 className="text-xl font-bold tracking-tight">Quick Insights</h3>
            <p className="text-slate-400 text-sm mt-2">Activity highlights from the last 24 hours.</p>
            
            <div className="mt-8 space-y-6">
              {[
                { title: "New Exam Import", time: "2 hours ago", desc: "Batch 2023 schedule added" },
                { title: "Event Updated", time: "5 hours ago", desc: "Tech Fest venue changed to Hall B" },
                { title: "Dept Code Added", time: "Yesterday", desc: "CS Department code updated" },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#163201] mt-2 shadow-[0_0_10px_rgba(22,50,1,0.8)]"></div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-100">{item.title}</h4>
                    <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wider">{item.time}</p>
                    <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 relative z-10 pt-6 border-t border-slate-800">
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">System Health</p>
              <div className="flex items-center gap-3 mt-3">
                <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 w-[98%] shadow-[0_0_10px_rgba(16,185,129,0.3)]"></div>
                </div>
                <span className="text-xs font-bold text-emerald-400">98%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardDetails;
