"use server";

import { scoreAnswers, type Answers, type MaturityNarrative } from "@/app/maturity-model";

const API_KEY = process.env.AI_API_KEY ?? process.env.OPENAI_API_KEY;
const MODEL = process.env.AI_MODEL ?? process.env.OPENAI_MODEL ?? "deepseek-chat";
const BASE_URL =
  process.env.AI_BASE_URL ?? process.env.OPENAI_BASE_URL ?? "https://api.deepseek.com/v1";

const SYSTEM_PROMPT = [
  "You are an executive capital-planning adviser writing for C-suite and VP-level readers",
  "in asset-intensive industries (energy, water, transport, ports, oil and gas).",
  "Write in British English. Be specific and calm. Never invent statistics, benchmarks,",
  "client names or regulatory claims. Do not flatter. Do not mention that you are an AI.",
  "Return JSON only, shaped exactly as",
  '{"narrative": string, "actions": string[]}',
  "where narrative is 55-75 words and actions are exactly three concrete next steps",
  "of 15-25 words each, ordered by impact.",
].join(" ");

function stripCodeFence(value: string) {
  return value
    .replace(/^\s*```(?:json)?/i, "")
    .replace(/```\s*$/i, "")
    .trim();
}

function parseNarrative(raw: string): MaturityNarrative | null {
  try {
    const parsed: unknown = JSON.parse(stripCodeFence(raw));

    if (typeof parsed !== "object" || parsed === null) return null;

    const { narrative, actions } = parsed as { narrative?: unknown; actions?: unknown };

    if (typeof narrative !== "string" || narrative.trim().length < 40) return null;
    if (!Array.isArray(actions)) return null;

    const cleanActions = actions
      .filter((action): action is string => typeof action === "string")
      .map((action) => action.trim())
      .filter((action) => action.length > 10)
      .slice(0, 3);

    if (cleanActions.length !== 3) return null;

    return { narrative: narrative.trim(), actions: cleanActions };
  } catch {
    return null;
  }
}

/**
 * Writes the narrative for an already-scored profile. Scores are always computed here,
 * from the answers, so a model response can never change them.
 * Returns null when no API key is configured or the call fails — the client then keeps
 * the deterministic narrative it rendered immediately.
 */
export async function generateMaturityNarrative(
  answers: Answers,
): Promise<MaturityNarrative | null> {
  if (!API_KEY) return null;

  const profile = scoreAnswers(answers);

  const userPrompt = [
    `Overall maturity stage: ${profile.stage} of 4 (${profile.stageLabel}), next stage: ${profile.nextStageLabel}.`,
    `Mean score: ${profile.score} of 4.`,
    "Area scores (1 = fragmented, 4 = optimised):",
    ...profile.areas.map((area) => `- ${area.name}: ${area.score}`),
    "Three weakest areas, weakest first:",
    ...profile.gaps.map((gap) => `- ${gap.name}: organisations one stage ahead ${gap.ahead}`),
  ].join("\n");

  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: "POST",
      cache: "no-store",
      signal: AbortSignal.timeout(12_000),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.4,
        max_tokens: 400,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!response.ok) return null;

    const data: unknown = await response.json();
    const content = (data as { choices?: { message?: { content?: unknown } }[] })?.choices?.[0]
      ?.message?.content;

    if (typeof content !== "string") return null;

    return parseNarrative(content);
  } catch {
    return null;
  }
}
