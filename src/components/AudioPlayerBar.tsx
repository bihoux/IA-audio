import {
  AlertCircle,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { PLAYBACK_SPEEDS, type PlaybackSpeed } from "../lib/audio-cache";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";

interface AudioPlayerBarProps {
  trackShortLabel: string;
  segmentIndex: number;
  totalSegments: number;
  isPlaying: boolean;
  isLoadingSegment: boolean;
  errorMessage: string | null;
  speed: PlaybackSpeed;
  elapsedSec: number;
  totalSec: number;
  hasPreviousTrack: boolean;
  hasNextTrack: boolean;
  onTogglePlayPause: () => void;
  onSeekRelative: (deltaSec: number) => void;
  onSeekPercent: (percent: number) => void;
  onChangeSpeed: (speed: PlaybackSpeed) => void;
  onPreviousTrack: () => void;
  onNextTrack: () => void;
  onRetrySegment: () => void;
}

function formatTime(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function formatSpeedLabel(speed: PlaybackSpeed): string {
  return `${speed.toString().replace(".", ",")}x`;
}

export function AudioPlayerBar({
  trackShortLabel,
  segmentIndex,
  totalSegments,
  isPlaying,
  isLoadingSegment,
  errorMessage,
  speed,
  elapsedSec,
  totalSec,
  hasPreviousTrack,
  hasNextTrack,
  onTogglePlayPause,
  onSeekRelative,
  onSeekPercent,
  onChangeSpeed,
  onPreviousTrack,
  onNextTrack,
  onRetrySegment,
}: AudioPlayerBarProps) {
  const progressPercent = totalSec > 0 ? Math.min(100, Math.round((elapsedSec / totalSec) * 100)) : 0;

  const cycleSpeed = () => {
    const idx = PLAYBACK_SPEEDS.indexOf(speed);
    const next = PLAYBACK_SPEEDS[(idx + 1) % PLAYBACK_SPEEDS.length] ?? 1;
    onChangeSpeed(next);
  };

  return (
    <footer className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-player-bar/95 backdrop-blur-md lg:left-72">
      {errorMessage && (
        <div className="flex items-center justify-between gap-3 border-b border-destructive/20 bg-destructive/10 px-4 py-2 text-xs text-destructive">
          <span className="flex items-center gap-1.5">
            <AlertCircle className="size-3.5 shrink-0" />
            <span>{errorMessage}</span>
          </span>
          <Button variant="outline" size="sm" onClick={onRetrySegment} className="h-6 px-2 text-xs">
            Réessayer
          </Button>
        </div>
      )}

      <div className="mx-auto max-w-3xl px-4 py-3 sm:px-8">
        {/* Progress scrubber */}
        <div className="flex items-center gap-3">
          <span className="w-10 text-right text-[11px] tabular-nums text-muted-foreground">
            {formatTime(elapsedSec)}
          </span>
          <Slider
            value={[progressPercent]}
            max={100}
            step={1}
            aria-label="Progression dans le chapitre"
            onValueChange={(vals) => {
              const next = vals[0];
              if (typeof next === "number") onSeekPercent(next);
            }}
            className="flex-1"
          />
          <span className="w-10 text-[11px] tabular-nums text-muted-foreground">
            {formatTime(totalSec)}
          </span>
        </div>

        {/* Controls row */}
        <div className="mt-2.5 flex items-center justify-between gap-2">
          {/* Track & segment indicator */}
          <div className="hidden min-w-0 flex-1 sm:block">
            <p className="truncate text-xs font-semibold text-foreground">{trackShortLabel}</p>
            <p className="text-[11px] text-muted-foreground">
              Segment {segmentIndex + 1} / {totalSegments}
            </p>
          </div>

          {/* Main transport */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            <Button
              variant="ghost"
              size="icon"
              onClick={onPreviousTrack}
              disabled={!hasPreviousTrack}
              aria-label="Chapitre précédent"
              className="size-8"
            >
              <SkipBack className="size-4" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSeekRelative(-10)}
              aria-label="Reculer de 10 secondes"
              className="h-8 gap-1 px-2 text-xs"
            >
              <RotateCcw className="size-3.5" />
              <span>10s</span>
            </Button>

            <Button
              variant="default"
              size="icon"
              onClick={onTogglePlayPause}
              aria-label={isPlaying ? "Mettre en pause" : "Lancer la lecture"}
              className="size-10 rounded-full"
            >
              {isLoadingSegment ? (
                <Loader2 className="size-4 animate-spin" />
              ) : isPlaying ? (
                <Pause className="size-4" />
              ) : (
                <Play className="size-4 translate-x-0.5" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSeekRelative(10)}
              aria-label="Avancer de 10 secondes"
              className="h-8 gap-1 px-2 text-xs"
            >
              <span>10s</span>
              <RotateCw className="size-3.5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={onNextTrack}
              disabled={!hasNextTrack}
              aria-label="Chapitre suivant"
              className="size-8"
            >
              <SkipForward className="size-4" />
            </Button>
          </div>

          {/* Speed selector */}
          <div className="flex flex-1 items-center justify-end gap-1">
            <div className="hidden items-center gap-0.5 md:flex" role="group" aria-label="Vitesse de lecture">
              {PLAYBACK_SPEEDS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onChangeSpeed(s)}
                  aria-pressed={s === speed}
                  className={`rounded px-1.5 py-1 text-[11px] font-medium tabular-nums transition-colors ${
                    s === speed
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {formatSpeedLabel(s)}
                </button>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={cycleSpeed}
              aria-label="Changer la vitesse de lecture"
              className="h-8 px-2.5 text-xs font-semibold tabular-nums md:hidden"
            >
              {formatSpeedLabel(speed)}
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}