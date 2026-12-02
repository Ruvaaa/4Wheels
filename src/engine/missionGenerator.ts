import type { Difficulty, Mission, WheelSelection } from "../types";
import { flattenTaxonomy, technicalTaxonomy, applicationTaxonomy, activityTaxonomy, durationOptions } from "../data/taxonomies";

export const createSignature = (selection: WheelSelection) =>
  JSON.stringify([selection.technical, selection.application, selection.activity, selection.duration]);

export const createSubjectSignature = (selection: WheelSelection) =>
  JSON.stringify([selection.technical, selection.application, selection.activity]);

const technicals = flattenTaxonomy(technicalTaxonomy);
const applications = flattenTaxonomy(applicationTaxonomy);
const activities = flattenTaxonomy(activityTaxonomy);

export function isCompatible(selection: WheelSelection): boolean {
  const hardwareActivity = activityTaxonomy.find((node) =>
    node.subtopics.includes(selection.activity),
  )?.category === "HARDWARE";
  const robotics = /robot|embedded|sensor|actuator|microcontroller|hardware/i.test(
    `${selection.technical} ${selection.application}`,
  );
  if (hardwareActivity && !robotics) return false;
  if (/Medical|Healthcare|Finance|Cybersecurity/i.test(selection.application) &&
      /Build a Complete Application|Build a Desktop Application|Develop a Web Application/i.test(selection.activity)) {
    return true;
  }
  return true;
}

export function generateSelection(
  historySignatures: Set<string>,
  subjectSignatures: Set<string>,
  strictMode: boolean,
  locks: Partial<Record<keyof WheelSelection, boolean>> = {},
  previous?: WheelSelection,
): WheelSelection {
  for (let attempt = 0; attempt < 250; attempt += 1) {
    const selection: WheelSelection = {
      technical: locks.technical ? previous?.technical ?? technicals[Math.floor(Math.random() * technicals.length)] : technicals[Math.floor(Math.random() * technicals.length)],
      application: locks.application ? previous?.application ?? applications[Math.floor(Math.random() * applications.length)] : applications[Math.floor(Math.random() * applications.length)],
      activity: locks.activity ? previous?.activity ?? activities[Math.floor(Math.random() * activities.length)] : activities[Math.floor(Math.random() * activities.length)],
      duration: locks.duration ? previous?.duration ?? durationOptions[Math.floor(Math.random() * durationOptions.length)] : durationOptions[Math.floor(Math.random() * durationOptions.length)],
    };
    if (!isCompatible(selection)) continue;
    if (!historySignatures.has(createSignature(selection))) {
      if (!strictMode || !subjectSignatures.has(createSubjectSignature(selection))) return selection;
    }
  }
  throw new Error("No unused combinations remain. Reset exploration history to start a new discovery cycle.");
}

export function buildMission(selection: WheelSelection, difficulty: Difficulty = "Intermediate"): Mission {
  const isHardware = selection.activity.includes("Circuit") || selection.activity.includes("Sensor") ||
    selection.activity.includes("Actuator") || selection.activity.includes("Microcontroller") ||
    selection.activity.includes("Robot") || selection.activity.includes("Hardware") ||
    /robot|embedded|iot|sensor/i.test(`${selection.technical} ${selection.application}`);
  const isLong = ["2–4 hours","4–6 hours","Multi-day project"].includes(selection.duration);
  const isShort = ["10–20 minutes","30–45 minutes"].includes(selection.duration);

  const steps = isShort
    ? [
        `Define one measurable question for ${selection.technical} in ${selection.application}.`,
        `Gather only the minimum documentation or data needed for ${selection.activity.toLowerCase()}.`,
        `Complete a focused proof-of-work and record one observation or result.`,
        "Save one concise note describing what changed and what to explore next.",
      ]
    : [
        `Define the scope and a measurable question for ${selection.technical} in ${selection.application}.`,
        `Review official documentation and identify the minimum viable approach for ${selection.activity.toLowerCase()}.`,
        `Prepare the required environment, dataset or hardware safely.`,
        `Implement or conduct the primary experiment in small, documented stages.`,
        `Evaluate the result against a clear baseline and record limitations.`,
        `Package the work as a reproducible deliverable with notes and next steps.`,
      ];

  const hardware = isHardware
    ? ["Arduino Mega 2560 R3 (Robotico Ultimate Starter Kit)","Acer Swift Go 14 laptop","USB data cable","Required external sensors or actuators"]
    : ["Acer Swift Go 14 laptop"];

  return {
    id: crypto.randomUUID(),
    title: `${selection.activity}: ${selection.technical}`,
    selection,
    difficulty,
    explanation: `Explore ${selection.technical} by using ${selection.activity.toLowerCase()} within ${selection.application}.`,
    relevance: `This combination connects a transferable ${selection.technical} capability to a concrete ${selection.application} context.`,
    prerequisites: difficulty === "Beginner"
      ? ["Basic Python familiarity","Basic data or command-line concepts"]
      : difficulty === "Intermediate"
        ? ["Python fundamentals","Working knowledge of the selected technical area"]
        : ["Strong Python and software engineering fundamentals","Prior experience with related models or systems"],
    software: ["Python","Visual Studio Code","Local development environment", ...(selection.technical.includes("Learning") || /Model|Training|CNN|Transformer|LLM|Vision|NLP/i.test(selection.technical) ? ["scikit-learn","TensorFlow","Keras"] : [])],
    hardware,
    dataset: /vision|image|medical|astronomy|geology|robot|audio/i.test(`${selection.technical} ${selection.application}`)
      ? "Use an appropriately licensed public dataset or generate a small local test dataset; confirm availability before starting."
      : "Use a small local or public dataset when required; no external source has been assumed.",
    deliverable: isLong
      ? "A documented continuing project, reproducible implementation or experiment, evidence of evaluation, and a clear second-session plan."
      : "A reproducible artifact, concise technical note, and a recorded result or implementation.",
    steps,
    learningOutcomes: [
      `Explain the core mechanics of ${selection.technical}.`,
      `Apply the selected approach in a ${selection.application} context.`,
      `Evaluate trade-offs, limitations, and appropriate next experiments.`,
    ],
    resources: [
      `Official documentation search: "${selection.technical} official documentation"`,
      `Repository search: "${selection.technical} ${selection.activity} ${selection.application}"`,
      `Dataset search: "${selection.application} ${selection.technical} public dataset"`,
    ],
    status: "saved",
    signature: createSignature(selection),
    subjectSignature: createSubjectSignature(selection),
    createdAt: new Date().toISOString(),
  };
}
