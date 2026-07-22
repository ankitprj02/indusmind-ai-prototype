import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UploadCloud, 
  MessageSquare, 
  Activity, 
  ShieldCheck, 
  FileText,
  LogOut,
  Settings,
  Bell
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Upload Docs', path: '/dashboard/upload', icon: UploadCloud },
    { name: 'AI Chat', path: '/dashboard/chat', icon: MessageSquare },
    { name: 'Assets', path: '/dashboard/assets', icon: Activity },
    { name: 'Compliance', path: '/dashboard/compliance', icon: ShieldCheck },
    { name: 'Reports', path: '/dashboard/reports', icon: FileText },
  ];

  return (
    <div className="w-64 h-screen bg-industrial-950 text-white flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center gap-3 border-b border-industrial-800">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <Activity size={20} className="text-white" />
        </div>
        <span className="font-bold text-xl tracking-tight">IndusMind AI</span>
      </div>
      
      <div className="flex-1 py-6 flex flex-col gap-2 px-4">
        <p className="text-xs font-semibold text-industrial-400 uppercase tracking-wider mb-2 px-2">Main Menu</p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.name} 
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-primary/10 text-primary border border-primary/20' 
                  : 'text-industrial-300 hover:bg-industrial-800 hover:text-white'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-primary' : ''} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </div>
      
      <div className="p-4 border-t border-industrial-800">
        <Link 
          to="/"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-industrial-300 hover:bg-red-500/10 hover:text-red-400 transition-colors"
        >
          <LogOut size={18} />
          <span className="font-medium">Logout</span>
        </Link>
      </div>
    </div>
  );
};

const Navbar = () => {
  return (
    <div className="h-16 bg-white border-b border-industrial-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center">
        {/* Search or breadcrumbs could go here */}
        <h2 className="text-lg font-semibold text-industrial-800">Phase 2 Prototype</h2>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 text-industrial-400 hover:text-industrial-700 hover:bg-industrial-50 rounded-full transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="p-2 text-industrial-400 hover:text-industrial-700 hover:bg-industrial-50 rounded-full transition-colors">
          <Settings size={20} />
        </button>
        
        <div className="h-8 w-px bg-industrial-200 mx-2"></div>
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold text-industrial-800">Admin User</p>
            <p className="text-xs text-industrial-500">Plant Manager</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-industrial-200 border-2 border-primary/20 overflow-hidden">
            <img src="https://ui-avatars.com/api/?name=Admin+User&background=3b82f6&color=fff" alt="User" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-industrial-50 flex">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
