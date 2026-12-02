import { beforeEach, describe, expect, it } from "vitest";
import {
  activityTaxonomy,
  applicationTaxonomy,
  createTimerState,
  createExplorationSignature,
  durationOptions,
  explorationTimerReducer,
  formatTime,
  flattenTaxonomy,
  getDurationMinutes,
  technicalTaxonomy,
} from "../data/taxonomies";
import { normalizeMission, repository } from "../data/repository";
import type { Mission, WheelSelection } from "../types";
import {
  buildMission,
  createSignature,
  createSubjectSignature,
  generateSelection,
  isCompatible,
  validateTaxonomyCategories,
} from "./missionGenerator";

const selection: WheelSelection = {
  technical: { category: "DEEP LEARNING", subtopic: "CNNs" },
  application: { category: "AGRICULTURE", subtopic: "Plant Disease Detection" },
  activity: { category: "LEARNING", subtopic: "Learn a Concept" },
  duration: "1 hour",
};

function findTopic(taxonomy: typeof technicalTaxonomy, subtopic: string) {
  const topic = flattenTaxonomy(taxonomy).find((item) => item.subtopic === subtopic);
  if (!topic) throw new Error(`Missing test topic ${subtopic}`);
  return topic;
}

describe("taxonomy-aware exploration engine", () => {
  it("preserves unique category ids and non-empty subtopic lists", () => {
    for (const taxonomy of [technicalTaxonomy, applicationTaxonomy, activityTaxonomy]) {
      expect(validateTaxonomyCategories(taxonomy)).toBe(true);
    }
  });

  it("includes each selected category and subtopic in the exact signature", () => {
    const changedCategory = {
      ...selection,
      technical: { ...selection.technical, category: "OTHER DEEP LEARNING" },
    };
    const changedDuration = { ...selection, duration: "2–4 hours" };
    expect(createSignature(selection)).not.toBe(createSignature(changedCategory));
    expect(createSignature(selection)).not.toBe(createSignature(changedDuration));
    expect(createSignature(selection)).toBe(
      createExplorationSignature(selection.technical, selection.application, selection.activity, selection.duration),
    );
    expect(createSubjectSignature(selection)).not.toContain(selection.duration);
  });

  it("rejects hardware activities that have no plausible hardware context", () => {
    const textTopic = findTopic(technicalTaxonomy, "Text Classification");
    const languageDomain = findTopic(applicationTaxonomy, "Language Preservation");
    const circuitActivity = findTopic(activityTaxonomy, "Build a Circuit");
    expect(isCompatible({
      ...selection,
      technical: textTopic,
      application: languageDomain,
      activity: circuitActivity,
    })).toBe(false);
  });

  it("generates unseen exact combinations and honors locked choices", () => {
    const history = new Set<string>();
    const subjects = new Set<string>();
    let previous: WheelSelection = selection;
    for (let index = 0; index < 20; index += 1) {
      const generated = generateSelection(history, subjects, false);
      expect(history.has(createSignature(generated))).toBe(false);
      history.add(createSignature(generated));
      subjects.add(createSubjectSignature(generated));
      previous = generated;
    }
    const locked = generateSelection(history, subjects, false, {
      technical: true,
      application: true,
      duration: true,
    }, previous);
    expect(locked.technical).toEqual(previous.technical);
    expect(locked.application).toEqual(previous.application);
    expect(locked.duration).toBe(previous.duration);
  });

  it("maps duration choices to the requested timer range", () => {
    expect(durationOptions).toContain("Multi-day project");
    expect(getDurationMinutes("1 hour")).toBe(60);
    expect(getDurationMinutes("Multi-day project")).toBe(60);
    expect(getDurationMinutes("10–20 minutes")).toBeGreaterThanOrEqual(10);
    expect(getDurationMinutes("10–20 minutes")).toBeLessThanOrEqual(20);
    expect(getDurationMinutes("30–45 minutes")).toBeGreaterThanOrEqual(30);
    expect(getDurationMinutes("30–45 minutes")).toBeLessThanOrEqual(45);
    expect(getDurationMinutes("1–2 hours")).toBeGreaterThanOrEqual(60);
    expect(getDurationMinutes("1–2 hours")).toBeLessThanOrEqual(120);
    expect(getDurationMinutes("2–4 hours")).toBeGreaterThanOrEqual(120);
    expect(getDurationMinutes("2–4 hours")).toBeLessThanOrEqual(240);
    expect(getDurationMinutes("4–6 hours")).toBeGreaterThanOrEqual(240);
    expect(getDurationMinutes("4–6 hours")).toBeLessThanOrEqual(360);
    expect(() => getDurationMinutes("unknown")).toThrow(RangeError);
  });

  it("formats time and keeps short explorations small and multi-day work ongoing", () => {
    expect(formatTime(0)).toBe("00:00");
    expect(formatTime(62)).toBe("01:02");
    const short = buildMission({ ...selection, duration: "10–20 minutes" });
    expect(short.durationMinutes).toBeGreaterThanOrEqual(10);
    expect(short.durationMinutes).toBeLessThanOrEqual(20);
    expect(short.steps.length).toBeLessThanOrEqual(2);
    const multiDay = buildMission({ ...selection, duration: "Multi-day project" });
    expect(multiDay.durationMinutes).toBe(60);
    expect(multiDay.explanation).toContain("one 60-minute work session");
    expect(multiDay.deliverable).toContain("continuing project checkpoint");
  });

  it("supports timer start, pause, resume, expiration, continue, and reset transitions", () => {
    let timer = createTimerState(1);
    timer = explorationTimerReducer(timer, { type: "start" });
    expect(timer.status).toBe("running");
    timer = explorationTimerReducer(timer, { type: "tick" });
    expect(timer.remainingSeconds).toBe(59);
    timer = explorationTimerReducer(timer, { type: "pause" });
    expect(explorationTimerReducer(timer, { type: "tick" })).toEqual(timer);
    timer = explorationTimerReducer(timer, { type: "resume" });
    for (let second = 0; second < 59; second += 1) {
      timer = explorationTimerReducer(timer, { type: "tick" });
    }
    expect(timer.status).toBe("finished");
    expect(timer.remainingSeconds).toBe(0);
    expect(timer.hasExpired).toBe(true);
    timer = explorationTimerReducer(timer, { type: "continue" });
    expect(timer.status).toBe("finished");
    expect(timer.hasExpired).toBe(false);
    timer = explorationTimerReducer(timer, { type: "reset" });
    expect(timer.status).toBe("idle");
    expect(timer.remainingSeconds).toBe(60);
    expect(timer.hasExpired).toBe(false);
  });
});

describe("completed exploration persistence", () => {
  const values = new Map<string, string>();
  const localStorageMock = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value); },
    removeItem: (key: string) => { values.delete(key); },
  };

  beforeEach(() => {
    values.clear();
    Object.defineProperty(globalThis, "localStorage", { configurable: true, value: localStorageMock });
  });

  it("preserves completion status and timestamp on reload", async () => {
    const completedAt = "2026-12-02T18:00:00.000Z";
    const mission: Mission = {
      ...buildMission(selection),
      status: "completed",
      completedAt,
    };
    await repository.saveMission(mission);
    const reloaded = repository.getMissions()[0];
    expect(reloaded.status).toBe("completed");
    expect(reloaded.completedAt).toBe(completedAt);
    expect(reloaded.selection.technical).toEqual(selection.technical);
    expect(repository.getHistory()).toHaveLength(1);
    expect(repository.getHistory()[0].status).toBe("completed");
    expect(repository.getSignatures().all.has(createSignature(selection))).toBe(true);
  });

  it("normalizes legacy string-only selections without losing their history identity", () => {
    const migrated = normalizeMission({
      id: "legacy-id",
      title: "Old exploration",
      selection: {
        technical: "Prompt Engineering",
        application: "Exoplanet Detection",
        activity: "Read a Research Paper",
        duration: "30–45 minutes",
      },
    });
    expect(migrated.selection.technical.category).toBe("LLMS AND GENERATIVE AI");
    expect(migrated.selection.application.category).toBe("SPACE EXPLORATION AND ASTRONOMY");
    expect(migrated.durationMinutes).toBe(37);
  });
});
