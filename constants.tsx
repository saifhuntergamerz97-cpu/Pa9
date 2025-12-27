
import { Tool } from './types';

export const TOOLS: Tool[] = [
  {
    id: 'VIDEO',
    title: 'Veo 3 Video Generator',
    description: 'High-fidelity cinematic video generation powered by Google Veo 3.1.',
    icon: 'fa-solid fa-clapperboard',
    color: 'indigo',
    gradient: 'from-indigo-600 to-blue-700'
  },
  {
    id: 'IMAGE',
    title: 'Pro Image Studio',
    description: 'Create ultra-sharp 4K images with Gemini 3 Pro Vision.',
    icon: 'fa-solid fa-wand-magic-sparkles',
    color: 'purple',
    gradient: 'from-purple-600 to-pink-700'
  },
  {
    id: 'VOICE',
    title: 'Neural Voice Lab',
    description: 'Studio-quality text-to-speech with natural human emotion.',
    icon: 'fa-solid fa-waveform-lines',
    color: 'emerald',
    gradient: 'from-emerald-600 to-teal-700'
  },
  {
    id: 'CHAT',
    title: 'Logic Assistant',
    description: 'Complex reasoning and deep knowledge engine.',
    icon: 'fa-solid fa-microchip',
    color: 'amber',
    gradient: 'from-amber-500 to-orange-600'
  }
];

export const VIDEO_SAMPLES = [
  "A neon-lit cyberpunk street in Tokyo during a heavy rainstorm, cinematic 8k.",
  "Aerial view of a lush tropical island with crystal clear turquoise water.",
  "A majestic dragon soaring through a valley of floating mountains at sunset.",
  "Close up of a robotic eye reflecting a galaxy, high detail macro photography."
];

export const VIDEO_STYLES = [
  { id: 'none', label: 'None', prompt: '' },
  { id: 'cinematic', label: 'Cinematic', prompt: ', cinematic lighting, shallow depth of field, professional grade, 8k' },
  { id: 'anime', label: 'Anime Style', prompt: ', studio ghibli style, hand-drawn, vibrant colors, clean lines' },
  { id: '3d', label: '3D Render', prompt: ', unreal engine 5, octane render, raytracing, highly detailed' },
  { id: 'film', label: '35mm Film', prompt: ', vintage 35mm film grain, nostalgic aesthetic, kodak portra 400' }
];
