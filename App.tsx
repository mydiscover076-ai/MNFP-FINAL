
import React, { useState } from 'react';
import { View, Tab } from './types';
import Layout from './components/Layout';
import HomeView from './components/HomeView';
import ShopView from './components/ShopView';
import ChatView from './components/ChatView';
import ProfileView from './components/ProfileView';

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.LOGIN);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);

  // Login View Component
  const renderLogin = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center animate-in fade-in zoom-in duration-700 bg-black">
      <div className="relative group cursor-pointer mb-12">
        <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
        <div className="relative p-8 bg-indigo-600 rounded-[3rem] shadow-2xl shadow-indigo-500/20 rotate-3 group-hover:rotate-6 transition-transform">
          <svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
          </svg>
        </div>
      </div>
      
      <h1 className="text-7xl md:text-8xl font-black tracking-tighter italic mb-2 select-none">MNFP</h1>
      <p className="text-zinc-500 text-[10px] md:text-xs tracking-[0.5em] uppercase font-bold mb-16 select-none">
        Business Ecosystem <span className="text-indigo-500 ml-2">2026</span>
      </p>
      
      <div className="w-full max-w-xs space-y-4">
        <div className="space-y-2 text-left">
          <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 ml-4">Authorized Identity</label>
          <input 
            type="email" 
            placeholder="Email Address" 
            className="w-full bg-zinc-900 border border-zinc-800 p-5 rounded-[2rem] focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all placeholder:text-zinc-700 font-medium"
          />
        </div>
        <div className="space-y-2 text-left">
          <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 ml-4">Access Key</label>
          <input 
            type="password" 
            placeholder="••••••••" 
            className="w-full bg-zinc-900 border border-zinc-800 p-5 rounded-[2rem] focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all placeholder:text-zinc-700 font-medium"
          />
        </div>
        <button 
          onClick={() => setView(View.MAIN)} 
          className="w-full bg-white text-black font-black py-5 rounded-[2rem] hover:bg-zinc-200 active:scale-95 transition-all shadow-xl shadow-white/5 mt-6"
        >
          SIGN IN TO ECOSYSTEM
        </button>
        <p className="text-[9px] text-zinc-600 font-medium pt-4 uppercase tracking-widest">
          Secured by MNFP Global Systems
        </p>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case Tab.HOME: return <HomeView />;
      case Tab.SHOP: return <ShopView />;
      case Tab.CHAT: return <ChatView />;
      case Tab.PROFILE: return <ProfileView />;
      default: return <HomeView />;
    }
  };

  if (view === View.LOGIN) {
    return renderLogin();
  }

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} setView={setView}>
      {renderContent()}
    </Layout>
  );
};

export default App;
