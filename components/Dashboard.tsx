
import React from 'react';
import { ToolType } from '../types';
import { TOOLS } from '../constants';

interface DashboardProps {
  onSelectTool: (tool: ToolType) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSelectTool }) => {
  return (
    <div className="animate-fadeIn max-w-7xl mx-auto">
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-1 w-12 bg-indigo-600 rounded-full"></span>
          <span className="text-xs font-black text-indigo-600 uppercase tracking-widest">Workspace v2.5</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-none mb-4">
          Elevate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">Vision</span>
        </h1>
        <p className="text-slate-500 text-xl font-medium max-w-2xl">Access professional-grade AI tools for video, images, and voice in one unified platform.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {TOOLS.map((tool) => (
          <div 
            key={tool.id}
            onClick={() => onSelectTool(tool.id)}
            className="group relative bg-white rounded-[32px] p-8 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer overflow-hidden border border-slate-100"
          >
            <div className={`absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br ${tool.gradient} opacity-[0.03] group-hover:opacity-[0.08] rounded-full transition-all duration-500`}></div>
            
            <div className={`w-16 h-16 bg-gradient-to-br ${tool.gradient} rounded-2xl flex items-center justify-center text-white text-3xl mb-8 shadow-xl transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
              <i className={tool.icon}></i>
            </div>
            
            <h3 className="text-2xl font-black text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors">{tool.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-8">{tool.description}</p>
            
            <div className="flex items-center text-slate-900 font-black text-xs uppercase tracking-widest group-hover:text-indigo-600 transition-colors">
              Launch Engine <i className="fa-solid fa-chevron-right ml-2 group-hover:translate-x-1 transition-transform"></i>
            </div>
          </div>
        ))}
      </div>

      <section className="mt-20 bg-slate-900 rounded-[48px] p-10 md:p-16 text-white overflow-hidden relative border border-slate-800 shadow-2xl shadow-indigo-900/10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600 rounded-full blur-[150px] opacity-20 -mr-64 -mt-64 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500 rounded-full blur-[100px] opacity-10 -ml-32 -mb-32"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 bg-white/10 text-white text-[10px] font-black uppercase tracking-widest rounded-full border border-white/10">New Feature</span>
              <span className="text-indigo-400 text-xs font-bold font-mono">Status: LIVE</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">The Veo 3.1 <br/>Video Revolution</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-xl leading-relaxed">Experience our most advanced video model yet. Real cinematic lighting, temporal coherence, and deep semantic understanding for professional results.</p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => onSelectTool('VIDEO')}
                className="px-10 py-5 bg-white text-slate-900 font-black rounded-3xl hover:bg-slate-100 transition-all hover:scale-105 active:scale-95 shadow-xl uppercase tracking-widest text-sm"
              >
                Generate "REAL" Video
              </button>
              <button className="px-10 py-5 bg-white/5 text-white font-black rounded-3xl hover:bg-white/10 transition-all border border-white/10 uppercase tracking-widest text-sm">
                View Showcase
              </button>
            </div>
          </div>
          <div className="w-full lg:w-[450px] aspect-video bg-white/5 rounded-[32px] border border-white/10 p-4 shadow-2xl relative group overflow-hidden">
            <img src="https://picsum.photos/seed/future-ai/800/600" alt="New Feature" className="w-full h-full object-cover rounded-2xl opacity-80 group-hover:scale-110 transition-transform duration-1000" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-slate-900 text-2xl shadow-2xl group-hover:scale-125 transition-transform duration-500">
                <i className="fa-solid fa-play"></i>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
