import { Download, Pause, Play, RotateCcw, SlidersHorizontal, Trash2 } from "lucide-react";
import type { GenerationState } from "../hooks/use-course-player";
import type { TtsEngineId } from "../lib/audio-cache";
import {
  getEngineDescriptor,
  NEURAL_VOICES,
  TTS_ENGINES,
  type NeuralVoiceOption,
} from "../lib/tts-engine";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Progress } from "./ui/progress";

interface EngineSettingsPopoverProps {
  engineId: TtsEngineId;
  voiceId: NeuralVoiceOption["id"];
  cachedCount: number;
  totalSegments: number;
  generationState: GenerationState;
  onChangeEngine: (id: TtsEngineId) => void;
  onChangeVoice: (id: NeuralVoiceOption["id"]) => void;
  onStartOrResumeGeneration: () => void;
  onPauseGeneration: () => void;
  onClearTrackCache: () => void;
}

export function EngineSettingsPopover({
  engineId,
  voiceId,
  cachedCount,
  totalSegments,
  generationState,
  onChangeEngine,
  onChangeVoice,
  onStartOrResumeGeneration,
  onPauseGeneration,
  onClearTrackCache,
}: EngineSettingsPopoverProps) {
  const activeEngine = getEngineDescriptor(engineId);
  const isNeural = activeEngine.mode === "neural-server";
  const pct = totalSegments > 0 ? Math.round((cachedCount / totalSegments) * 100) : 0;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="gap-1.5 text-xs">
          <SlidersHorizontal className="size-3.5" />
          <span className="hidden sm:inline">{activeEngine.shortLabel}</span>
          <span className="sm:hidden">Voix</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 space-y-4 p-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Moteur de synthèse vocale
          </p>
          <div className="mt-2 space-y-1.5">
            {TTS_ENGINES.map((eng) => {
              const selected = eng.id === engineId;
              return (
                <button
                  key={eng.id}
                  type="button"
                  onClick={() => onChangeEngine(eng.id)}
                  className={`w-full rounded-md border px-3 py-2 text-left transition-colors ${
                    selected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:bg-muted/60"
                  }`}
                >
                  <div className="text-sm font-medium text-foreground">{eng.label}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{eng.description}</div>
                </button>
              );
            })}
          </div>
        </div>

        {isNeural && (
          <>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Voix de l’enseignant (français)
              </p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {NEURAL_VOICES.map((voice) => {
                  const selected = voice.id === voiceId;
                  return (
                    <button
                      key={voice.id}
                      type="button"
                      onClick={() => onChangeVoice(voice.id)}
                      className={`rounded-md border px-2.5 py-1.5 text-left transition-colors ${
                        selected
                          ? "border-primary bg-primary/5"
                          : "border-border hover:bg-muted/60"
                      }`}
                    >
                      <div className="text-xs font-semibold text-foreground">{voice.label}</div>
                      <div className="text-[11px] leading-tight text-muted-foreground">
                        {voice.style}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-border pt-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">Audio du chapitre en cache</span>
                <span className="text-muted-foreground">
                  {cachedCount}/{totalSegments} segments ({pct} %)
                </span>
              </div>
              <Progress value={pct} className="mt-2 h-1.5" />

              {generationState.status === "error" && generationState.error && (
                <p className="mt-2 text-xs text-destructive">{generationState.error}</p>
              )}

              <div className="mt-3 flex items-center gap-2">
                {generationState.status === "running" ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={onPauseGeneration}
                    className="flex-1 gap-1.5 text-xs"
                  >
                    <Pause className="size-3.5" />
                    Interrompre
                  </Button>
                ) : cachedCount < totalSegments ? (
                  <Button
                    variant="default"
                    size="sm"
                    onClick={onStartOrResumeGeneration}
                    className="flex-1 gap-1.5 text-xs"
                  >
                    {generationState.status === "paused" || generationState.status === "error" ? (
                      <>
                        <RotateCcw className="size-3.5" />
                        Reprendre la génération
                      </>
                    ) : cachedCount > 0 ? (
                      <>
                        <Play className="size-3.5" />
                        Compléter le chapitre
                      </>
                    ) : (
                      <>
                        <Download className="size-3.5" />
                        Pré-générer le chapitre
                      </>
                    )}
                  </Button>
                ) : (
                  <span className="flex-1 text-xs font-medium text-primary">
                    Piste complète prête hors ligne
                  </span>
                )}

                {cachedCount > 0 && generationState.status !== "running" && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={onClearTrackCache}
                    aria-label="Vider le cache audio de ce chapitre"
                    className="size-8 shrink-0 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                )}
              </div>
            </div>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}