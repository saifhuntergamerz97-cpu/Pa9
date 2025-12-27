
import React, { useState, useRef } from 'react';
import { generateSpeech, decodeAudioDataToBuffer } from '../services/geminiService';

const VOICES = [
  { id: 'Kore', name: 'Kore', type: 'Male, Confident' },
  { id: 'Puck', name: 'Puck', type: 'Male, Friendly' },
  { id: 'Charon', name: 'Charon', type: 'Male, Deep' },
  { id: 'Fenrir', name: 'Fenrir', type: 'Male, Gruff' },
  { id: 'Zephyr', name: 'Zephyr', type: 'Female, Gentle' },
];

const VoiceGen: React.FC = () => {
  const [text, setText] = useState('');
  const [selectedVoice, setSelectedVoice] = useState('Kore');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const handleSynthesize = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError('');
    setAudioUrl(null);

    try {
      const audioBytes = await generateSpeech(text, selectedVoice);
      
      // We convert the raw PCM to a downloadable WAV or simply use AudioContext for playback.
      // For simplicity of "Download" feature, we'll create a blob.
      // Note: API returns raw PCM 24khz. We need to wrap it in WAV header or just play via AudioContext.
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      
      const buffer = await decodeAudioDataToBuffer(audioBytes, audioContextRef.current, 24000, 1);
      
      // To enable "Audio Player" and "Download", let's convert Buffer to Wave Blob
      const blob = bufferToWav(buffer);
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
    } catch (err: any) {
      setError(err.message || "Failed to generate voice.");
    } finally {
      setLoading(false);
    }
  };

  // Helper to convert AudioBuffer to WAV blob
  const bufferToWav = (abuffer: AudioBuffer) => {
    const numOfChan = abuffer.numberOfChannels;
    const length = abuffer.length * numOfChan * 2 + 44;
    const buffer = new ArrayBuffer(length);
    const view = new DataView(buffer);
    const channels = [];
    let i;
    let sample;
    let offset = 0;
    let pos = 0;

    const setUint16 = (data: number) => { view.setUint16(pos, data, true); pos += 2; };
    const setUint32 = (data: number) => { view.setUint32(pos, data, true); pos += 4; };

    setUint32(0x46464952); // "RIFF"
    setUint32(length - 8); // file length - 8
    setUint32(0x45564157); // "WAVE"

    setUint32(0x20746d66); // "fmt " chunk
    setUint32(16); // length = 16
    setUint16(1); // PCM (uncompressed)
    setUint16(numOfChan);
    setUint32(abuffer.sampleRate);
    setUint32(abuffer.sampleRate * 2 * numOfChan); // avg. bytes/sec
    setUint16(numOfChan * 2); // block-align
    setUint16(16); // 16-bit (hardcoded)

    setUint32(0x61746164); // "data" - chunk
    setUint32(length - pos - 4); // chunk length

    for (i = 0; i < abuffer.numberOfChannels; i++) channels.push(abuffer.getChannelData(i));

    while (pos < length) {
      for (i = 0; i < numOfChan; i++) {
        sample = Math.max(-1, Math.min(1, channels[i][offset]));
        sample = (sample < 0 ? sample * 0x8000 : sample * 0x7FFF);
        view.setInt16(pos, sample, true);
        pos += 2;
      }
      offset++;
    }

    return new Blob([buffer], { type: "audio/wav" });
  };

  return (
    <div className="max-w-4xl mx-auto animate-fadeIn">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">AI Voice Lab</h2>
        <p className="text-slate-500">Professional studio-grade text-to-speech engine.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <label className="block text-sm font-semibold text-slate-700 mb-4 uppercase tracking-wider">Script Content</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste the text you want the AI to narrate..."
              className="w-full h-64 p-6 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-emerald-500 transition-all text-lg leading-relaxed outline-none"
            ></textarea>
            
            <div className="mt-8 flex items-center justify-between">
              <span className="text-sm text-slate-400 font-medium">{text.length} characters</span>
              <button
                onClick={handleSynthesize}
                disabled={loading || !text.trim()}
                className={`px-8 py-3 rounded-xl font-bold flex items-center shadow-lg transition-all ${
                  loading || !text.trim()
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-600/20 hover:scale-105 active:scale-95'
                }`}
              >
                {loading ? <i className="fa-solid fa-circle-notch fa-spin mr-2"></i> : <i className="fa-solid fa-volume-high mr-2"></i>}
                Generate Speech
              </button>
            </div>
            
            {error && <p className="mt-4 text-red-500 text-sm">{error}</p>}
          </div>

          {audioUrl && (
            <div className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm animate-slideUp flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 text-2xl">
                <i className="fa-solid fa-waveform-lines animate-pulse"></i>
              </div>
              <div className="flex-1 w-full">
                <audio src={audioUrl} controls className="w-full h-10" />
              </div>
              <a 
                href={audioUrl} 
                download="tweak-ai-voice.wav"
                className="p-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors"
                title="Download WAV"
              >
                <i className="fa-solid fa-download"></i>
              </a>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
              <i className="fa-solid fa-user-voice mr-2 text-emerald-500"></i>
              Voice Actor
            </h3>
            <div className="space-y-3">
              {VOICES.map((v) => (
                <div 
                  key={v.id}
                  onClick={() => setSelectedVoice(v.id)}
                  className={`p-4 rounded-2xl cursor-pointer border-2 transition-all ${
                    selectedVoice === v.id 
                    ? 'border-emerald-500 bg-emerald-50/50' 
                    : 'border-transparent bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                      selectedVoice === v.id ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'
                    }`}>
                      {v.name[0]}
                    </div>
                    <div className="ml-3">
                      <p className={`font-bold text-sm ${selectedVoice === v.id ? 'text-emerald-900' : 'text-slate-700'}`}>{v.name}</p>
                      <p className="text-[10px] text-slate-400">{v.type}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-slate-50 rounded-2xl">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Tips</h4>
              <ul className="text-[11px] text-slate-500 space-y-2">
                <li>• Use punctuation to control pacing.</li>
                <li>• Use exclamation marks for emphasis.</li>
                <li>• Avoid extremely long paragraphs for best results.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceGen;
