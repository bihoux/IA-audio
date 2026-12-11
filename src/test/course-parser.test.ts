import { describe, expect, it } from "vitest";
import courseMarkdown from "../data/Narration_IA_M1_complete_17_chapitres.md?raw";
import {
  normalizeForFrenchSpeech,
  parseCourseMarkdown,
  splitIntoCoherentChunks,
} from "../lib/course-parser";

describe("parseCourseMarkdown", () => {
  const parsed = parseCourseMarkdown(courseMarkdown);

  it("creates one distinct audio track for each of the 17 chapters plus front and back matter", () => {
    const chapterTracks = parsed.tracks.filter((t) => t.chapterNumber !== undefined);
    expect(chapterTracks).toHaveLength(17);
    expect(chapterTracks.map((t) => t.chapterNumber)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
    ]);
    expect(parsed.tracks.some((t) => t.id === "avant-propos")).toBe(true);
    expect(parsed.tracks.some((t) => t.id === "glossaire")).toBe(true);
    expect(parsed.tracks.some((t) => t.id === "bibliographie")).toBe(true);
    expect(parsed.tracks.some((t) => t.id === "conclusion")).toBe(true);
  });

  it("excludes voice-engine reading instructions from spoken narration", () => {
    const allSpoken = parsed.tracks
      .flatMap((t) => t.segments)
      .map((s) => s.spokenText)
      .join("\n");
    expect(allSpoken).not.toContain("Consignes de lecture");
    expect(allSpoken).not.toContain("Réglage vocal conseillé");
    expect(allSpoken).not.toContain("Fin du script de narration");
    expect(allSpoken).not.toContain("**");
  });

  it("preserves Malagasy examples, numbers, and English technical terms verbatim", () => {
    const ch1 = parsed.tracks.find((t) => t.id === "chapitre-1");
    const ch7 = parsed.tracks.find((t) => t.id === "chapitre-7");
    const ch16 = parsed.tracks.find((t) => t.id === "chapitre-16");
    expect(ch1).toBeDefined();
    expect(ch7).toBeDefined();
    expect(ch16).toBeDefined();

    const ch1Text = ch1!.segments.map((s) => s.displayText).join(" ");
    expect(ch1Text).toContain("MVola");
    expect(ch1Text).toContain("Machine Learning");
    expect(ch1Text).toContain("Deep Learning");

    const ch7Text = ch7!.segments.map((s) => s.displayText).join(" ");
    expect(ch7Text).toContain("cinq cent mille ariary");

    const ch16Text = ch16!.segments.map((s) => s.displayText).join(" ");
    expect(ch16Text).toContain("Madagascar");
  });

  it("normalizes mathematical notation naturally for French speech", () => {
    expect(normalizeForFrenchSpeech("Soit f(x) = x² avec x ≤ 10")).toBe(
      "Soit f de x = x au carré avec x inférieur ou égal à 10",
    );
  });

  it("splits long paragraphs into coherent chunks without losing or duplicating words", () => {
    const longText = Array.from(
      { length: 20 },
      (_, i) => `Phrase numéro ${i + 1} sur la généralisation en apprentissage automatique.`,
    ).join(" ");
    const chunks = splitIntoCoherentChunks(longText, 300);
    expect(chunks.length).toBeGreaterThan(1);
    expect(chunks.join(" ")).toBe(longText);
  });
});