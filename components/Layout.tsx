
import React from 'react';
import { Search, Bell, Menu } from 'lucide-react';
import { Tab, View } from '../types';
import { NAV_ITEMS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  setView: (view: View) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, setView }) => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30 rotate-3">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
               <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
             </svg>
          </div>
          <div>
            <h1 className="font-black italic text-xl tracking-tighter leading-none">MNFP</h1>
            <p className="text-[8px] text-indigo-400 tracking-widest uppercase font-bold">Official Ecosystem</p>
          </div>
        </div>
        
        <div className="flex gap-5 text-zinc-400">
          <button className="hover:text-white transition-colors"><Search size={22} /></button>
          <button className="hover:text-white transition-colors relative">
            <Bell size={22} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-indigo-500 rounded-full"></span>
          </button>
          <button onClick={() => setView(View.LOGIN)} className="hover:text-white transition-colors"><Menu size={22} /></button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 mt-20 mb-24 px-4 max-w-2xl mx-auto w-full">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-md glass rounded-[2.5rem] flex justify-around items-center p-2 z-50 shadow-2xl shadow-indigo-500/10">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center w-16 h-16 rounded-[2rem] transition-all duration-300 ${
                isActive 
                  ? 'bg-indigo-600 text-white scale-110 shadow-lg shadow-indigo-500/40' 
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Icon size={24} />
              <span className={`text-[10px] mt-1 font-bold uppercase tracking-tight ${isActive ? 'block' : 'hidden'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Layout;
