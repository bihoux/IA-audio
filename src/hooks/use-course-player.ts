import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import type { CourseTrack } from "../lib/course-parser";
import {
  clearCachedTrackAudio,
  DEFAULT_PLAYBACK_STATE,
  getCachedSegmentAudio,
  listCachedSegmentIndicesForTrack,
  loadPlaybackState,
  makeSegmentCacheKey,
  putCachedSegmentAudio,
  savePlaybackState,
  type PlaybackSpeed,
  type TtsEngineId,
} from "../lib/audio-cache";
import {
  base64ToBlob,
  getEngineDescriptor,
  pickBestFrenchBrowserVoice,
  type NeuralVoiceOption,
} from "../lib/tts-engine";
import { synthesizeSegmentFn } from "../lib/tts.functions";

export interface GenerationState {
  status: "idle" | "running" | "paused" | "error" | "done";
  completed: number;
  total: number;
  error?: string;
  failedSegmentIndex?: number;
}

export function useCoursePlayer(tracks: CourseTrack[]) {
  const synthesize = useServerFn(synthesizeSegmentFn);

  const [hydrated, setHydrated] = useState(false);
  const [trackId, setTrackId] = useState<string>(tracks[0]?.id ?? DEFAULT_PLAYBACK_STATE.trackId);
  const [segmentIndex, setSegmentIndex] = useState(0);
  const [segmentOffsetSec, setSegmentOffsetSec] = useState(0);
  const [segmentDurationSec, setSegmentDurationSec] = useState(0);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);
  const [engineId, setEngineId] = useState<TtsEngineId>("gemini-3.1-flash");
  const [voiceId, setVoiceId] = useState<NeuralVoiceOption["id"]>("Charon");
  const [completedTrackIds, setCompletedTrackIds] = useState<string[]>([]);
  const [resumedFromSaved, setResumedFromSaved] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingSegment, setIsLoadingSegment] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [cachedSegments, setCachedSegments] = useState<Set<number>>(new Set());
  const [generationState, setGenerationState] = useState<GenerationState>({
    status: "idle",
    completed: 0,
    total: 0,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activeObjectUrlRef = useRef<string | null>(null);
  const pauseTimerRef = useRef<number | null>(null);
  const speechTickRef = useRef<number | null>(null);
  const playbackNonceRef = useRef(0);
  const generationAbortRef = useRef(false);
  const prefetchedKeyRef = useRef<string | null>(null);

  const currentTrackIndex = useMemo(() => {
    const idx = tracks.findIndex((t) => t.id === trackId);
    return idx >= 0 ? idx : 0;
  }, [tracks, trackId]);

  const currentTrack = tracks[currentTrackIndex] ?? tracks[0]!;
  const currentEngine = getEngineDescriptor(engineId);

  // Hydrate saved playback position from localStorage
  useEffect(() => {
    const saved = loadPlaybackState();
    const matchedTrack = tracks.find((t) => t.id === saved.trackId);
    if (matchedTrack) {
      setTrackId(matchedTrack.id);
      const safeSeg = Math.min(saved.segmentIndex, Math.max(0, matchedTrack.segments.length - 1));
      setSegmentIndex(safeSeg);
      setSegmentOffsetSec(saved.offsetSec);
      if (saved.updatedAt > 0 && (matchedTrack.id !== tracks[0]?.id || safeSeg > 0)) {
        setResumedFromSaved(true);
      }
    }
    setSpeed(saved.speed);
    setEngineId(saved.engineId);
    if (
      saved.voiceId === "Charon" ||
      saved.voiceId === "Aoede" ||
      saved.voiceId === "Kore" ||
      saved.voiceId === "Fenrir"
    ) {
      setVoiceId(saved.voiceId);
    }
    setCompletedTrackIds(saved.completedTrackIds);
    setHydrated(true);
  }, [tracks]);

  // Persist playback state
  useEffect(() => {
    if (!hydrated) return;
    savePlaybackState({
      trackId: currentTrack.id,
      segmentIndex,
      offsetSec: Math.round(segmentOffsetSec * 10) / 10,
      speed,
      engineId,
      voiceId,
      completedTrackIds,
      updatedAt: Date.now(),
    });
  }, [
    hydrated,
    currentTrack.id,
    segmentIndex,
    segmentOffsetSec,
    speed,
    engineId,
    voiceId,
    completedTrackIds,
  ]);

  // Refresh cached segment indicators for current track/engine/voice
  const refreshCachedSegments = useCallback(async () => {
    if (currentEngine.mode !== "neural-server") {
      setCachedSegments(new Set());
      setGenerationState({ status: "idle", completed: 0, total: currentTrack.segments.length });
      return;
    }
    const cached = await listCachedSegmentIndicesForTrack(currentTrack.id, engineId, voiceId);
    setCachedSegments(cached);
    setGenerationState((prev) => ({
      ...prev,
      status:
        prev.status === "running"
          ? "running"
          : cached.size >= currentTrack.segments.length
            ? "done"
            : prev.status === "error" || prev.status === "paused"
              ? prev.status
              : "idle",
      completed: cached.size,
      total: currentTrack.segments.length,
    }));
  }, [currentTrack.id, currentTrack.segments.length, currentEngine.mode, engineId, voiceId]);

  useEffect(() => {
    void refreshCachedSegments();
  }, [refreshCachedSegments]);

  const clearTimers = useCallback(() => {
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
    if (speechTickRef.current !== null) {
      window.clearInterval(speechTickRef.current);
      speechTickRef.current = null;
    }
  }, []);

  const stopAllOutput = useCallback(() => {
    playbackNonceRef.current += 1;
    clearTimers();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.onended = null;
      audioRef.current.ontimeupdate = null;
      audioRef.current.onloadedmetadata = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setIsLoadingSegment(false);
  }, [clearTimers]);

  useEffect(() => {
    return () => {
      stopAllOutput();
      if (activeObjectUrlRef.current) {
        URL.revokeObjectURL(activeObjectUrlRef.current);
      }
    };
  }, [stopAllOutput]);

  // Keep playbackRate synced on active HTMLAudioElement
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  const ensureNeuralSegmentBlob = useCallback(
    async (
      targetTrack: CourseTrack,
      segIdx: number,
      targetEngineId: TtsEngineId,
      targetVoiceId: NeuralVoiceOption["id"],
    ): Promise<{ blob: Blob } | { error: string }> => {
      const seg = targetTrack.segments[segIdx];
      if (!seg) return { error: "Segment introuvable." };
      const engineDesc = getEngineDescriptor(targetEngineId);
      if (!engineDesc.gatewayModel) {
        return { error: "Moteur neural non sélectionné." };
      }
      const key = makeSegmentCacheKey(targetTrack.id, segIdx, targetEngineId, targetVoiceId);
      const cached = await getCachedSegmentAudio(key);
      if (cached) return { blob: cached };

      const res = await synthesize({
        data: {
          text: seg.spokenText,
          model: engineDesc.gatewayModel,
          voiceName: targetVoiceId,
          segmentKind: seg.kind,
        },
      });
      if (!res.ok) return { error: res.error };
      const blob = base64ToBlob(res.audioBase64, res.mimeType);
      await putCachedSegmentAudio(key, blob);
      setCachedSegments((prev) => {
        const next = new Set(prev);
        next.add(segIdx);
        return next;
      });
      return { blob };
    },
    [synthesize],
  );

  const playSegmentAt = useCallback(
    async (segIdx: number, startOffsetSec = 0) => {
      const seg = currentTrack.segments[segIdx];
      if (!seg) {
        stopAllOutput();
        return;
      }

      stopAllOutput();
      const nonce = playbackNonceRef.current;
      setSegmentIndex(segIdx);
      setSegmentOffsetSec(startOffsetSec);
      setErrorMessage(null);
      setResumedFromSaved(false);

      const advanceToNext = () => {
        if (playbackNonceRef.current !== nonce) return;
        if (segIdx + 1 < currentTrack.segments.length) {
          const delay = Math.max(200, Math.round(seg.pauseAfterMs / speed));
          pauseTimerRef.current = window.setTimeout(() => {
            if (playbackNonceRef.current !== nonce) return;
            void playSegmentAt(segIdx + 1, 0);
          }, delay);
        } else {
          setIsPlaying(false);
          setSegmentOffsetSec(0);
          setCompletedTrackIds((prev) =>
            prev.includes(currentTrack.id) ? prev : [...prev, currentTrack.id],
          );
        }
      };

      if (currentEngine.mode === "browser-speech") {
        if (typeof window === "undefined" || !("speechSynthesis" in window)) {
          setErrorMessage("La synthèse vocale du navigateur n’est pas disponible sur cet appareil.");
          return;
        }
        const synth = window.speechSynthesis;
        const utterance = new SpeechSynthesisUtterance(seg.spokenText);
        utterance.lang = "fr-FR";
        utterance.rate = speed;
        const chosenVoice = pickBestFrenchBrowserVoice(synth.getVoices());
        if (chosenVoice) utterance.voice = chosenVoice;

        const estDur = seg.estimatedDurationSec / speed;
        setSegmentDurationSec(estDur);
        const startedAt = Date.now();

        utterance.onstart = () => {
          if (playbackNonceRef.current !== nonce) return;
          setIsPlaying(true);
          speechTickRef.current = window.setInterval(() => {
            const elapsed = (Date.now() - startedAt) / 1000;
            setSegmentOffsetSec(Math.min(elapsed, estDur));
          }, 250);
        };
        utterance.onend = () => {
          clearTimers();
          advanceToNext();
        };
        utterance.onerror = (ev) => {
          clearTimers();
          if (ev.error === "canceled" || ev.error === "interrupted") return;
          setIsPlaying(false);
          setErrorMessage("Erreur de lecture avec la voix du navigateur.");
        };
        synth.speak(utterance);
        return;
      }

      // Neural server TTS mode
      setIsLoadingSegment(true);
      const result = await ensureNeuralSegmentBlob(currentTrack, segIdx, engineId, voiceId);
      if (playbackNonceRef.current !== nonce) return;
      setIsLoadingSegment(false);

      if ("error" in result) {
        setErrorMessage(result.error);
        setIsPlaying(false);
        return;
      }

      if (!audioRef.current) {
        audioRef.current = new Audio();
      }
      if (activeObjectUrlRef.current) {
        URL.revokeObjectURL(activeObjectUrlRef.current);
      }
      const url = URL.createObjectURL(result.blob);
      activeObjectUrlRef.current = url;

      const audio = audioRef.current;
      audio.src = url;
      audio.playbackRate = speed;
      audio.onloadedmetadata = () => {
        if (playbackNonceRef.current !== nonce) return;
        setSegmentDurationSec(audio.duration || seg.estimatedDurationSec);
        if (startOffsetSec > 0 && startOffsetSec < (audio.duration || 0) - 0.5) {
          audio.currentTime = startOffsetSec;
        }
      };
      audio.ontimeupdate = () => {
        if (playbackNonceRef.current !== nonce) return;
        setSegmentOffsetSec(audio.currentTime);
      };
      audio.onended = () => {
        advanceToNext();
      };

      try {
        await audio.play();
        if (playbackNonceRef.current !== nonce) return;
        setIsPlaying(true);

        // Quietly prefetch the next segment so chapter playback flows seamlessly
        const nextIdx = segIdx + 1;
        if (nextIdx < currentTrack.segments.length) {
          const nextKey = makeSegmentCacheKey(currentTrack.id, nextIdx, engineId, voiceId);
          if (prefetchedKeyRef.current !== nextKey) {
            prefetchedKeyRef.current = nextKey;
            void ensureNeuralSegmentBlob(currentTrack, nextIdx, engineId, voiceId);
          }
        }
      } catch {
        setIsPlaying(false);
        setErrorMessage("Cliquez sur Lecture pour autoriser la lecture audio dans le navigateur.");
      }
    },
    [
      clearTimers,
      currentEngine.mode,
      currentTrack,
      engineId,
      ensureNeuralSegmentBlob,
      speed,
      stopAllOutput,
      voiceId,
    ],
  );

  const togglePlayPause = useCallback(() => {
    if (isPlaying) {
      if (currentEngine.mode === "neural-server" && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        clearTimers();
        setIsPlaying(false);
      } else {
        stopAllOutput();
      }
      return;
    }
    if (
      currentEngine.mode === "neural-server" &&
      audioRef.current &&
      audioRef.current.src &&
      !audioRef.current.ended &&
      audioRef.current.currentTime > 0
    ) {
      audioRef.current.playbackRate = speed;
      void audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => void playSegmentAt(segmentIndex, segmentOffsetSec));
      return;
    }
    void playSegmentAt(segmentIndex, segmentOffsetSec);
  }, [
    clearTimers,
    currentEngine.mode,
    isPlaying,
    playSegmentAt,
    segmentIndex,
    segmentOffsetSec,
    speed,
    stopAllOutput,
  ]);

  const seekRelativeSeconds = useCallback(
    (deltaSec: number) => {
      const curSeg = currentTrack.segments[segmentIndex];
      if (!curSeg) return;
      const dur = segmentDurationSec > 0 ? segmentDurationSec : curSeg.estimatedDurationSec;

      if (currentEngine.mode === "neural-server" && audioRef.current && audioRef.current.src) {
        const target = audioRef.current.currentTime + deltaSec;
        if (target >= 0 && target < dur - 0.3) {
          audioRef.current.currentTime = target;
          setSegmentOffsetSec(target);
          return;
        }
        if (deltaSec < 0) {
          if (audioRef.current.currentTime > 3) {
            audioRef.current.currentTime = 0;
            setSegmentOffsetSec(0);
          } else if (segmentIndex > 0) {
            void playSegmentAt(segmentIndex - 1, 0);
          }
          return;
        }
        if (segmentIndex + 1 < currentTrack.segments.length) {
          void playSegmentAt(segmentIndex + 1, 0);
        }
        return;
      }

      // Web Speech mode: step cleanly by segment
      if (deltaSec < 0) {
        if (segmentOffsetSec > 4) {
          void playSegmentAt(segmentIndex, 0);
        } else if (segmentIndex > 0) {
          void playSegmentAt(segmentIndex - 1, 0);
        }
      } else if (segmentIndex + 1 < currentTrack.segments.length) {
        void playSegmentAt(segmentIndex + 1, 0);
      }
    },
    [
      currentEngine.mode,
      currentTrack.segments,
      playSegmentAt,
      segmentDurationSec,
      segmentIndex,
      segmentOffsetSec,
    ],
  );

  const selectTrack = useCallback(
    (nextTrackId: string, autoPlay = false) => {
      stopAllOutput();
      generationAbortRef.current = true;
      setTrackId(nextTrackId);
      setSegmentIndex(0);
      setSegmentOffsetSec(0);
      setSegmentDurationSec(0);
      setErrorMessage(null);
      setResumedFromSaved(false);
      if (autoPlay) {
        window.setTimeout(() => void playSegmentAt(0, 0), 60);
      }
    },
    [playSegmentAt, stopAllOutput],
  );

  const goToPreviousTrack = useCallback(() => {
    if (currentTrackIndex > 0) {
      const prev = tracks[currentTrackIndex - 1];
      if (prev) selectTrack(prev.id, false);
    }
  }, [currentTrackIndex, selectTrack, tracks]);

  const goToNextTrack = useCallback(() => {
    if (currentTrackIndex + 1 < tracks.length) {
      const next = tracks[currentTrackIndex + 1];
      if (next) selectTrack(next.id, false);
    }
  }, [currentTrackIndex, selectTrack, tracks]);

  const changeEngine = useCallback(
    (nextEngine: TtsEngineId) => {
      stopAllOutput();
      generationAbortRef.current = true;
      setEngineId(nextEngine);
      setErrorMessage(null);
    },
    [stopAllOutput],
  );

  const changeVoice = useCallback(
    (nextVoice: NeuralVoiceOption["id"]) => {
      stopAllOutput();
      generationAbortRef.current = true;
      setVoiceId(nextVoice);
      setErrorMessage(null);
    },
    [stopAllOutput],
  );

  // Batch pre-generate all missing segments for the current chapter (resumable, skips cached)
  const startOrResumeChapterGeneration = useCallback(async () => {
    if (currentEngine.mode !== "neural-server") return;
    generationAbortRef.current = false;
    const existing = await listCachedSegmentIndicesForTrack(currentTrack.id, engineId, voiceId);
    const total = currentTrack.segments.length;
    let completed = existing.size;
    setGenerationState({ status: "running", completed, total });

    for (let i = 0; i < total; i++) {
      if (generationAbortRef.current) {
        setGenerationState({ status: "paused", completed, total });
        return;
      }
      if (existing.has(i)) continue;

      const res = await ensureNeuralSegmentBlob(currentTrack, i, engineId, voiceId);
      if ("error" in res) {
        setGenerationState({
          status: "error",
          completed,
          total,
          error: res.error,
          failedSegmentIndex: i,
        });
        return;
      }
      existing.add(i);
      completed = existing.size;
      setGenerationState({ status: "running", completed, total });
    }

    setGenerationState({ status: "done", completed: total, total });
  }, [currentEngine.mode, currentTrack, engineId, ensureNeuralSegmentBlob, voiceId]);

  const pauseChapterGeneration = useCallback(() => {
    generationAbortRef.current = true;
  }, []);

  const clearCurrentTrackCache = useCallback(async () => {
    generationAbortRef.current = true;
    await clearCachedTrackAudio(currentTrack.id, engineId, voiceId);
    setCachedSegments(new Set());
    setGenerationState({ status: "idle", completed: 0, total: currentTrack.segments.length });
  }, [currentTrack.id, currentTrack.segments.length, engineId, voiceId]);

  // Compute track-level elapsed and total estimated seconds for the progress scrubber
  const { trackElapsedSec, trackTotalSec } = useMemo(() => {
    let elapsed = 0;
    let total = 0;
    for (let i = 0; i < currentTrack.segments.length; i++) {
      const seg = currentTrack.segments[i]!;
      const segEst = seg.estimatedDurationSec / speed;
      total += segEst;
      if (i < segmentIndex) {
        elapsed += segEst;
      } else if (i === segmentIndex) {
        elapsed += Math.min(segmentOffsetSec, segEst);
      }
    }
    return { trackElapsedSec: Math.round(elapsed), trackTotalSec: Math.max(1, Math.round(total)) };
  }, [currentTrack.segments, segmentIndex, segmentOffsetSec, speed]);

  const seekTrackToPercent = useCallback(
    (percent: number) => {
      const clamped = Math.max(0, Math.min(100, percent));
      const targetSec = (clamped / 100) * trackTotalSec;
      let acc = 0;
      for (let i = 0; i < currentTrack.segments.length; i++) {
        const seg = currentTrack.segments[i]!;
        const segDur = seg.estimatedDurationSec / speed;
        if (acc + segDur >= targetSec || i === currentTrack.segments.length - 1) {
          void playSegmentAt(i, 0);
          return;
        }
        acc += segDur;
      }
    },
    [currentTrack.segments, playSegmentAt, speed, trackTotalSec],
  );

  return {
    currentTrack,
    currentTrackIndex,
    segmentIndex,
    segmentOffsetSec,
    isPlaying,
    isLoadingSegment,
    errorMessage,
    resumedFromSaved,
    speed,
    setSpeed,
    engineId,
    changeEngine,
    voiceId,
    changeVoice,
    completedTrackIds,
    cachedSegments,
    generationState,
    trackElapsedSec,
    trackTotalSec,
    togglePlayPause,
    playSegmentAt,
    seekRelativeSeconds,
    seekTrackToPercent,
    selectTrack,
    goToPreviousTrack,
    goToNextTrack,
    startOrResumeChapterGeneration,
    pauseChapterGeneration,
    clearCurrentTrackCache,
  };
}