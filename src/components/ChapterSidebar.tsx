import { CheckCircle2, Headphones } from "lucide-react";
import type { CourseTrack } from "../lib/course-parser";
import { ScrollArea } from "./ui/scroll-area";

interface ChapterSidebarProps {
  tracks: CourseTrack[];
  activeTrackId: string;
  completedTrackIds: string[];
  institution: string;
  onSelectTrack: (trackId: string) => void;
}

function formatMinutes(sec: number): string {
  const mins = Math.max(1, Math.round(sec / 60));
  return `${mins} min`;
}

export function ChapterSidebar({
  tracks,
  activeTrackId,
  completedTrackIds,
  institution,
  onSelectTrack,
}: ChapterSidebarProps) {
  // Group tracks by partLabel while preserving exact course order
  const grouped: Array<{ partLabel: string; items: CourseTrack[] }> = [];
  for (const track of tracks) {
    const lastGroup = grouped[grouped.length - 1];
    if (lastGroup && lastGroup.partLabel === track.partLabel) {
      lastGroup.items.push(track);
    } else {
      grouped.push({ partLabel: track.partLabel, items: [track] });
    }
  }

  const completedCount = completedTrackIds.length;

  return (
    <aside className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="border-b border-sidebar-border px-4 py-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Headphones className="size-3.5" />
          <span>Cours Audio · Master 1 IA</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{institution}</p>
        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <span>{tracks.length} pistes chapitres</span>
          <span>
            {completedCount}/{tracks.length} écoutées
          </span>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <nav aria-label="Chapitres du cours" className="space-y-5 p-3">
          {grouped.map((group) => (
            <div key={group.partLabel}>
              <h2 className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {group.partLabel}
              </h2>
              <ul className="space-y-0.5">
                {group.items.map((track) => {
                  const isActive = track.id === activeTrackId;
                  const isDone = completedTrackIds.includes(track.id);
                  const displayTitle = track.title.replace(/^Chapitre\s+\d+\s*[–—-]\s*/i, "");
                  return (
                    <li key={track.id}>
                      <button
                        type="button"
                        onClick={() => onSelectTrack(track.id)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex w-full items-start justify-between gap-2 rounded-md px-2.5 py-2 text-left text-sm transition-colors ${
                          isActive
                            ? "bg-primary text-primary-foreground font-medium"
                            : "text-sidebar-foreground hover:bg-sidebar-accent"
                        }`}
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block text-[11px] opacity-80">{track.shortLabel}</span>
                          <span className="line-clamp-2 leading-snug">{displayTitle}</span>
                        </span>
                        <span className="flex shrink-0 flex-col items-end gap-1 pt-0.5 text-[11px] opacity-75">
                          <span>{formatMinutes(track.estimatedTotalSec)}</span>
                          {isDone && <CheckCircle2 className="size-3.5" />}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </ScrollArea>
    </aside>
  );
}