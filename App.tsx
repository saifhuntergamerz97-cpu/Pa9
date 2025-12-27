
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import VideoGen from './components/VideoGen';
import ImageGen from './components/ImageGen';
import VoiceGen from './components/VoiceGen';
import ChatTool from './components/ChatTool';
import { ToolType } from './types';

const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolType>('HOME');

  const renderTool = () => {
    switch (activeTool) {
      case 'HOME': return <Dashboard onSelectTool={setActiveTool} />;
      case 'VIDEO': return <VideoGen />;
      case 'IMAGE': return <ImageGen />;
      case 'VOICE': return <VoiceGen />;
      case 'CHAT': return <ChatTool />;
      default: return <Dashboard onSelectTool={setActiveTool} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeTool={activeTool} onNavigate={setActiveTool} />
      
      <main className="flex-1 ml-20 md:ml-64 transition-all duration-300">
        <div className="p-4 md:p-8 lg:p-12 min-h-screen flex flex-col">
          <div className="flex-1">
            {renderTool()}
          </div>
          
          <footer className="mt-12 pt-8 border-t border-slate-200 text-slate-400 text-xs flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2025 TweakAI.co – Unlimited Intelligence for Everyone</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Terms</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Documentation</a>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default App;
