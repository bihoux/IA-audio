import type { TtsEngineId } from "./audio-cache";

export interface TtsEngineDescriptor {
  id: TtsEngineId;
  label: string;
  shortLabel: string;
  description: string;
  mode: "neural-server" | "browser-speech";
  gatewayModel?: "google/gemini-3.1-flash-tts-preview" | "google/gemini-2.5-flash-tts";
}

export interface NeuralVoiceOption {
  id: "Charon" | "Aoede" | "Kore" | "Fenrir";
  label: string;
  style: string;
}

export const TTS_ENGINES: TtsEngineDescriptor[] = [
  {
    id: "gemini-3.1-flash",
    label: "Voix neuronale · Gemini 3.1 Flash",
    shortLabel: "IA Neuronale",
    description: "Narration universitaire naturelle et expressive, mise en cache par segment.",
    mode: "neural-server",
    gatewayModel: "google/gemini-3.1-flash-tts-preview",
  },
  {
    id: "gemini-2.5-flash",
    label: "Voix neuronale · Gemini 2.5 Flash",
    shortLabel: "IA Rapide",
    description: "Synthèse neuronale économique adaptée aux longues sessions de révision.",
    mode: "neural-server",
    gatewayModel: "google/gemini-2.5-flash-tts",
  },
  {
    id: "web-speech",
    label: "Voix du navigateur (locale)",
    shortLabel: "Navigateur",
    description: "Lecture immédiate sans génération réseau via la synthèse vocale de votre appareil.",
    mode: "browser-speech",
  },
];

export const NEURAL_VOICES: NeuralVoiceOption[] = [
  { id: "Charon", label: "Charon", style: "Voix masculine posée et pédagogue" },
  { id: "Aoede", label: "Aoede", style: "Voix féminine chaleureuse et claire" },
  { id: "Kore", label: "Kore", style: "Voix féminine académique et précise" },
  { id: "Fenrir", label: "Fenrir", style: "Voix masculine grave et structurée" },
];

export function getEngineDescriptor(engineId: TtsEngineId): TtsEngineDescriptor {
  return TTS_ENGINES.find((e) => e.id === engineId) ?? TTS_ENGINES[0]!;
}

export function base64ToBlob(base64: string, mimeType: string): Blob {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

export function pickBestFrenchBrowserVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const frenchVoices = voices.filter((v) => v.lang.toLowerCase().startsWith("fr"));
  if (frenchVoices.length === 0) return null;
  const preferred = frenchVoices.find(
    (v) =>
      v.lang.toLowerCase() === "fr-fr" &&
      /(natural|neural|google|thomas|amelie|audrey|denise|henri)/i.test(v.name),
  );
  if (preferred) return preferred;
  return frenchVoices.find((v) => v.lang.toLowerCase() === "fr-fr") ?? frenchVoices[0] ?? null;
}