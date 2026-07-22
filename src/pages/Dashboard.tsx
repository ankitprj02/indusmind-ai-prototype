import React from 'react';
import { 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Settings,
  FileText,
  Shield,
  Wrench,
  Clock
} from 'lucide-react';

export default function Dashboard() {
  const cards = [
    { name: 'Total Assets', value: '1,245', icon: Settings, color: 'text-blue-500', bg: 'bg-blue-100', border: 'border-blue-200' },
    { name: 'Uploaded Docs', value: '3,842', icon: FileText, color: 'text-purple-500', bg: 'bg-purple-100', border: 'border-purple-200' },
    { name: 'Risk Assets', value: '14', icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-100', border: 'border-red-200' },
    { name: 'Compliance', value: '94%', icon: Shield, color: 'text-green-500', bg: 'bg-green-100', border: 'border-green-200' },
    { name: 'Maintenance Due', value: '48', icon: Wrench, color: 'text-yellow-500', bg: 'bg-yellow-100', border: 'border-yellow-200' },
  ];

  const recentActivity = [
    { id: 1, type: 'document', title: 'New manual indexed', desc: 'Turbine_A42_v3.pdf added to knowledge base', time: '10 mins ago' },
    { id: 2, type: 'alert', title: 'Critical Vibration Detected', desc: 'Compressor B exceeded threshold', time: '1 hour ago' },
    { id: 3, type: 'maintenance', title: 'Maintenance Completed', desc: 'Cooling Pump C seal replaced', time: '3 hours ago' },
    { id: 4, type: 'compliance', title: 'Audit Passed', desc: 'Q3 Safety inspection completed successfully', time: '1 day ago' },
    { id: 5, type: 'document', title: 'Compliance doc updated', desc: 'OSHA_Guidelines_2026.pdf ingested', time: '1 day ago' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-industrial-900">Industrial Dashboard</h1>
        <p className="text-industrial-500 mt-1">Real-time asset metrics and knowledge base overview.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.name} className={`bg-white rounded-xl shadow-sm border ${card.border} p-5 hover:shadow-md transition-shadow`}>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs font-semibold text-industrial-500 uppercase tracking-wider">{card.name}</p>
                  <h3 className="text-2xl font-bold text-industrial-900 mt-2">{card.value}</h3>
                </div>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.bg} ${card.color}`}>
                  <Icon size={20} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Charts Section */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-industrial-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-industrial-900">Asset Health Trend</h3>
              <select className="bg-industrial-50 border border-industrial-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
            
            {/* Line Chart Simulation */}
            <div className="h-64 w-full relative flex items-end justify-between px-2 pb-6">
              {/* Y-axis labels */}
              <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-industrial-400 pb-6">
                <span>100%</span>
                <span>80%</span>
                <span>60%</span>
                <span>40%</span>
              </div>
              
              {/* Grid lines */}
              <div className="absolute top-1/4 left-10 right-0 border-t border-dashed border-industrial-200"></div>
              <div className="absolute top-2/4 left-10 right-0 border-t border-dashed border-industrial-200"></div>
              <div className="absolute top-3/4 left-10 right-0 border-t border-dashed border-industrial-200"></div>
              <div className="absolute bottom-6 left-10 right-0 border-t border-solid border-industrial-300"></div>

              {/* Data points & lines */}
              <div className="absolute inset-0 left-10 bottom-6 flex items-end justify-between px-4">
                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                  <path 
                    d="M 10 40 Q 150 80, 250 30 T 450 60 T 650 20 T 800 40" 
                    fill="none" 
                    stroke="#3b82f6" 
                    strokeWidth="3" 
                  />
                  <path 
                    d="M 10 40 Q 150 80, 250 30 T 450 60 T 650 20 T 800 40 L 800 250 L 10 250 Z" 
                    fill="url(#blue-gradient)" 
                    opacity="0.2" 
                  />
                  <defs>
                    <linearGradient id="blue-gradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
                
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                  <div key={day} className="relative z-10 flex flex-col items-center translate-y-6">
                    <span className="text-xs text-industrial-500 font-medium">{day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-industrial-200 p-6">
            <h3 className="text-lg font-bold text-industrial-900 mb-6">Document Vectorization Status</h3>
            <div className="flex gap-4 h-48 items-end pb-2">
              {[
                { label: 'Manuals', value: 85, color: 'bg-blue-500' },
                { label: 'Compliance', value: 60, color: 'bg-green-500' },
                { label: 'Reports', value: 95, color: 'bg-purple-500' },
                { label: 'Schematics', value: 40, color: 'bg-yellow-500' }
              ].map((bar, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="relative w-full bg-industrial-100 rounded-t-lg overflow-hidden flex items-end h-full">
                    <div 
                      className={`w-full ${bar.color} transition-all duration-500 group-hover:opacity-80`} 
                      style={{ height: `${bar.value}%` }}
                    ></div>
                    <div className="absolute top-2 w-full text-center opacity-0 group-hover:opacity-100 transition-opacity font-bold text-xs bg-white/90 py-1">
                      {bar.value}%
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-industrial-600">{bar.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-industrial-200 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-industrial-900">Recent Activity</h3>
            <button className="text-sm text-primary hover:underline font-medium">View All</button>
          </div>
          
          <div className="flex-1 space-y-6 overflow-y-auto pr-2">
            {recentActivity.map((activity, index) => (
              <div key={activity.id} className="relative pl-6">
                {/* Timeline line */}
                {index !== recentActivity.length - 1 && (
                  <div className="absolute left-2 top-6 w-px h-full bg-industrial-200"></div>
                )}
                
                {/* Timeline dot */}
                <div className={`absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-white flex items-center justify-center ${
                  activity.type === 'alert' ? 'bg-red-500' :
                  activity.type === 'maintenance' ? 'bg-yellow-500' :
                  activity.type === 'compliance' ? 'bg-green-500' : 'bg-primary'
                }`}></div>

                <div className="bg-industrial-50/50 rounded-lg p-3 border border-industrial-100 hover:border-industrial-300 transition-colors">
                  <h4 className="text-sm font-bold text-industrial-900">{activity.title}</h4>
                  <p className="text-xs text-industrial-600 mt-1">{activity.desc}</p>
                  <div className="flex items-center gap-1 mt-2 text-[10px] text-industrial-400 font-medium">
                    <Clock size={12} />
                    {activity.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-4 py-2 border-2 border-dashed border-industrial-200 rounded-lg text-sm font-medium text-industrial-500 hover:text-primary hover:border-primary hover:bg-primary/5 transition-all">
            Export Activity Log
          </button>
        </div>
      </div>
    </div>
  );
}
