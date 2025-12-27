
import { GoogleGenAI, Modality, Type } from "@google/genai";

// Removed redundant and conflicting 'aistudio' declaration as it is already defined in the environment.

/**
 * Checks if an API key has been selected and requests one if not.
 * Mitigates race conditions by assuming success after triggering the selection dialog.
 */
export const checkAndRequestApiKey = async () => {
  if (typeof window.aistudio !== 'undefined') {
    const hasKey = await window.aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await window.aistudio.openSelectKey();
    }
    return true;
  }
  return false;
};

/**
 * Decodes a base64 string into a Uint8Array of audio bytes.
 */
export const decodeBase64Audio = (base64: string) => {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
};

/**
 * Decodes raw PCM audio bytes into an AudioBuffer.
 */
export const decodeAudioDataToBuffer = async (
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> => {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
};

/**
 * Generates a video using the Veo model.
 * Polls for completion every 10 seconds.
 */
export const generateVideo = async (prompt: string, aspectRatio: '16:9' | '9:16') => {
  await checkAndRequestApiKey();
  // Always create a new GoogleGenAI instance right before making an API call.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt,
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: aspectRatio
    }
  });

  while (!operation.done) {
    // Increased polling interval to 10 seconds as per guidelines.
    await new Promise(resolve => setTimeout(resolve, 10000));
    try {
      operation = await ai.operations.getVideosOperation({ operation });
    } catch (error: any) {
      if (error.message?.includes("Requested entity was not found")) {
         await window.aistudio.openSelectKey();
         // Restart the operation if it failed due to session loss
         throw new Error("Session expired. Please try again after selecting the key.");
      }
      throw error;
    }
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!downloadLink) throw new Error("Video generation failed.");
  
  const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
  const blob = await videoResponse.blob();
  return URL.createObjectURL(blob);
};

/**
 * Generates an image using Gemini models.
 * Switches to Pro model for 2K/4K and sets imageSize accordingly.
 */
export const generateImage = async (prompt: string, quality: '1K' | '2K' | '4K') => {
  // Pro models require explicit API key selection check.
  if (quality !== '1K') {
    await checkAndRequestApiKey();
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = quality === '1K' ? 'gemini-2.5-flash-image' : 'gemini-3-pro-image-preview';
  
  const response = await ai.models.generateContent({
    model,
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
        // imageSize is only supported for gemini-3-pro-image-preview.
        ...(model === 'gemini-3-pro-image-preview' ? { imageSize: quality } : {})
      }
    }
  });

  let imageUrl = '';
  // Iterate through parts to find the image data.
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }
  return imageUrl;
};

/**
 * Transforms text into spoken audio using the text-to-speech engine.
 */
export const generateSpeech = async (text: string, voice: string = 'Kore') => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: voice },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) throw new Error("Voice generation failed.");
  
  const audioBytes = decodeBase64Audio(base64Audio);
  return audioBytes;
};
