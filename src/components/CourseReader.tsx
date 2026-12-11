import { useEffect, useRef } from "react";
import { Volume2 } from "lucide-react";
import type { CourseSegment, CourseTrack } from "../lib/course-parser";

interface CourseReaderProps {
  track: CourseTrack;
  activeSegmentIndex: number;
  isPlaying: boolean;
  cachedSegments: Set<number>;
  showCacheIndicators: boolean;
  onSelectSegment: (index: number) => void;
}

/** Renders inline Markdown **bold** and *italic* without altering any words */
function renderInlineMarkdown(text: string) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith("**") && tok.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith("*") && tok.endsWith("*")) {
      return (
        <em key={i} className="italic">
          {tok.slice(1, -1)}
        </em>
      );
    }
    return tok;
  });
}

function SegmentContent({ segment }: { segment: CourseSegment }) {
  if (segment.kind === "chapter-intro") {
    return (
      <header className="pb-1">
        <p className="text-xs font-medium uppercase tracking-wider text-primary">
          Introduction orale de la piste
        </p>
        <h1 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {segment.displayText}
        </h1>
      </header>
    );
  }

  if (segment.kind === "section-heading") {
    return (
      <h2 className="font-serif text-xl font-semibold text-foreground pt-2">
        {segment.displayText}
      </h2>
    );
  }

  if (segment.kind === "objectives") {
    return (
      <p className="course-prose text-[1rem] text-foreground">
        {renderInlineMarkdown(segment.displayText)}
      </p>
    );
  }

  return <p className="course-prose">{renderInlineMarkdown(segment.displayText)}</p>;
}

export function CourseReader({
  track,
  activeSegmentIndex,
  isPlaying,
  cachedSegments,
  showCacheIndicators,
  onSelectSegment,
}: CourseReaderProps) {
  const segmentRefs = useRef<Record<number, HTMLDivElement | null>>({});

  useEffect(() => {
    const el = segmentRefs.current[activeSegmentIndex];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [activeSegmentIndex, track.id]);

  return (
    <article className="mx-auto w-full max-w-3xl px-4 pb-44 pt-6 sm:px-8 sm:pt-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 text-xs text-muted-foreground">
        <span>
          {track.partLabel} · {track.segments.length} segments · {track.totalWordCount} mots
        </span>
        <span>Cliquez sur un paragraphe pour lancer la narration à cet endroit</span>
      </div>

      <div className="space-y-3">
        {track.segments.map((segment) => {
          const isActive = segment.index === activeSegmentIndex;
          const isCached = cachedSegments.has(segment.index);
          return (
            <div
              key={segment.id}
              ref={(node) => {
                segmentRefs.current[segment.index] = node;
              }}
              role="button"
              tabIndex={0}
              data-active={isActive ? "true" : "false"}
              onClick={() => onSelectSegment(segment.index)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectSegment(segment.index);
                }
              }}
              className="segment-block"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <SegmentContent segment={segment} />
                </div>
                <div className="flex shrink-0 items-center gap-1.5 pt-1 text-[11px] text-muted-foreground">
                  {isActive && isPlaying && (
                    <Volume2 className="size-3.5 text-primary animate-pulse" aria-label="En cours de lecture" />
                  )}
                  {showCacheIndicators && isCached && (
                    <span
                      title="Audio déjà généré en cache"
                      className="size-1.5 rounded-full bg-primary/60"
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}