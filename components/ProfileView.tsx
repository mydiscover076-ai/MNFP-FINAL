
import React from 'react';
import { Shield, Settings, CreditCard, Award, ChevronRight, LogOut } from 'lucide-react';

const ProfileView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col items-center text-center">
        <div className="relative">
          <div className="w-24 h-24 rounded-[2.5rem] bg-indigo-600 flex items-center justify-center border-4 border-zinc-900 shadow-2xl rotate-6">
            <span className="text-3xl font-black italic -rotate-6">JD</span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 rounded-full border-4 border-zinc-900 flex items-center justify-center">
             <Award size={14} className="text-white" />
          </div>
        </div>
        <h2 className="mt-4 text-2xl font-black italic tracking-tighter">JULIAN DRAKE</h2>
        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em]">Elite Executive Partner</p>
      </div>

      <section className="grid grid-cols-3 gap-3">
        {[
          { label: 'Rank', value: '#42', icon: Shield },
          { label: 'Points', value: '12K', icon: Award },
          { label: 'Courses', value: '18', icon: CreditCard },
        ].map((item, i) => (
          <div key={i} className="glass p-3 rounded-2xl flex flex-col items-center text-center">
            <item.icon size={16} className="text-indigo-400 mb-2" />
            <p className="text-lg font-black tracking-tighter">{item.value}</p>
            <p className="text-[8px] text-zinc-500 font-bold uppercase tracking-widest">{item.label}</p>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        {[
          { label: 'Account Settings', icon: Settings, color: 'text-zinc-400' },
          { label: 'Billing & Payments', icon: CreditCard, color: 'text-zinc-400' },
          { label: 'Ecosystem Security', icon: Shield, color: 'text-zinc-400' },
          { label: 'Sign Out', icon: LogOut, color: 'text-red-500' },
        ].map((item, i) => (
          <button key={i} className="w-full glass p-5 rounded-[2rem] flex items-center justify-between group hover:bg-zinc-800/40 transition-colors">
            <div className="flex items-center gap-4">
              <item.icon size={20} className={item.color} />
              <span className={`text-sm font-bold ${item.color === 'text-red-500' ? 'text-red-500' : 'text-zinc-200'}`}>
                {item.label}
              </span>
            </div>
            <ChevronRight size={18} className="text-zinc-600 group-hover:translate-x-1 transition-transform" />
          </button>
        ))}
      </section>

      <div className="p-8 text-center opacity-20 select-none">
        <h1 className="text-6xl font-black tracking-tighter italic opacity-10">MNFP</h1>
        <p className="text-[8px] font-bold tracking-[1em] uppercase">Vers. 2.5.0-BETA</p>
      </div>
    </div>
  );
};

export default ProfileView;
