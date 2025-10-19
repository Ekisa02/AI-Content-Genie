import { GoogleGenAI, Modality } from "@google/genai";
import { playAudio } from '../utils/audioUtils';
import type { ContentType, Tone } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateContent = async (
  prompt: string,
  contentType: ContentType,
  tone: Tone
): Promise<string> => {
  const fullPrompt = `${contentType.prompt} "${prompt}" ${tone.prompt}`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [{ parts: [{ text: fullPrompt }] }],
    config: {
      temperature: 0.7,
      topP: 0.95,
    },
  });

  return response.text;
};

export const editImage = async (
  prompt: string,
  imageBase64: string,
  mimeType: string
): Promise<string> => {
  const imagePart = {
    inlineData: {
      data: imageBase64,
      mimeType,
    },
  };
  const textPart = { text: prompt };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [imagePart, textPart] },
    config: {
      responseModalities: [Modality.IMAGE],
    },
  });

  const firstPart = response.candidates?.[0]?.content?.parts?.[0];
  if (firstPart && 'inlineData' in firstPart && firstPart.inlineData) {
    return firstPart.inlineData.data;
  } else {
    throw new Error('No image data received from API.');
  }
};

export const generateSpeech = async (text: string) => {
  if (!text) return;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: `Read the following text: ${text}` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (base64Audio) {
    await playAudio(base64Audio);
  } else {
    throw new Error("No audio data received from API.");
  }
};
