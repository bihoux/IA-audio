import { createServerFn } from "@tanstack/react-start";
import { GatewayError, generateSpeech } from "@bihoux.dev/ai-gateway";
import { z } from "zod";

const synthesizeInputSchema = z.object({
  text: z.string().min(1).max(2000),
  model: z.enum(["google/gemini-3.1-flash-tts-preview", "google/gemini-2.5-flash-tts"]),
  voiceName: z.enum(["Charon", "Aoede", "Kore", "Fenrir"]).default("Charon"),
  segmentKind: z
    .enum([
      "chapter-intro",
      "section-heading",
      "objectives",
      "definition",
      "example",
      "synthesis",
      "paragraph",
    ])
    .default("paragraph"),
});

export type SynthesizeInput = z.infer<typeof synthesizeInputSchema>;

export type SynthesizeResult =
  | { ok: true; audioBase64: string; mimeType: string }
  | { ok: false; error: string; retryable: boolean };

function buildPedagogicalDeliveryNote(segmentKind: SynthesizeInput["segmentKind"]): string {
  const base =
    "Lis le script exactement mot pour mot en français standard, sans accent régional marqué, " +
    "avec une voix naturelle, humaine, chaleureuse et posée d’enseignant universitaire bienveillant et patient. " +
    "Adopte un débit modéré, légèrement inférieur à une conversation ordinaire, une excellente articulation " +
    "des termes scientifiques et des termes techniques anglais (Machine Learning, Deep Learning, Transformer, Overfitting, RAG, Fine-Tuning), " +
    "et une intonation explicative vivante sans exagération théâtrale. Ne résume rien, n’ajoute rien.";

  switch (segmentKind) {
    case "chapter-intro":
      return `${base} Annonce l’ouverture du chapitre avec une présence claire et accueillante.`;
    case "section-heading":
      return `${base} Marque une transition nette et posée pour annoncer cette nouvelle section.`;
    case "definition":
      return `${base} Mets en valeur la notion clé avec une courte respiration avant son explication.`;
    case "example":
      return `${base} Adopte un ton concret et illustratif pour faire ressortir l’exemple.`;
    case "synthesis":
      return `${base} Adopte un rythme clair et structuré pour aider l’étudiant à retenir la synthèse.`;
    default:
      return base;
  }
}

export const synthesizeSegmentFn = createServerFn({ method: "POST" })
  .inputValidator((input) => synthesizeInputSchema.parse(input))
  .handler(async ({ data }): Promise<SynthesizeResult> => {
    const deliveryNote = buildPedagogicalDeliveryNote(data.segmentKind);
    const promptText = `${deliveryNote}\n\nScript:\n${data.text}`;

    try {
      const binary = await generateSpeech({
        model: data.model,
        contents: [{ role: "user", parts: [{ text: promptText }] }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            languageCode: "fr-FR",
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: data.voiceName },
            },
          },
        },
      });

      const blob = await binary.blob();
      const buffer = Buffer.from(await blob.arrayBuffer());
      const mimeType = blob.type && blob.type.startsWith("audio/") ? blob.type : "audio/wav";

      return {
        ok: true,
        audioBase64: buffer.toString("base64"),
        mimeType,
      };
    } catch (err) {
      if (err instanceof GatewayError) {
        const retryable =
          err.code === "rate_limit" ||
          err.code === "network_error" ||
          err.code === "timeout" ||
          err.code === "operation_failed";
        return {
          ok: false,
          error:
            err.code === "payment_required"
              ? "Crédits de synthèse vocale insuffisants. Vous pouvez basculer sur la voix du navigateur."
              : err.code === "rate_limit"
                ? "Limite de requêtes atteinte temporairement. Patientez quelques instants puis reprenez."
                : "La synthèse vocale neuronale est momentanément indisponible. Vous pouvez reprendre ou utiliser la voix du navigateur.",
          retryable,
        };
      }
      return {
        ok: false,
        error: "Erreur inattendue lors de la génération audio du segment.",
        retryable: true,
      };
    }
  });