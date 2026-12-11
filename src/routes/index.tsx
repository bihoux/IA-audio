import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Menu } from "lucide-react";
import courseMarkdown from "../data/Narration_IA_M1_complete_17_chapitres.md?raw";
import { AudioPlayerBar } from "../components/AudioPlayerBar";
import { ChapterSidebar } from "../components/ChapterSidebar";
import { CourseReader } from "../components/CourseReader";
import { EngineSettingsPopover } from "../components/EngineSettingsPopover";
import { Button } from "../components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "../components/ui/sheet";
import { useCoursePlayer } from "../hooks/use-course-player";
import { parseCourseMarkdown } from "../lib/course-parser";
import { getEngineDescriptor } from "../lib/tts-engine";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cours Audio · Intelligence Artificielle M1 — City University" },
      {
        name: "description",
        content:
          "Lecteur de narration pédagogique des 17 chapitres du cours d'Intelligence Artificielle Master 1 de City University, avec texte synchronisé et synthèse vocale naturelle.",
      },
      { property: "og:title", content: "Cours Audio · Intelligence Artificielle M1 — City University" },
      {
        property: "og:description",
        content:
          "Écoutez et suivez simultanément les 17 chapitres du cours d'IA M1 avec une narration universitaire naturelle.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CourseAudioReaderPage,
});

function CourseAudioReaderPage() {
  const parsedCourse = useMemo(() => parseCourseMarkdown(courseMarkdown), []);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const player = useCoursePlayer(parsedCourse.tracks);
  const engineDesc = getEngineDescriptor(player.engineId);

  const handleSelectTrack = (id: string) => {
    player.selectTrack(id, false);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Desktop fixed chapter sidebar */}
      <div className="fixed inset-y-0 left-0 z-20 hidden w-72 border-r border-sidebar-border lg:block">
        <ChapterSidebar
          tracks={parsedCourse.tracks}
          activeTrackId={player.currentTrack.id}
          completedTrackIds={player.completedTrackIds}
          institution={parsedCourse.institution}
          onSelectTrack={handleSelectTrack}
        />
      </div>

      {/* Main reading column */}
      <div className="flex min-h-screen flex-col lg:pl-72">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-border bg-background/95 px-4 backdrop-blur-md sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Ouvrir le sommaire des chapitres"
                  className="size-9 lg:hidden"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0">
                <SheetTitle className="sr-only">Sommaire des chapitres</SheetTitle>
                <ChapterSidebar
                  tracks={parsedCourse.tracks}
                  activeTrackId={player.currentTrack.id}
                  completedTrackIds={player.completedTrackIds}
                  institution={parsedCourse.institution}
                  onSelectTrack={handleSelectTrack}
                />
              </SheetContent>
            </Sheet>

            <div className="flex min-w-0 items-center gap-2">
              <BookOpen className="hidden size-4 shrink-0 text-primary sm:block" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {player.currentTrack.shortLabel}
                </p>
                <p className="truncate text-[11px] text-muted-foreground">
                  {player.resumedFromSaved
                    ? "Reprise au dernier emplacement écouté"
                    : parsedCourse.institution}
                </p>
              </div>
            </div>
          </div>

          <EngineSettingsPopover
            engineId={player.engineId}
            voiceId={player.voiceId}
            cachedCount={player.cachedSegments.size}
            totalSegments={player.currentTrack.segments.length}
            generationState={player.generationState}
            onChangeEngine={player.changeEngine}
            onChangeVoice={player.changeVoice}
            onStartOrResumeGeneration={() => void player.startOrResumeChapterGeneration()}
            onPauseGeneration={player.pauseChapterGeneration}
            onClearTrackCache={() => void player.clearCurrentTrackCache()}
          />
        </header>

        <main className="flex-1 bg-reading-surface">
          <CourseReader
            track={player.currentTrack}
            activeSegmentIndex={player.segmentIndex}
            isPlaying={player.isPlaying}
            cachedSegments={player.cachedSegments}
            showCacheIndicators={engineDesc.mode === "neural-server"}
            onSelectSegment={(idx) => void player.playSegmentAt(idx, 0)}
          />
        </main>
      </div>

      <AudioPlayerBar
        trackShortLabel={player.currentTrack.shortLabel}
        segmentIndex={player.segmentIndex}
        totalSegments={player.currentTrack.segments.length}
        isPlaying={player.isPlaying}
        isLoadingSegment={player.isLoadingSegment}
        errorMessage={player.errorMessage}
        speed={player.speed}
        elapsedSec={player.trackElapsedSec}
        totalSec={player.trackTotalSec}
        hasPreviousTrack={player.currentTrackIndex > 0}
        hasNextTrack={player.currentTrackIndex + 1 < parsedCourse.tracks.length}
        onTogglePlayPause={player.togglePlayPause}
        onSeekRelative={player.seekRelativeSeconds}
        onSeekPercent={player.seekTrackToPercent}
        onChangeSpeed={player.setSpeed}
        onPreviousTrack={player.goToPreviousTrack}
        onNextTrack={player.goToNextTrack}
        onRetrySegment={() => void player.playSegmentAt(player.segmentIndex, 0)}
      />
    </div>
  );
}
