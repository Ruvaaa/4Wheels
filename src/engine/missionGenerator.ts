import type { Difficulty, Mission, TopicSelection, WheelSelection } from "../types";
import {
  activityTaxonomy,
  applicationTaxonomy,
  createExplorationSignature,
  durationOptions,
  flattenTaxonomy,
  getDurationMinutes,
  technicalTaxonomy,
  type TaxonomyNode,
} from "../data/taxonomies";

export const discoveryWeights = {
  related: 0.35,
  adjacent: 0.3,
  crossDiscipline: 0.25,
  unusual: 0.1,
} as const;

const technicals = flattenTaxonomy(technicalTaxonomy);
const applications = flattenTaxonomy(applicationTaxonomy);
const activities = flattenTaxonomy(activityTaxonomy);
const classifiedApplications = applications.map((application) => ({
  application,
  themes: getApplicationThemes(application),
}));

export const createSignature = (selection: WheelSelection) =>
  createExplorationSignature(
    selection.technical,
    selection.application,
    selection.activity,
    selection.duration,
  );

export const createSubjectSignature = (selection: WheelSelection) =>
  JSON.stringify([
    selection.technical.category,
    selection.technical.subtopic,
    selection.application.category,
    selection.application.subtopic,
    selection.activity.category,
    selection.activity.subtopic,
  ]);

function getApplicationThemes(application: TopicSelection): string[] {
  const text = `${application.category} ${application.subtopic}`.toLowerCase();
  const themes: string[] = [];
  const matchers: [RegExp, string][] = [
    [/space|astronom|planet|astrophys|satellite/, "space"],
    [/medicine|medical|health|clinical|pharma|brain|cancer|retina/, "health"],
    [/agricultur|farm|plant|environment|climate|wildlife|biology|chemistry|geology|ocean|meteor|science/, "science"],
    [/finance|bank|fraud|energy|electric|telecom|manufactur|industrial|transport|mining/, "industry"],
    [/language|education|archaeology|humanitarian|econom|psychology|music|culture|accessibility/, "people"],
    [/software|developer|cyber|robot|comput|iot|smart home/, "computing"],
  ];
  for (const [pattern, theme] of matchers) {
    if (pattern.test(text)) themes.push(theme);
  }
  return themes;
}

function getTechnicalAffinity(technical: TopicSelection): { related: string[]; adjacent: string[] } {
  const text = `${technical.category} ${technical.subtopic}`.toLowerCase();
  const related: string[] = [];
  const adjacent: string[] = [];
  if (/vision|image|visual|ocr|video/.test(text)) {
    related.push("space", "health", "science");
    adjacent.push("industry", "computing", "people");
  }
  if (/language|nlp|speech|text|dialogue|token|embedding/.test(text)) {
    related.push("people");
    adjacent.push("computing", "science", "industry");
  }
  if (/robot|embedded|edge|sensor|actuator|microcontroller/.test(text)) {
    related.push("computing", "industry");
    adjacent.push("science", "space", "people");
  }
  if (/time.series|forecast|temporal|sequence|reinforcement|decision/.test(text)) {
    related.push("industry", "science");
    adjacent.push("health", "computing", "space");
  }
  if (/graph|network|recommend|retrieval|search/.test(text)) {
    related.push("science", "industry");
    adjacent.push("space", "health", "people", "computing");
  }
  if (/scientific|mathemat|probability|optimisation|statistics|causal/.test(text)) {
    related.push("science");
    adjacent.push("industry", "health", "computing");
  }
  if (/machine learning|deep learning|ai engineering|data science|generative|agent/.test(text)) {
    related.push("computing", "science");
    adjacent.push("industry", "health", "people");
  }
  return {
    related: [...new Set(related)],
    adjacent: [...new Set(adjacent)],
  };
}

function chooseApplication(technical: TopicSelection): TopicSelection {
  const affinity = getTechnicalAffinity(technical);
  const related = classifiedApplications.filter(({ themes }) =>
    themes.some((theme) => affinity.related.includes(theme)),
  );
  const adjacent = classifiedApplications.filter(({ themes }) =>
    !themes.some((theme) => affinity.related.includes(theme)) &&
    themes.some((theme) => affinity.adjacent.includes(theme)),
  );
  const unrelated = classifiedApplications.filter(({ themes }) =>
    !themes.some((theme) =>
      affinity.related.includes(theme) || affinity.adjacent.includes(theme),
    ),
  );
  const unusual = classifiedApplications.filter(({ application }) =>
    /archaeology|african language|language preservation|astronomy|space exploration|music|digital art|humanitarian/i
      .test(`${application.category} ${application.subtopic}`),
  );
  const roll = Math.random();
  const candidates =
    roll < discoveryWeights.related
      ? related
      : roll < discoveryWeights.related + discoveryWeights.adjacent
        ? adjacent
        : roll < discoveryWeights.related + discoveryWeights.adjacent + discoveryWeights.crossDiscipline
          ? unrelated
          : unusual;
  const pool = candidates.length ? candidates : classifiedApplications;
  return pool[Math.floor(Math.random() * pool.length)].application;
}

function randomItem<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function isHardwareActivity(activity: TopicSelection): boolean {
  return activity.category === "HARDWARE" ||
    /robot|circuit|sensor|actuator|microcontroller|arduino|hardware/i.test(activity.subtopic);
}

function taxonomyContains(nodes: TaxonomyNode[], selection: TopicSelection): boolean {
  return nodes.some((entry) =>
    entry.category === selection.category && entry.subtopics.includes(selection.subtopic),
  );
}

export function isCompatible(selection: WheelSelection): boolean {
  if (
    !taxonomyContains(technicalTaxonomy, selection.technical) ||
    !taxonomyContains(applicationTaxonomy, selection.application) ||
    !taxonomyContains(activityTaxonomy, selection.activity) ||
    !durationOptions.some((duration) => duration === selection.duration)
  ) {
    return false;
  }

  const isHardwareWork = isHardwareActivity(selection.activity);
  const relatedResources =
    /robot|embedded|edge|sensor|actuator|microcontroller|hardware|arduino|iot|smart home/i
      .test(`${selection.technical.category} ${selection.technical.subtopic} ${selection.application.category} ${selection.application.subtopic}`);

  if (isHardwareWork && !relatedResources && !/simulation/i.test(selection.activity.subtopic)) {
    return false;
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
  for (let attempt = 0; attempt < 1000; attempt += 1) {
    const technical = locks.technical && previous
      ? previous.technical
      : randomItem(technicals);
    const selection: WheelSelection = {
      technical,
      application: locks.application && previous
        ? previous.application
        : chooseApplication(technical),
      activity: locks.activity && previous
        ? previous.activity
        : randomItem(activities),
      duration: locks.duration && previous
        ? previous.duration
        : randomItem(durationOptions),
    };
    if (!isCompatible(selection)) continue;
    if (historySignatures.has(createSignature(selection))) continue;
    if (strictMode && subjectSignatures.has(createSubjectSignature(selection))) continue;
    return selection;
  }
  throw new Error("No new combinations are available right now. Try unlocking a wheel or changing the duplicate-prevention setting.");
}

function buildSteps(selection: WheelSelection, durationMinutes: number): string[] {
  const subject = `${selection.technical.subtopic} in ${selection.application.subtopic}`;
  const activity = selection.activity.subtopic;
  const minutes = durationMinutes;
  const category = selection.activity.category;

  if (minutes <= 20) {
    if (category === "LEARNING") {
      return [
        `Find one concise explanation of ${selection.technical.subtopic}.`,
        `Write a three-sentence explanation and one question about how it applies to ${selection.application.subtopic}.`,
      ];
    }
    if (category === "RESEARCH") {
      return [
        `Search for one relevant paper using: "${selection.technical.subtopic} ${selection.application.subtopic}".`,
        "Read the abstract and conclusion, then note the research question and one limitation.",
      ];
    }
    if (category === "DATA EXPLORATION") {
      return [
        `Find a small, publicly available dataset related to ${selection.application.subtopic}.`,
        `Inspect its fields and record one question that ${selection.technical.subtopic} could help answer.`,
      ];
    }
    return [
      `Define one small question about ${subject}.`,
      `Try one focused ${activity.toLowerCase()} step and record the result or next question.`,
    ];
  }

  const common = [
    `Write a small, testable question linking ${selection.technical.subtopic} with ${selection.application.subtopic}.`,
    `Gather only the documentation, sample data, or safe equipment needed for ${activity.toLowerCase()}.`,
  ];
  if (category === "LEARNING") {
    common.push(
      `Study the core idea behind ${selection.technical.subtopic} and summarize it in your own words.`,
      "Work through one small example, then record what remains unclear.",
    );
  } else if (category === "RESEARCH") {
    common.push(
      "Review the paper's question, method, evidence, and stated limitations.",
      "Compare the findings with one related source and capture a short evidence-based note.",
    );
  } else if (category === "BUILDING") {
    common.push(
      "Sketch a minimum prototype that demonstrates one core behavior.",
      "Implement the smallest useful slice, then test it with a simple example.",
    );
  } else if (category === "EXPERIMENTATION") {
    common.push(
      "Choose a baseline and vary one factor at a time.",
      "Record results, compare them against the baseline, and note limitations.",
    );
  } else if (category === "DATA EXPLORATION") {
    common.push(
      "Inspect data quality, field meanings, and potential sources of bias.",
      "Create one clear visualization or summary that addresses your question.",
    );
  } else if (category === "HARDWARE") {
    common.push(
      "Check the starter-kit inventory before planning any physical circuit; do not assume sensors or actuators are included.",
      "Try a simulation first or use only verified components, then record readings and observations.",
    );
  } else {
    common.push(
      "Prepare a concise explanation or reproducible record of the method and result.",
      "Review the result for accuracy, missing context, and useful next steps.",
    );
  }
  if (minutes >= 120) {
    common.push("Evaluate what worked, document limitations, and outline a follow-up experiment.");
  }
  if (selection.duration === "Multi-day project") {
    common.push("Save a brief checkpoint and a specific next-session plan; this is an ongoing project.");
  }
  return common;
}

export function buildMission(
  selection: WheelSelection,
  difficulty: Difficulty = "Intermediate",
  resources: { softwareInventory: string[]; hardwareInventory: string[] } = {
    softwareInventory: ["Python", "TensorFlow", "Keras", "scikit-learn"],
    hardwareInventory: ["Acer Swift Go 14 Windows laptop", "Robotico Ultimate Mega 2560 R3 starter kit"],
  },
): Mission {
  const durationMinutes = getDurationMinutes(selection.duration);
  const topicText = `${selection.technical.category} ${selection.technical.subtopic} ${selection.application.category} ${selection.application.subtopic}`;
  const usesHardware = isHardwareActivity(selection.activity) ||
    /robot|embedded|edge|sensor|microcontroller|arduino|iot/i.test(topicText);
  const isMultiDay = selection.duration === "Multi-day project";
  const steps = buildSteps(selection, durationMinutes);
  const relatedSoftware = /machine learning|deep learning|model|neural|classifier|regression|clustering|training/i
    .test(selection.technical.category + " " + selection.technical.subtopic);
  const requiresDataset = /vision|image|medical|astronomy|geology|robot|audio|time.series|forecast/i.test(topicText);

  const prerequisites = difficulty === "Beginner"
    ? ["No specialist background needed; look up unfamiliar terms as they arise."]
    : difficulty === "Intermediate"
      ? [`Basic familiarity with ${selection.technical.category.toLowerCase()}.`]
      : [`Prior experience with ${selection.technical.category.toLowerCase()} and the chosen evaluation method.`];

  const ownedHardware = resources.hardwareInventory.length
    ? resources.hardwareInventory.map((item) => `${item} (listed as owned; verify the exact parts included)`)
    : ["No hardware listed as owned."];
  const hardware = usesHardware
    ? [
        ...ownedHardware,
        "A USB data cable may be needed; confirm connector and availability.",
        "Any sensor or actuator not present in the kit is an additional component; simulation is an alternative.",
      ]
    : ["No additional hardware required."];

  const software = resources.softwareInventory.length
    ? resources.softwareInventory.map((tool) => `${tool} (installed)`)
    : ["No installed software tools listed; choose a browser-based resource or install tools only if needed."];

  const title = `${selection.activity.subtopic}: ${selection.technical.subtopic}`;
  const ongoingScope = isMultiDay
    ? "This is an ongoing project; the timer is one 60-minute work session, not the full project duration."
    : `Plan this exploration to fit approximately ${durationMinutes} minutes.`;

  return {
    id: crypto.randomUUID(),
    title,
    selection,
    durationMinutes,
    difficulty,
    explanation: `${selection.activity.subtopic} using ${selection.technical.subtopic} for ${selection.application.subtopic}. ${ongoingScope}`,
    relevance: `This connects ${selection.technical.subtopic} (${selection.technical.category}) with ${selection.application.subtopic} (${selection.application.category}), offering a concrete way to see where the method is useful and where it has limits.`,
    prerequisites,
    software: [
      ...software,
      ...(usesHardware ? ["Arduino IDE or a compatible serial monitor (optional, depending on approach)"] : []),
      ...(relatedSoftware && !resources.softwareInventory.some((tool) => /tensorflow|keras|scikit-learn/i.test(tool))
        ? ["A suitable ML library, if the exploration needs model training."]
        : []),
    ],
    hardware,
    dataset: requiresDataset
      ? "Use a small, appropriately licensed public dataset or a tiny synthetic sample. Confirm availability and terms before use."
      : "No external dataset is required; use a worked example or small local sample if useful.",
    deliverable: isMultiDay
      ? "A continuing project checkpoint: a working slice or research note, documented decisions, and the next-session plan."
      : durationMinutes <= 20
        ? "A short note with one finding, one limitation, and a next question."
        : "A concise, reproducible result with a short explanation of the method and what you learned.",
    steps,
    learningOutcomes: [
      `Describe the central idea of ${selection.technical.subtopic}.`,
      `Explain one way it could apply to ${selection.application.subtopic}.`,
      "Identify a limitation or a sensible next experiment.",
    ],
    resources: [
      `Documentation search: "${selection.technical.subtopic} official documentation"`,
      `Research search: "${selection.technical.subtopic} ${selection.application.subtopic}"`,
    ],
    status: "active",
    signature: createSignature(selection),
    subjectSignature: createSubjectSignature(selection),
    createdAt: new Date().toISOString(),
  };
}

export function validateTaxonomyCategories(nodes: TaxonomyNode[]): boolean {
  const categories = nodes.map((entry) => entry.category);
  return new Set(categories).size === categories.length &&
    nodes.every((entry) => entry.subtopics.length > 0);
}
