import React from 'react';
import { 
  Activity, 
  Settings, 
  FileText, 
  MessageSquare, 
  Wrench, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  FileSearch,
  Zap,
  Download
} from 'lucide-react';

export default function AssetDashboard() {
  const machine = {
    name: 'Turbine A-42',
    id: 'TRB-A42',
    status: 'warning',
    health: 78,
    location: 'Zone A - Main Plant',
    lastInspected: '2026-07-15'
  };

  const maintenanceHistory = [
    { id: 1, date: '2026-06-10', task: 'Rotor blade inspection', technician: 'J. Smith', status: 'Completed' },
    { id: 2, date: '2026-03-22', task: 'Bearing lubrication', technician: 'M. Doe', status: 'Completed' },
    { id: 3, date: '2025-12-05', task: 'Annual overhaul', technician: 'Team Alpha', status: 'Completed' },
  ];

  const inspectionReports = [
    { id: 'IR-2026-07', date: '2026-07-15', title: 'Q3 Vibration Analysis', status: 'Flagged' },
    { id: 'IR-2026-04', date: '2026-04-10', title: 'Q2 General Inspection', status: 'Clear' },
    { id: 'IR-2026-01', date: '2026-01-12', title: 'Q1 Electrical Systems', status: 'Clear' },
  ];

  const failures = [
    { id: 1, date: '2026-07-20', issue: 'High bearing temperature detected', severity: 'High', resolved: false },
    { id: 2, date: '2025-11-05', issue: 'Coolant pressure drop', severity: 'Medium', resolved: true },
  ];

  return (
    <div className="space-y-6">
      {/* Header section with machine info and buttons */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-3xl font-bold text-industrial-900">{machine.name}</h1>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
              machine.status === 'warning' ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' : 'bg-green-100 text-green-700'
            }`}>
              <AlertTriangle size={14} /> Needs Attention
            </span>
          </div>
          <p className="text-industrial-500 font-medium flex items-center gap-4">
            <span>ID: {machine.id}</span>
            <span>•</span>
            <span>Location: {machine.location}</span>
          </p>
        </div>
        
        <div className="flex gap-3 w-full lg:w-auto">
          <button className="btn-secondary flex items-center gap-2 flex-1 lg:flex-none justify-center">
            <FileText size={18} /> View Manual
          </button>
          <button className="bg-industrial-900 hover:bg-industrial-800 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2 flex-1 lg:flex-none justify-center">
            <FileSearch size={18} /> Generate RCA
          </button>
          <button className="btn-primary flex items-center gap-2 flex-1 lg:flex-none justify-center">
            <MessageSquare size={18} /> Chat with AI
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Health & Failures */}
        <div className="lg:col-span-1 space-y-6">
          {/* Health Score Card */}
          <div className="bg-white rounded-xl shadow-sm border border-industrial-200 p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="absolute top-0 w-full h-2 bg-yellow-400"></div>
            <h3 className="text-lg font-bold text-industrial-900 mb-6 w-full text-left">Overall Health Score</h3>
            
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#f1f5f9"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#eab308"
                  strokeWidth="3"
                  strokeDasharray={`${machine.health}, 100`}
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-industrial-900">{machine.health}</span>
                <span className="text-xs font-semibold text-industrial-500 uppercase">Fair</span>
              </div>
            </div>
            
            <p className="text-sm text-industrial-600 mt-6">
              Health degraded by 12% in the last 7 days due to elevated bearing temperatures.
            </p>
          </div>

          {/* Failures / Anomalies */}
          <div className="bg-white rounded-xl shadow-sm border border-industrial-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-industrial-900 flex items-center gap-2">
                <Zap className="text-red-500" size={20} /> Failures & Anomalies
              </h3>
            </div>
            
            <div className="space-y-3">
              {failures.map(failure => (
                <div key={failure.id} className={`p-4 rounded-lg border ${failure.resolved ? 'bg-industrial-50 border-industrial-200' : 'bg-red-50 border-red-200'}`}>
                  <div className="flex justify-between items-start mb-1">
                    <h4 className={`font-semibold text-sm ${failure.resolved ? 'text-industrial-700' : 'text-red-900'}`}>{failure.issue}</h4>
                    {!failure.resolved && <span className="bg-red-200 text-red-800 text-[10px] px-2 py-0.5 rounded font-bold uppercase">Active</span>}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-industrial-500 mt-2">
                    <span className="flex items-center gap-1"><Clock size={12} /> {failure.date}</span>
                    <span className="flex items-center gap-1"><AlertTriangle size={12} /> Severity: {failure.severity}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Maintenance & Inspections */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Maintenance History */}
          <div className="bg-white rounded-xl shadow-sm border border-industrial-200 p-0 overflow-hidden">
            <div className="p-6 border-b border-industrial-200 flex justify-between items-center bg-industrial-50/50">
              <h3 className="text-lg font-bold text-industrial-900 flex items-center gap-2">
                <Wrench className="text-primary" size={20} /> Maintenance History
              </h3>
              <button className="text-sm text-primary font-medium hover:underline">Schedule Maintenance</button>
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-industrial-100 text-sm">
                  <th className="p-4 font-semibold text-industrial-500">Date</th>
                  <th className="p-4 font-semibold text-industrial-500">Task Performed</th>
                  <th className="p-4 font-semibold text-industrial-500">Technician</th>
                  <th className="p-4 font-semibold text-industrial-500">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-industrial-100">
                {maintenanceHistory.map(record => (
                  <tr key={record.id} className="hover:bg-industrial-50/50 transition-colors text-sm">
                    <td className="p-4 text-industrial-700 font-medium">{record.date}</td>
                    <td className="p-4 text-industrial-900 font-semibold">{record.task}</td>
                    <td className="p-4 text-industrial-600">{record.technician}</td>
                    <td className="p-4">
                      <span className="flex items-center gap-1 text-green-600 font-medium text-xs bg-green-50 px-2 py-1 rounded w-fit">
                        <CheckCircle size={14} /> {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Inspection Reports */}
          <div className="bg-white rounded-xl shadow-sm border border-industrial-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-industrial-900 flex items-center gap-2">
                <FileSearch className="text-purple-500" size={20} /> AI Inspection Reports
              </h3>
              <span className="text-xs text-industrial-500 font-medium">Last inspected: {machine.lastInspected}</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {inspectionReports.map(report => (
                <div key={report.id} className="border border-industrial-200 rounded-lg p-4 hover:shadow-md transition-shadow group cursor-pointer relative overflow-hidden">
                  {report.status === 'Flagged' && (
                    <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                      <div className="absolute top-2 -right-6 bg-red-500 text-white text-[8px] font-bold uppercase tracking-wider py-1 px-8 transform rotate-45 shadow-sm">
                        Flagged
                      </div>
                    </div>
                  )}
                  <FileText className={`mb-3 ${report.status === 'Flagged' ? 'text-red-500' : 'text-industrial-400'}`} size={24} />
                  <h4 className="font-bold text-industrial-900 text-sm mb-1 group-hover:text-primary transition-colors">{report.title}</h4>
                  <p className="text-xs text-industrial-500 mb-3">{report.id} • {report.date}</p>
                  <button className="flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-dark">
                    <Download size={14} /> Download PDF
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
