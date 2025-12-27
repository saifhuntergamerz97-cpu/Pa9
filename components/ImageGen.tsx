
import React, { useState } from 'react';
import { generateImage } from '../services/geminiService';

const ImageGen: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [quality, setQuality] = useState<'1K' | '2K' | '4K'>('1K');
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError('');
    setImageUrl(null);

    try {
      const url = await generateImage(prompt, quality);
      setImageUrl(url);
    } catch (err: any) {
      setError(err.message || "An error occurred during image generation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-fadeIn">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">AI Image Studio</h2>
        <p className="text-slate-500">Transform text into high-fidelity artistic visuals.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <label className="block text-sm font-semibold text-slate-700 mb-2">Detailed Prompt</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A detailed portrait of a fantasy warrior, intricate armor, glowing runes, cinematic lighting, 8k..."
              className="w-full h-48 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none transition-all text-sm outline-none"
            ></textarea>

            <div className="mt-6">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Quality Preset</label>
              <div className="space-y-2">
                {(['1K', '2K', '4K'] as const).map((q) => (
                  <button
                    key={q}
                    onClick={() => setQuality(q)}
                    className={`w-full py-2 px-3 rounded-lg border text-sm font-medium transition-all flex justify-between items-center ${
                      quality === q ? 'bg-purple-600 border-purple-600 text-white' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{q} Resolution</span>
                    {q !== '1K' && <span className="text-[10px] bg-amber-400 text-amber-900 px-1.5 py-0.5 rounded font-bold">PRO</span>}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[10px] text-slate-400 italic">*Pro quality requires dedicated API credits.</p>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className={`w-full mt-8 py-3 rounded-xl font-bold flex items-center justify-center transition-all shadow-lg ${
                loading || !prompt.trim() 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' 
                : 'bg-purple-600 text-white hover:bg-purple-700 shadow-purple-600/20 hover:scale-[1.02]'
              }`}
            >
              {loading ? (
                <><i className="fa-solid fa-spinner fa-spin mr-2"></i> Rendering...</>
              ) : (
                <><i className="fa-solid fa-image mr-2"></i> Create Image</>
              )}
            </button>

            {error && (
              <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg text-xs border border-red-100">
                {error}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm h-full min-h-[500px] flex items-center justify-center relative">
            {imageUrl ? (
              <div className="relative group w-full h-full">
                <img 
                  src={imageUrl} 
                  alt="Generated AI" 
                  className="w-full h-full object-contain rounded-2xl shadow-inner"
                />
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a 
                    href={imageUrl} 
                    download="tweak-ai-image.png"
                    className="p-3 bg-white/90 hover:bg-white text-purple-600 rounded-full shadow-lg transition-all"
                  >
                    <i className="fa-solid fa-download text-xl"></i>
                  </a>
                </div>
              </div>
            ) : loading ? (
              <div className="text-center">
                <div className="relative w-24 h-24 mx-auto mb-6">
                  <div className="absolute inset-0 border-4 border-purple-100 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-purple-600 rounded-full border-t-transparent animate-spin"></div>
                </div>
                <h3 className="text-slate-900 font-bold text-lg">Painting your vision</h3>
                <p className="text-slate-400 text-sm mt-2">This usually takes 5-10 seconds...</p>
              </div>
            ) : (
              <div className="text-center max-w-sm px-8">
                <div className="w-24 h-24 bg-purple-50 rounded-full flex items-center justify-center text-purple-200 text-5xl mb-8 mx-auto">
                  <i className="fa-solid fa-palette"></i>
                </div>
                <h3 className="text-slate-800 font-bold text-xl mb-4">Empty Canvas</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Enter a description on the left to start generating unique digital assets using the latest Gemini Vision models.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageGen;
