
import React, { useState } from 'react';
import { generateVideo } from '../services/geminiService';
import { VIDEO_SAMPLES, VIDEO_STYLES } from '../constants';

const VideoGen: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [selectedStyle, setSelectedStyle] = useState('none');
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError('');
    setVideoUrl(null);
    setStatus('Initializing Veo 3.1 Engine...');

    try {
      const stylePrompt = VIDEO_STYLES.find(s => s.id === selectedStyle)?.prompt || '';
      const finalPrompt = prompt + stylePrompt;
      
      const messages = [
        "Analyzing prompt semantics...",
        "Simulating neural visual field...",
        "Calculating fluid dynamics...",
        "Applying temporal consistency...",
        "Generating cinematic lighting...",
        "Rendering frames in 720p...",
        "Finalizing video encoding..."
      ];
      
      let msgIndex = 0;
      const interval = setInterval(() => {
        setStatus(messages[msgIndex % messages.length]);
        msgIndex++;
      }, 7000);

      const url = await generateVideo(finalPrompt, aspectRatio);
      clearInterval(interval);
      setVideoUrl(url);
    } catch (err: any) {
      setError(err.message || "An error occurred. Check your API key and connection.");
    } finally {
      setLoading(false);
      setStatus('');
    }
  };

  return (
    <div className="max-w-6xl mx-auto animate-fadeIn pb-20">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">Powered by Veo 3.1</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Free AI Video Generator <span className="text-indigo-600 text-xl font-medium ml-1">(REAL)</span></h2>
          </div>
          <p className="text-slate-500 text-lg">Create high-quality cinematic videos from pure imagination.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Control Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-800 mb-3">Cinematic Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your scene in detail..."
                className="w-full h-32 p-4 rounded-2xl bg-slate-50 border-2 border-slate-100 focus:border-indigo-500 focus:bg-white transition-all text-sm outline-none resize-none leading-relaxed"
              ></textarea>
              
              <div className="mt-3 flex flex-wrap gap-2">
                {VIDEO_SAMPLES.map((sample, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setPrompt(sample)}
                    className="text-[10px] bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-500 px-2 py-1 rounded-md transition-colors"
                  >
                    Sample {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-800 mb-3">Visual Style</label>
              <div className="grid grid-cols-2 gap-2">
                {VIDEO_STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={`py-2 px-3 rounded-xl border-2 text-[11px] font-bold transition-all ${
                      selectedStyle === style.id 
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-700' 
                      : 'border-slate-100 bg-white text-slate-600 hover:border-slate-200'
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-bold text-slate-800 mb-3">Aspect Ratio</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setAspectRatio('16:9')}
                  className={`flex-1 py-3 rounded-xl border-2 text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    aspectRatio === '16:9' ? 'bg-slate-900 border-slate-900 text-white shadow-lg' : 'border-slate-100 text-slate-600'
                  }`}
                >
                  <i className="fa-solid fa-desktop"></i> 16:9
                </button>
                <button
                  onClick={() => setAspectRatio('9:16')}
                  className={`flex-1 py-3 rounded-xl border-2 text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    aspectRatio === '9:16' ? 'bg-slate-900 border-slate-900 text-white shadow-lg' : 'border-slate-100 text-slate-600'
                  }`}
                >
                  <i className="fa-solid fa-mobile-screen"></i> 9:16
                </button>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center transition-all shadow-xl ${
                loading || !prompt.trim() 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-600/30 hover:scale-[1.02] active:scale-95'
              }`}
            >
              {loading ? (
                <><i className="fa-solid fa-sync fa-spin mr-3"></i> Rendering...</>
              ) : (
                <><i className="fa-solid fa-play-circle mr-3"></i> Generate Video</>
              )}
            </button>

            {error && (
              <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-2xl text-[11px] leading-relaxed border border-red-100 flex gap-3">
                <i className="fa-solid fa-triangle-exclamation mt-0.5"></i>
                <p>{error}</p>
              </div>
            )}
          </div>
          
          <div className="bg-indigo-600/5 border border-indigo-100 rounded-2xl p-4">
            <h4 className="text-xs font-bold text-indigo-900 mb-2 uppercase tracking-tighter">Pro Tip</h4>
            <p className="text-[11px] text-indigo-700 leading-relaxed">
              For better results, include lighting details (e.g., "golden hour", "neon glow") and camera movements (e.g., "slow dolly zoom").
            </p>
          </div>
        </div>

        {/* Right Preview Section */}
        <div className="lg:col-span-8">
          <div className="bg-slate-950 rounded-[40px] overflow-hidden relative flex items-center justify-center border-[12px] border-slate-900 shadow-2xl h-[600px]">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent pointer-events-none"></div>
            
            {videoUrl ? (
              <video 
                src={videoUrl} 
                controls 
                autoPlay 
                loop 
                className="w-full h-full object-contain"
              />
            ) : loading ? (
              <div className="text-center px-10 relative z-10">
                <div className="relative mb-8">
                  <div className="w-24 h-24 border-[6px] border-indigo-500/10 border-t-indigo-500 rounded-full animate-spin mx-auto"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <i className="fa-solid fa-bolt text-indigo-400 text-2xl animate-pulse"></i>
                  </div>
                </div>
                <h3 className="text-white text-2xl font-black tracking-tight mb-4 uppercase">Directing Scene</h3>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 inline-block border border-white/10">
                  <p className="text-indigo-300 text-sm font-mono tracking-wider">{status}</p>
                </div>
                <p className="text-slate-500 text-xs mt-8 italic">Generation usually takes 60-120 seconds. Please don't refresh.</p>
              </div>
            ) : (
              <div className="text-center p-12 relative z-10">
                <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center text-slate-700 text-5xl mb-10 mx-auto border border-white/5">
                  <i className="fa-solid fa-film"></i>
                </div>
                <h3 className="text-slate-400 font-black text-3xl uppercase tracking-tighter mb-4">Production Ready</h3>
                <p className="text-slate-600 text-sm max-w-sm mx-auto leading-relaxed">Your high-resolution cinematic video will appear in this preview container once generated.</p>
              </div>
            )}
          </div>
          
          {videoUrl && (
            <div className="mt-8 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                  <i className="fa-solid fa-check"></i>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Render Complete</h4>
                  <p className="text-[10px] text-slate-500">720p HD MP4 • Ready for use</p>
                </div>
              </div>
              <a 
                href={videoUrl} 
                download="tweak-ai-cinematic.mp4"
                className="px-8 py-3 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 transition-all text-sm font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20 flex items-center"
              >
                <i className="fa-solid fa-cloud-arrow-down mr-3"></i> Download 
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoGen;
