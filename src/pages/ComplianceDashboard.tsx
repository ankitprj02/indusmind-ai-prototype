import React from 'react';
import { 
  Shield, 
  ShieldAlert, 
  FileCheck, 
  FileSearch, 
  Calendar, 
  CheckCircle, 
  AlertTriangle,
  FileText
} from 'lucide-react';

export default function ComplianceDashboard() {
  const regulations = [
    { 
      id: 'FACTORY-ACT-1948', 
      name: 'The Factories Act, 1948', 
      status: 'compliant', 
      lastAudit: '2026-05-12', 
      nextAudit: '2027-05-12', 
      score: 98,
      desc: 'Occupational safety, health and welfare of workers at the workplace.'
    },
    { 
      id: 'OISD-STD-114', 
      name: 'OISD (Oil Industry Safety Directorate)', 
      status: 'warning', 
      lastAudit: '2026-02-15', 
      nextAudit: '2026-08-15', 
      score: 82,
      desc: 'Safety in design, operation and maintenance of petroleum installations.'
    },
    { 
      id: 'PESO-RULES', 
      name: 'PESO (Petroleum and Explosives Safety)', 
      status: 'compliant', 
      lastAudit: '2026-06-20', 
      nextAudit: '2027-06-20', 
      score: 95,
      desc: 'Safety regulations for manufacture, storage, and transport of explosives and petroleum.'
    },
  ];

  const inspections = [
    { id: 'INSP-842', authority: 'PESO Official', date: '2026-06-20', type: 'Annual Storage Audit', status: 'Passed' },
    { id: 'INSP-843', authority: 'Internal Safety Team', date: '2026-07-10', type: 'OISD Mock Drill', status: 'Action Required' },
    { id: 'INSP-844', authority: 'State Factory Inspector', date: '2026-09-05', type: 'Factory Act Compliance', status: 'Upcoming' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-industrial-900">Regulatory Compliance</h1>
          <p className="text-industrial-500 mt-1">Monitor adherence to statutory requirements and safety standards.</p>
        </div>
        <button className="bg-industrial-900 hover:bg-industrial-800 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2">
          <FileSearch size={18} /> Generate Audit Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Core Frameworks */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-industrial-200 overflow-hidden">
            <div className="bg-industrial-50 p-5 border-b border-industrial-200">
              <h3 className="text-lg font-bold text-industrial-900 flex items-center gap-2">
                <Shield className="text-primary" size={20} /> Statutory Frameworks
              </h3>
            </div>
            
            <div className="divide-y divide-industrial-100">
              {regulations.map(reg => (
                <div key={reg.id} className="p-6 hover:bg-industrial-50/30 transition-colors">
                  <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                    <div className="flex items-start gap-4">
                      <div className={`mt-1 p-3 rounded-xl flex-shrink-0 ${reg.status === 'compliant' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                        {reg.status === 'compliant' ? <Shield size={24} /> : <ShieldAlert size={24} />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-lg font-bold text-industrial-900">{reg.name}</h4>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            reg.status === 'compliant' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {reg.status === 'compliant' ? 'Compliant' : 'Review Needed'}
                          </span>
                        </div>
                        <p className="text-sm text-industrial-500 mb-4">{reg.desc}</p>
                        
                        <div className="flex flex-wrap gap-4 text-xs font-medium text-industrial-600">
                          <div className="flex items-center gap-1.5 bg-industrial-50 px-2 py-1.5 rounded border border-industrial-100">
                            <FileText size={14} className="text-industrial-400" />
                            Ref: {reg.id}
                          </div>
                          <div className="flex items-center gap-1.5 bg-industrial-50 px-2 py-1.5 rounded border border-industrial-100">
                            <CheckCircle size={14} className="text-green-500" />
                            Last: {reg.lastAudit}
                          </div>
                          <div className="flex items-center gap-1.5 bg-industrial-50 px-2 py-1.5 rounded border border-industrial-100">
                            <Calendar size={14} className="text-primary" />
                            Next: {reg.nextAudit}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end min-w-[100px]">
                      <span className="text-xs font-semibold text-industrial-500 mb-1">AI Audit Score</span>
                      <div className="flex items-end gap-1">
                        <span className={`text-3xl font-bold ${reg.score >= 90 ? 'text-green-500' : 'text-yellow-500'}`}>{reg.score}</span>
                        <span className="text-industrial-400 font-medium mb-1">/100</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Inspections & Status */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl shadow-sm border border-industrial-200 p-5 text-center">
              <span className="text-xs font-bold text-industrial-500 uppercase tracking-wider block mb-2">Open Violations</span>
              <span className="text-3xl font-bold text-industrial-900">3</span>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-industrial-200 p-5 text-center">
              <span className="text-xs font-bold text-industrial-500 uppercase tracking-wider block mb-2">Upcoming Audits</span>
              <span className="text-3xl font-bold text-primary">2</span>
            </div>
          </div>

          {/* Inspection Schedule Table/List */}
          <div className="bg-white rounded-xl shadow-sm border border-industrial-200 overflow-hidden">
            <div className="p-5 border-b border-industrial-200">
              <h3 className="text-base font-bold text-industrial-900 flex items-center gap-2">
                <FileCheck className="text-blue-500" size={18} /> Inspection Status
              </h3>
            </div>
            
            <div className="p-0">
              {inspections.map((insp, idx) => (
                <div key={insp.id} className={`p-4 ${idx !== inspections.length - 1 ? 'border-b border-industrial-100' : ''}`}>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-sm text-industrial-900">{insp.type}</h4>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                      insp.status === 'Passed' ? 'bg-green-100 text-green-700' :
                      insp.status === 'Action Required' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {insp.status}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 text-xs text-industrial-500">
                    <span className="flex items-center gap-1.5"><Shield size={12} className="text-industrial-400" /> {insp.authority}</span>
                    <span className="flex items-center gap-1.5"><Calendar size={12} className="text-industrial-400" /> {insp.date}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 bg-industrial-50 border-t border-industrial-200 text-center">
              <button className="text-sm font-medium text-primary hover:text-primary-dark transition-colors">
                View All Inspections →
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
