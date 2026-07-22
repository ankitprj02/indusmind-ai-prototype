import React from 'react';
import { FileText, Download, Filter, Calendar } from 'lucide-react';

export default function Reports() {
  const reports = [
    { id: 'REP-001', name: 'Daily Production Summary', type: 'Production', date: '2026-07-22', size: '2.4 MB' },
    { id: 'REP-002', name: 'Weekly Maintenance Log', type: 'Maintenance', date: '2026-07-18', size: '5.1 MB' },
    { id: 'REP-003', name: 'Energy Consumption Q2', type: 'Energy', date: '2026-07-01', size: '1.2 MB' },
    { id: 'REP-004', name: 'Safety Audit Findings', type: 'Compliance', date: '2026-06-15', size: '3.8 MB' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-industrial-900">Generated Reports</h1>
          <p className="text-industrial-500 mt-1">Access AI-generated analytics, logs, and compliance documents.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <FileText size={18} />
          <span>Generate Custom Report</span>
        </button>
      </div>

      <div className="card">
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1">
            <input type="text" placeholder="Search reports..." className="input-field w-full" />
          </div>
          <button className="btn-secondary flex items-center gap-2">
            <Filter size={18} /> Filter
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <Calendar size={18} /> Date Range
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-industrial-50 border-y border-industrial-200">
                <th className="p-4 font-semibold text-industrial-700">Report Name</th>
                <th className="p-4 font-semibold text-industrial-700">Category</th>
                <th className="p-4 font-semibold text-industrial-700">Generated Date</th>
                <th className="p-4 font-semibold text-industrial-700">Size</th>
                <th className="p-4 font-semibold text-industrial-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-industrial-100">
              {reports.map(report => (
                <tr key={report.id} className="hover:bg-industrial-50/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="text-primary"><FileText size={20} /></div>
                      <div>
                        <p className="font-bold text-industrial-900">{report.name}</p>
                        <p className="text-xs text-industrial-500">{report.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="bg-industrial-100 text-industrial-700 px-2 py-1 rounded text-xs font-semibold">
                      {report.type}
                    </span>
                  </td>
                  <td className="p-4 text-industrial-700">{report.date}</td>
                  <td className="p-4 text-industrial-500 text-sm">{report.size}</td>
                  <td className="p-4">
                    <button className="p-2 text-industrial-500 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                      <Download size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
