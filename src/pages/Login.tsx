import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Lock, Mail, ArrowRight } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login for Phase 2 prototype
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-industrial-950 flex flex-col justify-center items-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-10 right-10 w-[30rem] h-[30rem] bg-accent-dark/20 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      </div>

      <div className="w-full max-w-md z-10 p-6">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-primary/30 border border-white/10">
            <Activity size={36} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">IndusMind AI</h1>
          <p className="text-industrial-400 mt-2 text-center">Enterprise Industrial Intelligence Platform</p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl">
          <h2 className="text-xl font-semibold text-white mb-6">Sign in to your account</h2>
          
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-industrial-300 mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail size={18} className="text-industrial-400" />
                </div>
                <input 
                  type="email" 
                  className="w-full bg-industrial-900/50 border border-industrial-700 text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="admin@factory.com"
                  defaultValue="admin@factory.com"
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-industrial-300">Password</label>
                <a href="#" className="text-xs text-primary hover:text-primary-dark transition-colors">Forgot password?</a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock size={18} className="text-industrial-400" />
                </div>
                <input 
                  type="password" 
                  className="w-full bg-industrial-900/50 border border-industrial-700 text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="••••••••"
                  defaultValue="password123"
                />
              </div>
            </div>

            <div className="pt-2">
              <button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary-dark text-white rounded-lg py-3 px-4 font-medium flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/20"
              >
                <span>Access Dashboard</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </form>
          
          <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center text-xs text-industrial-500">
            <span>&copy; 2026 IndusMind AI</span>
            <span>Phase 2 Prototype</span>
          </div>
        </div>
      </div>
    </div>
  );
}
