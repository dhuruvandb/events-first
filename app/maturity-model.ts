export type AreaId =
  | "strategy"
  | "prioritisation"
  | "value-risk"
  | "portfolio"
  | "data"
  | "governance"
  | "financial"
  | "performance";

export type Area = {
  id: AreaId;
  name: string;
  short: string;
  question: string;
  options: [string, string, string, string];
  ahead: string;
  session: "governance" | "prioritisation" | "workshop" | "closing";
};

export type Answers = Partial<Record<AreaId, number>>;

export type AreaScore = {
  id: AreaId;
  name: string;
  short: string;
  score: number;
  ahead: string;
  session: Area["session"];
};

export type MaturityProfile = {
  /** Mean of the eight area scores, 1–4, two decimals. */
  score: number;
  stage: 1 | 2 | 3 | 4;
  stageLabel: string;
  nextStageLabel: string;
  areas: AreaScore[];
  gaps: AreaScore[];
  strengths: AreaScore[];
  agendaFit: { session: Area["session"]; title: string; reason: string }[];
};

export type MaturityNarrative = {
  narrative: string;
  actions: string[];
};

export const STAGE_LABELS = ["Fragmented", "Structured", "Integrated", "Optimised"] as const;

export const AREAS: Area[] = [
  {
    id: "strategy",
    name: "Strategy alignment",
    short: "Strategy",
    question: "How clearly do investment decisions trace back to corporate strategy?",
    options: [
      "Business cases are built locally, with limited reference to strategy.",
      "Major investments are mapped to strategic themes, informally.",
      "A documented strategic framework guides most capital decisions.",
      "Strategy, value and investment criteria are visibly linked end to end.",
    ],
    ahead:
      "Organisations a stage ahead appraise every proposal against the same strategic criteria before it reaches the investment committee.",
    session: "governance",
  },
  {
    id: "prioritisation",
    name: "Investment prioritisation",
    short: "Prioritisation",
    question: "How are competing investments compared when funding is constrained?",
    options: [
      "Priorities are settled through negotiation and precedent.",
      "A ranked list exists and is refreshed annually.",
      "Consistent value-based criteria are applied across the portfolio.",
      "Re-prioritisation responds to constraints and risk continuously.",
    ],
    ahead:
      "More mature peers compare every candidate on one value-for-money basis, rather than funding the loudest business case.",
    session: "prioritisation",
  },
  {
    id: "value-risk",
    name: "Value and risk quantification",
    short: "Value & risk",
    question: "How are benefits and risk expressed in your investment cases?",
    options: [
      "Narrative benefits, with risk considered qualitatively.",
      "Benefits are estimated; risk is assessed in a separate process.",
      "Value and risk are quantified and modelled together.",
      "Probability-weighted value and risk appetite drive the decision.",
    ],
    ahead:
      "Leading organisations express value and risk in the same units, so trade-offs are explicit rather than argued.",
    session: "prioritisation",
  },
  {
    id: "portfolio",
    name: "Portfolio optimisation",
    short: "Portfolio",
    question: "How do you balance the portfolio against budget and delivery capacity?",
    options: [
      "Programmes are approved individually, with limited portfolio view.",
      "An annual capital plan balances spend against budget.",
      "Scenarios test constraints, dependencies and delivery capacity.",
      "The portfolio is optimised continuously against service and risk targets.",
    ],
    ahead:
      "One stage ahead, teams test several constrained scenarios before committing, instead of approving projects one at a time.",
    session: "prioritisation",
  },
  {
    id: "data",
    name: "Asset and cost data",
    short: "Data",
    question: "How reliable is the asset and cost data behind your plans?",
    options: [
      "Data sits in spreadsheets and varies by team.",
      "Core asset registers exist, with known quality gaps.",
      "A governed data model supports planning consistently.",
      "Condition, performance and cost data inform forecasts continuously.",
    ],
    ahead:
      "Mature peers treat asset data as a managed asset, with ownership, quality thresholds and audit trails.",
    session: "workshop",
  },
  {
    id: "governance",
    name: "Governance and decision rights",
    short: "Governance",
    question: "Who decides, and how visible is the decision trail?",
    options: [
      "Decision authority is unclear or varies by project.",
      "A committee approves investments with documented minutes.",
      "Decision rights, thresholds and escalations are defined and followed.",
      "Decisions are traceable end to end, with clear accountability for outcomes.",
    ],
    ahead:
      "Organisations a stage ahead can show why each investment was approved, deferred or rejected — defensibly.",
    session: "governance",
  },
  {
    id: "financial",
    name: "Financial planning integration",
    short: "Finance",
    question: "How well do capital plans connect to budgets and forecasts?",
    options: [
      "Capital planning and budgeting run as separate exercises.",
      "Plans inform the budget, with manual reconciliation.",
      "Capex, opex and forecast cycles are aligned in one process.",
      "Investment plans and financial forecasts share one live model.",
    ],
    ahead:
      "More mature peers keep one version of the plan across capital, operating and maintenance spend.",
    session: "governance",
  },
  {
    id: "performance",
    name: "Benefits realisation",
    short: "Benefits",
    question: "How do you know whether approved investments delivered value?",
    options: [
      "Delivery is tracked; benefits are rarely revisited.",
      "Post-implementation reviews happen for major projects.",
      "Benefits are measured against the business case baseline.",
      "Outcomes feed back into future prioritisation decisions.",
    ],
    ahead:
      "Leading organisations close the loop, using realised benefits to recalibrate the next planning cycle.",
    session: "closing",
  },
];

const SESSION_TITLES: Record<Area["session"], string> = {
  governance: "Strengthening capital governance: From strategy to execution",
  prioritisation: "Approaches to investment prioritisation and portfolio decisions",
  workshop: "Interactive workshop: How mature is your capital planning?",
  closing: "Executive discussion, key takeaways and closing",
};

export function sessionTitle(session: Area["session"]) {
  return SESSION_TITLES[session];
}

export function isComplete(answers: Answers): answers is Record<AreaId, number> {
  return AREAS.every((area) => {
    const value = answers[area.id];
    return typeof value === "number" && value >= 1 && value <= 4;
  });
}

export function scoreAnswers(answers: Answers): MaturityProfile {
  const areas: AreaScore[] = AREAS.map((area) => {
    const raw = answers[area.id];
    const score = typeof raw === "number" ? Math.min(4, Math.max(1, Math.round(raw))) : 1;

    return {
      id: area.id,
      name: area.name,
      short: area.short,
      score,
      ahead: area.ahead,
      session: area.session,
    };
  });

  const mean = areas.reduce((total, area) => total + area.score, 0) / areas.length;
  const stage = Math.min(4, Math.max(1, Math.round(mean))) as 1 | 2 | 3 | 4;

  const ranked = [...areas].sort((a, b) => a.score - b.score);
  const gaps = ranked.slice(0, 3);
  const strengths = [...ranked].reverse().slice(0, 2);

  const agendaFit: MaturityProfile["agendaFit"] = [];
  for (const gap of gaps) {
    if (agendaFit.some((entry) => entry.session === gap.session)) continue;
    agendaFit.push({
      session: gap.session,
      title: sessionTitle(gap.session),
      reason: `${gap.name} is your clearest opportunity — this session addresses it directly.`,
    });
  }

  return {
    score: Number(mean.toFixed(2)),
    stage,
    stageLabel: STAGE_LABELS[stage - 1],
    nextStageLabel: stage === 4 ? "Leading practice" : STAGE_LABELS[stage],
    areas,
    gaps,
    strengths,
    agendaFit,
  };
}

/** Deterministic narrative: the instant first render, and the fallback when no model is configured. */
export function buildNarrative(profile: MaturityProfile): string {
  const weakest = profile.gaps[0];
  const second = profile.gaps[1];
  const strengthNames = profile.strengths.map((area) => area.name.toLowerCase()).join(" and ");

  if (profile.stage >= 4) {
    return `Your responses point to an ${profile.stageLabel.toLowerCase()} capital planning practice, scoring ${profile.score} out of 4. The discipline is in place; the value now is in sustaining it as portfolios grow. ${weakest.name} is the area worth watching, while ${strengthNames} already sit ahead of most peers.`;
  }

  return `Your responses place you at the ${profile.stageLabel.toLowerCase()} stage, scoring ${profile.score} out of 4 and moving towards ${profile.nextStageLabel.toLowerCase()}. The clearest opportunities are ${weakest.name.toLowerCase()} and ${second.name.toLowerCase()}, while ${strengthNames} already stand out as strengths. Organisations at the next stage rarely differ in ambition — they differ in applying the same criteria every cycle.`;
}

export function buildActions(profile: MaturityProfile): string[] {
  return profile.gaps.map((gap) => gap.ahead);
}
