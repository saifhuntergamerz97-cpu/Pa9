
import React from 'react';
import { ToolType } from '../types';
import { TOOLS } from '../constants';

interface SidebarProps {
  activeTool: ToolType;
  onNavigate: (tool: ToolType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTool, onNavigate }) => {
  return (
    <aside className="w-20 md:w-64 bg-slate-900 h-screen fixed left-0 top-0 flex flex-col items-center md:items-stretch py-6 border-r border-slate-800 z-50 transition-all duration-300">
      <div 
        className="px-6 mb-10 flex items-center cursor-pointer group"
        onClick={() => onNavigate('HOME')}
      >
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center mr-0 md:mr-3 group-hover:scale-110 transition-transform shadow-lg shadow-indigo-500/20">
          <i className="fa-solid fa-bolt text-white text-xl"></i>
        </div>
        <span className="hidden md:block font-bold text-xl text-white tracking-tight">TweakAI</span>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        <button
          onClick={() => onNavigate('HOME')}
          className={`w-full flex items-center justify-center md:justify-start px-4 py-3 rounded-xl transition-all ${
            activeTool === 'HOME' 
            ? 'bg-indigo-600/10 text-indigo-400' 
            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <i className="fa-solid fa-house w-6 text-center"></i>
          <span className="hidden md:block ml-3 font-medium">Dashboard</span>
        </button>

        <div className="pt-4 pb-2 px-4 hidden md:block">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Tools</span>
        </div>

        {TOOLS.map((tool) => (
          <button
            key={tool.id}
            onClick={() => onNavigate(tool.id)}
            className={`w-full flex items-center justify-center md:justify-start px-4 py-3 rounded-xl transition-all ${
              activeTool === tool.id 
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <i className={`${tool.icon} w-6 text-center`}></i>
            <span className="hidden md:block ml-3 font-medium">{tool.title}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto px-4">
        <div className="hidden md:block p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 mb-4">
          <p className="text-xs text-slate-400">Pro Plan Active</p>
          <div className="mt-2 h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 w-3/4"></div>
          </div>
          <p className="mt-2 text-[10px] text-slate-500">75% usage remaining</p>
        </div>
        <button className="w-full flex items-center justify-center md:justify-start px-4 py-3 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-all">
          <i className="fa-solid fa-right-from-bracket w-6 text-center"></i>
          <span className="hidden md:block ml-3 font-medium">Log out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
