export type SegmentKind =
  | "chapter-intro"
  | "section-heading"
  | "objectives"
  | "definition"
  | "example"
  | "synthesis"
  | "paragraph";

export interface CourseSegment {
  id: string;
  index: number;
  kind: SegmentKind;
  /** Exact verbatim Markdown text (for faithful visual display) */
  displayText: string;
  /** Cleaned & math-normalized French text sent to the TTS engine */
  spokenText: string;
  /** Recommended pedagogical pause after this segment in milliseconds */
  pauseAfterMs: number;
  /** Estimated speaking duration in seconds at 1x speed */
  estimatedDurationSec: number;
  /** Optional subheading title if this segment starts a subsection */
  heading?: string;
}

export interface CourseTrack {
  id: string;
  order: number;
  partLabel: string;
  shortLabel: string;
  title: string;
  chapterNumber?: number;
  segments: CourseSegment[];
  totalWordCount: number;
  estimatedTotalSec: number;
}

export interface ParsedCourse {
  courseTitle: string;
  institution: string;
  tracks: CourseTrack[];
}

const MAX_SEGMENT_CHARS = 850;
const WORDS_PER_MINUTE_PEDAGOGICAL = 142;

/** Strip Markdown syntax without deleting or altering any words */
export function stripMarkdownFormatting(text: string): string {
  return text
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** Convert mathematical expressions and symbols into natural spoken French */
export function normalizeForFrenchSpeech(rawText: string): string {
  let s = stripMarkdownFormatting(rawText);
  // Common math notations
  s = s
    .replace(/\bf\s*\(\s*x\s*\)/g, "f de x")
    .replace(/\bg\s*\(\s*x\s*\)/g, "g de x")
    .replace(/\bP\s*\(\s*([A-Za-z])\s*\|\s*([A-Za-z])\s*\)/g, "probabilité de $1 sachant $2")
    .replace(/([a-zA-Z0-9])²/g, "$1 au carré")
    .replace(/([a-zA-Z0-9])³/g, "$1 au cube")
    .replace(/≤/g, " inférieur ou égal à ")
    .replace(/≥/g, " supérieur ou égal à ")
    .replace(/≠/g, " différent de ")
    .replace(/≈/g, " environ égal à ")
    .replace(/→/g, " vers ")
    .replace(/×/g, " fois ")
    .replace(/∑/g, "la somme ")
    .replace(/√/g, "racine carrée de ")
    .replace(/±/g, " plus ou moins ")
    .replace(/·/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
  return s;
}

function estimateDurationSec(spokenText: string, pauseAfterMs: number): number {
  const words = spokenText.split(/\s+/).filter(Boolean).length;
  const speechSec = Math.max(1.5, (words / WORDS_PER_MINUTE_PEDAGOGICAL) * 60);
  return Math.round((speechSec + pauseAfterMs / 1000) * 10) / 10;
}

function classifyParagraph(text: string): { kind: SegmentKind; pauseAfterMs: number } {
  const plain = stripMarkdownFormatting(text);
  if (/^Objectifs\s*:/i.test(plain)) {
    return { kind: "objectives", pauseAfterMs: 900 };
  }
  if (/^(Synthèse|La synthèse|À retenir)/i.test(plain)) {
    return { kind: "synthesis", pauseAfterMs: 1100 };
  }
  if (
    /^(Exemple|Prenons l’exemple|L’exemple|Mini étude de cas|Étude de cas|Des cas réels)/i.test(
      plain,
    )
  ) {
    return { kind: "example", pauseAfterMs: 850 };
  }
  if (text.trim().startsWith("**")) {
    return { kind: "definition", pauseAfterMs: 800 };
  }
  return { kind: "paragraph", pauseAfterMs: 550 };
}

/** Split a long paragraph at sentence boundaries without losing or repeating any word */
export function splitIntoCoherentChunks(text: string, maxChars = MAX_SEGMENT_CHARS): string[] {
  const trimmed = text.trim();
  if (trimmed.length <= maxChars) return [trimmed];

  // Match sentences ending with . ! ? … while preserving whitespace
  const sentences = trimmed.match(/[^.!?…]+[.!?…]+(?:\s+|$)|[^.!?…]+$/g);
  if (!sentences || sentences.length <= 1) return [trimmed];

  const chunks: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    const piece = sentence.trim();
    if (!piece) continue;
    if (!current) {
      current = piece;
    } else if (current.length + 1 + piece.length <= maxChars) {
      current = `${current} ${piece}`;
    } else {
      chunks.push(current);
      current = piece;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

function buildNaturalTrackIntro(
  title: string,
  chapterNumber: number | undefined,
  partLabel: string,
): string {
  if (chapterNumber !== undefined) {
    const cleanTitle = title.replace(/^Chapitre\s+\d+\s*[–—-]\s*/i, "").trim();
    return `Nous commençons maintenant le chapitre ${chapterNumber}, consacré à : ${cleanTitle}.`;
  }
  if (/Avant-propos/i.test(title)) {
    return "Bienvenue dans le cours d’Intelligence Artificielle de Master 1 de City University. Avant-propos du manuel.";
  }
  if (/Glossaire/i.test(title)) {
    return "Glossaire : les termes essentiels du cours d’Intelligence Artificielle.";
  }
  if (/Bibliographie/i.test(title)) {
    return "Bibliographie et ressources complémentaires du manuel.";
  }
  if (/Conclusion/i.test(title)) {
    return "Conclusion générale du cours d’Intelligence Artificielle de Master 1.";
  }
  return `${partLabel}. ${title}.`;
}

interface RawTrack {
  id: string;
  partLabel: string;
  shortLabel: string;
  title: string;
  chapterNumber?: number;
  blocks: Array<{ type: "heading" | "paragraph"; text: string }>;
}

/**
 * Parses the complete City University M1 AI Markdown source into distinct chapter tracks.
 * Excludes technical reading directives ("Consignes de lecture", "Réglage vocal conseillé",
 * "Fin du script de narration") from narration while keeping 100% of the pedagogical content.
 */
export function parseCourseMarkdown(markdown: string): ParsedCourse {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");

  let courseTitle = "Cours d’Intelligence Artificielle M1";
  let institution = "City University · Année universitaire 2026–2027";
  let currentPart = "Introduction";
  let inIgnoredSection = false;
  let pendingPartIntroBlocks: Array<{ type: "heading" | "paragraph"; text: string }> = [];

  const rawTracks: RawTrack[] = [];
  let activeTrack: RawTrack | null = null;

  const startTrack = (track: RawTrack) => {
    if (pendingPartIntroBlocks.length > 0 && track.chapterNumber !== undefined) {
      track.blocks.unshift(...pendingPartIntroBlocks);
      pendingPartIntroBlocks = [];
    }
    rawTracks.push(track);
    activeTrack = track;
  };

  let paragraphBuffer: string[] = [];
  const flushParagraph = () => {
    if (paragraphBuffer.length === 0) return;
    const joined = paragraphBuffer.join(" ").trim();
    paragraphBuffer = [];
    if (!joined) return;
    // Exclude technical voice-engine instructions that are not part of course content
    if (/^\*\*Réglage vocal conseillé/i.test(joined)) return;
    if (inIgnoredSection) return;

    if (activeTrack) {
      activeTrack.blocks.push({ type: "paragraph", text: joined });
    } else {
      pendingPartIntroBlocks.push({ type: "paragraph", text: joined });
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (line === "---") {
      flushParagraph();
      continue;
    }

    if (!line) {
      flushParagraph();
      continue;
    }

    // Top-level document title
    if (/^#\s+Narration vocale/i.test(line)) {
      courseTitle = line.replace(/^#\s+/, "").trim();
      continue;
    }

    // Institution subtitle right under document title
    if (!activeTrack && /^\*\*City University/i.test(line)) {
      institution = stripMarkdownFormatting(line);
      continue;
    }

    // Header note blockquote before Consignes
    if (!activeTrack && line.startsWith(">")) {
      continue;
    }

    // End marker
    if (/^#\s+Fin du script/i.test(line)) {
      flushParagraph();
      inIgnoredSection = true;
      continue;
    }

    // Technical reading instructions (must NOT be spoken)
    if (/^##\s+Consignes de lecture/i.test(line)) {
      flushParagraph();
      inIgnoredSection = true;
      continue;
    }

    // Avant-propos
    if (/^##\s+Avant-propos/i.test(line)) {
      flushParagraph();
      inIgnoredSection = false;
      currentPart = "Introduction";
      startTrack({
        id: "avant-propos",
        partLabel: "Introduction",
        shortLabel: "Avant-propos",
        title: line.replace(/^##\s+/, "").trim(),
        blocks: [],
      });
      continue;
    }

    // Part headers (# Partie ... or ## Partie ...)
    const partMatch = line.match(/^#{1,2}\s+(Partie\s+[IVX]+\s*[–—-]\s*.+)$/i);
    if (partMatch && partMatch[1]) {
      flushParagraph();
      inIgnoredSection = false;
      currentPart = partMatch[1].trim();
      // Detach active track so any Part intro prose attaches to the next chapter
      activeTrack = null;
      pendingPartIntroBlocks.push({ type: "heading", text: currentPart });
      continue;
    }

    // Chapter headers (# Chapitre N or ## Chapitre N)
    const chapterMatch = line.match(/^#{1,2}\s+Chapitre\s+(\d+)\s*[–—-]\s*(.+)$/i);
    if (chapterMatch && chapterMatch[1] && chapterMatch[2]) {
      flushParagraph();
      inIgnoredSection = false;
      const num = Number(chapterMatch[1]);
      const cleanName = chapterMatch[2].trim();
      startTrack({
        id: `chapitre-${num}`,
        partLabel: currentPart,
        shortLabel: `Chapitre ${num}`,
        title: `Chapitre ${num} – ${cleanName}`,
        chapterNumber: num,
        blocks: [],
      });
      continue;
    }

    // Back-matter tracks: Glossaire, Bibliographie, Conclusion
    if (/^#\s+Glossaire/i.test(line)) {
      flushParagraph();
      inIgnoredSection = false;
      currentPart = "Annexes et conclusion";
      startTrack({
        id: "glossaire",
        partLabel: currentPart,
        shortLabel: "Glossaire",
        title: line.replace(/^#\s+/, "").trim(),
        blocks: [],
      });
      continue;
    }

    if (/^#\s+Bibliographie/i.test(line)) {
      flushParagraph();
      inIgnoredSection = false;
      currentPart = "Annexes et conclusion";
      startTrack({
        id: "bibliographie",
        partLabel: currentPart,
        shortLabel: "Bibliographie",
        title: line.replace(/^#\s+/, "").trim(),
        blocks: [],
      });
      continue;
    }

    if (/^#\s+Conclusion générale/i.test(line)) {
      flushParagraph();
      inIgnoredSection = false;
      currentPart = "Annexes et conclusion";
      startTrack({
        id: "conclusion",
        partLabel: currentPart,
        shortLabel: "Conclusion",
        title: line.replace(/^#\s+/, "").trim(),
        blocks: [],
      });
      continue;
    }

    // Subheadings inside a track (## inside Bibliographie, or ### inside chapters)
    const subHeadingMatch = line.match(/^#{2,3}\s+(.+)$/);
    if (subHeadingMatch && subHeadingMatch[1] && !inIgnoredSection && activeTrack) {
      flushParagraph();
      activeTrack.blocks.push({ type: "heading", text: subHeadingMatch[1].trim() });
      continue;
    }

    if (inIgnoredSection) continue;
    paragraphBuffer.push(line);
  }

  flushParagraph();

  // Build final tracks with coherent narration segments
  const tracks: CourseTrack[] = rawTracks.map((raw, trackIdx) => {
    const segments: CourseSegment[] = [];
    let segIndex = 0;

    // Natural spoken chapter intro segment
    const introSpoken = buildNaturalTrackIntro(raw.title, raw.chapterNumber, raw.partLabel);
    segments.push({
      id: `${raw.id}-seg-${segIndex}`,
      index: segIndex,
      kind: "chapter-intro",
      displayText: raw.title,
      spokenText: introSpoken,
      pauseAfterMs: 950,
      estimatedDurationSec: estimateDurationSec(introSpoken, 950),
    });
    segIndex++;

    for (const block of raw.blocks) {
      if (block.type === "heading") {
        const spokenHeading = normalizeForFrenchSpeech(block.text);
        const pauseMs = /^Synthèse/i.test(block.text) ? 900 : 1050;
        segments.push({
          id: `${raw.id}-seg-${segIndex}`,
          index: segIndex,
          kind: "section-heading",
          displayText: block.text,
          spokenText: spokenHeading,
          pauseAfterMs: pauseMs,
          estimatedDurationSec: estimateDurationSec(spokenHeading, pauseMs),
          heading: block.text,
        });
        segIndex++;
      } else {
        const { kind, pauseAfterMs } = classifyParagraph(block.text);
        const chunks = splitIntoCoherentChunks(block.text, MAX_SEGMENT_CHARS);
        chunks.forEach((chunk, chunkIdx) => {
          const isLastChunk = chunkIdx === chunks.length - 1;
          const chunkPause = isLastChunk ? pauseAfterMs : 350;
          const spoken = normalizeForFrenchSpeech(chunk);
          segments.push({
            id: `${raw.id}-seg-${segIndex}`,
            index: segIndex,
            kind,
            displayText: chunk,
            spokenText: spoken,
            pauseAfterMs: chunkPause,
            estimatedDurationSec: estimateDurationSec(spoken, chunkPause),
          });
          segIndex++;
        });
      }
    }

    const totalWordCount = segments.reduce(
      (acc, seg) => acc + seg.spokenText.split(/\s+/).filter(Boolean).length,
      0,
    );
    const estimatedTotalSec = Math.round(
      segments.reduce((acc, seg) => acc + seg.estimatedDurationSec, 0),
    );

    const track: CourseTrack = {
      id: raw.id,
      order: trackIdx + 1,
      partLabel: raw.partLabel,
      shortLabel: raw.shortLabel,
      title: raw.title,
      segments,
      totalWordCount,
      estimatedTotalSec,
    };
    if (raw.chapterNumber !== undefined) {
      track.chapterNumber = raw.chapterNumber;
    }
    return track;
  });

  return { courseTitle, institution, tracks };
}