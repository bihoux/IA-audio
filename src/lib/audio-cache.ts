const DB_NAME = "city-univ-m1-ia-audio-cache";
const STORE_NAME = "segments";
const DB_VERSION = 1;
const PROGRESS_STORAGE_KEY = "city-univ-m1-ia-progress-v1";

export type PlaybackSpeed = 0.75 | 0.9 | 1 | 1.1 | 1.25;
export const PLAYBACK_SPEEDS: PlaybackSpeed[] = [0.75, 0.9, 1, 1.1, 1.25];

export type TtsEngineId = "gemini-3.1-flash" | "gemini-2.5-flash" | "web-speech";

export interface SavedPlaybackState {
  trackId: string;
  segmentIndex: number;
  offsetSec: number;
  speed: PlaybackSpeed;
  engineId: TtsEngineId;
  voiceId: string;
  completedTrackIds: string[];
  updatedAt: number;
}

export const DEFAULT_PLAYBACK_STATE: SavedPlaybackState = {
  trackId: "avant-propos",
  segmentIndex: 0,
  offsetSec: 0,
  speed: 1,
  engineId: "gemini-3.1-flash",
  voiceId: "Charon",
  completedTrackIds: [],
  updatedAt: 0,
};

export function makeSegmentCacheKey(
  trackId: string,
  segmentIndex: number,
  engineId: TtsEngineId,
  voiceId: string,
): string {
  return `${engineId}::${voiceId}::${trackId}::${segmentIndex}`;
}

function openAudioDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB non disponible"));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Erreur d'ouverture IndexedDB"));
  });
}

export async function getCachedSegmentAudio(key: string): Promise<Blob | null> {
  try {
    const db = await openAudioDb();
    return await new Promise<Blob | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve((req.result as Blob | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function putCachedSegmentAudio(key: string, blob: Blob): Promise<void> {
  try {
    const db = await openAudioDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(blob, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Non-fatal if storage quota is full or unavailable
  }
}

export async function listCachedSegmentIndicesForTrack(
  trackId: string,
  engineId: TtsEngineId,
  voiceId: string,
): Promise<Set<number>> {
  const prefix = `${engineId}::${voiceId}::${trackId}::`;
  const indices = new Set<number>();
  try {
    const db = await openAudioDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).getAllKeys();
      req.onsuccess = () => {
        for (const rawKey of req.result) {
          if (typeof rawKey === "string" && rawKey.startsWith(prefix)) {
            const idx = Number(rawKey.slice(prefix.length));
            if (!Number.isNaN(idx)) indices.add(idx);
          }
        }
        resolve();
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Ignore
  }
  return indices;
}

export async function clearCachedTrackAudio(
  trackId: string,
  engineId: TtsEngineId,
  voiceId: string,
): Promise<void> {
  const prefix = `${engineId}::${voiceId}::${trackId}::`;
  try {
    const db = await openAudioDb();
    const keysToDelete: string[] = [];
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).getAllKeys();
      req.onsuccess = () => {
        for (const rawKey of req.result) {
          if (typeof rawKey === "string" && rawKey.startsWith(prefix)) {
            keysToDelete.push(rawKey);
          }
        }
        resolve();
      };
      req.onerror = () => reject(req.error);
    });
    if (keysToDelete.length === 0) return;
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      for (const k of keysToDelete) store.delete(k);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore
  }
}

export function loadPlaybackState(): SavedPlaybackState {
  if (typeof window === "undefined") return DEFAULT_PLAYBACK_STATE;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PLAYBACK_STATE;
    const parsed = JSON.parse(raw) as Partial<SavedPlaybackState>;
    const validSpeed = PLAYBACK_SPEEDS.includes(parsed.speed as PlaybackSpeed)
      ? (parsed.speed as PlaybackSpeed)
      : 1;
    const validEngine: TtsEngineId =
      parsed.engineId === "gemini-3.1-flash" ||
      parsed.engineId === "gemini-2.5-flash" ||
      parsed.engineId === "web-speech"
        ? parsed.engineId
        : "gemini-3.1-flash";
    return {
      trackId: typeof parsed.trackId === "string" ? parsed.trackId : DEFAULT_PLAYBACK_STATE.trackId,
      segmentIndex:
        typeof parsed.segmentIndex === "number" && parsed.segmentIndex >= 0
          ? parsed.segmentIndex
          : 0,
      offsetSec:
        typeof parsed.offsetSec === "number" && parsed.offsetSec >= 0 ? parsed.offsetSec : 0,
      speed: validSpeed,
      engineId: validEngine,
      voiceId: typeof parsed.voiceId === "string" ? parsed.voiceId : DEFAULT_PLAYBACK_STATE.voiceId,
      completedTrackIds: Array.isArray(parsed.completedTrackIds)
        ? parsed.completedTrackIds.filter((id): id is string => typeof id === "string")
        : [],
      updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return DEFAULT_PLAYBACK_STATE;
  }
}

export function savePlaybackState(state: SavedPlaybackState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}