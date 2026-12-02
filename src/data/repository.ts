import Database from "@tauri-apps/plugin-sql";
import type { Mission, TopicSelection, WheelSelection } from "../types";
import {
  activityTaxonomy,
  applicationTaxonomy,
  createExplorationSignature,
  flattenTaxonomy,
  technicalTaxonomy,
  type TaxonomyNode,
} from "./taxonomies";
import { createSignature, createSubjectSignature } from "../engine/missionGenerator";

const missionKey = "ruvalab.missions";
const historyKey = "ruvalab.history";
const settingsKey = "ruvalab.settings";

function readLocal<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) as T : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

let database: Database | null = null;

async function getDatabase() {
  if (!database && typeof window !== "undefined" && "__TAURI_INTERNALS__" in window) {
    database = await Database.load("sqlite:four_wheels.db");
  }
  return database;
}

export interface RuvaSettings {
  strictMode: boolean;
  difficulty: "Adaptive" | "Beginner" | "Intermediate" | "Advanced";
  discoveryMode: boolean;
  softwareInventory: string[];
  hardwareInventory: string[];
}

function findLegacyChoice(value: unknown, taxonomy: TaxonomyNode[]): TopicSelection {
  if (value && typeof value === "object") {
    const choice = value as Partial<TopicSelection>;
    if (typeof choice.category === "string" && typeof choice.subtopic === "string") {
      return { category: choice.category, subtopic: choice.subtopic };
    }
  }

  const subtopic = typeof value === "string" ? value : "Unknown topic";
  return flattenTaxonomy(taxonomy).find((choice) => choice.subtopic === subtopic) ??
    { category: "Previously explored", subtopic };
}

function legacyDurationMinutes(duration: string): number {
  switch (duration) {
    case "10–20 minutes": return 15;
    case "30–45 minutes": return 37;
    case "1 hour": return 60;
    case "1–2 hours": return 90;
    case "2–4 hours": return 180;
    case "4–6 hours": return 300;
    case "Multi-day project": return 60;
    default: return 30;
  }
}

export function normalizeMission(value: unknown): Mission {
  const raw = value && typeof value === "object" ? value as Partial<Mission> : {};
  const oldSelection = raw.selection as Partial<WheelSelection> | undefined;
  const duration = typeof oldSelection?.duration === "string" ? oldSelection.duration : "1 hour";
  const selection: WheelSelection = {
    technical: findLegacyChoice(oldSelection?.technical, technicalTaxonomy),
    application: findLegacyChoice(oldSelection?.application, applicationTaxonomy),
    activity: findLegacyChoice(oldSelection?.activity, activityTaxonomy),
    duration,
  };
  const completedAt = typeof raw.completedAt === "string" ? raw.completedAt : undefined;

  return {
    ...raw,
    id: typeof raw.id === "string" ? raw.id : crypto.randomUUID(),
    title: typeof raw.title === "string" ? raw.title : `${selection.activity.subtopic}: ${selection.technical.subtopic}`,
    selection,
    durationMinutes: typeof raw.durationMinutes === "number" && Number.isFinite(raw.durationMinutes)
      ? raw.durationMinutes
      : legacyDurationMinutes(duration),
    difficulty: raw.difficulty ?? "Beginner",
    explanation: raw.explanation ?? `Explore ${selection.technical.subtopic} in ${selection.application.subtopic}.`,
    relevance: raw.relevance ?? "",
    prerequisites: raw.prerequisites ?? [],
    software: raw.software ?? [],
    hardware: raw.hardware ?? [],
    dataset: raw.dataset ?? "",
    deliverable: raw.deliverable ?? "",
    steps: raw.steps ?? [],
    learningOutcomes: raw.learningOutcomes ?? [],
    resources: raw.resources ?? [],
    status: raw.status ?? "active",
    signature: createExplorationSignature(selection.technical, selection.application, selection.activity, duration),
    subjectSignature: createSubjectSignature(selection),
    createdAt: raw.createdAt ?? new Date(0).toISOString(),
    completedAt,
  } as Mission;
}

export const repository = {
  async initialize() {
    const db = await getDatabase();
    if (!db) return;
    const rows = await db.select<Array<Record<string, unknown>>>("SELECT payload, status, completed_at FROM missions ORDER BY created_at DESC");
    if (rows.length) {
      const missions = rows.map((row) => {
        const mission = normalizeMission(JSON.parse(String(row.payload)));
        return {
          ...mission,
          status: String(row.status) as Mission["status"],
          completedAt: row.completed_at ? String(row.completed_at) : mission.completedAt,
        };
      });
      writeLocal(missionKey, missions);
    }
    const historyRows = await db.select<Array<Record<string, unknown>>>("SELECT payload FROM history ORDER BY created_at DESC");
    if (historyRows.length) {
      writeLocal(historyKey, historyRows.map((row) => normalizeMission(JSON.parse(String(row.payload)))));
    }
  },

  getMissions(): Mission[] {
    return readLocal<unknown[]>(missionKey, []).map(normalizeMission);
  },

  async saveMission(input: Mission) {
    const mission = normalizeMission(input);
    const missions = this.getMissions();
    const index = missions.findIndex((item) => item.id === mission.id);
    if (index >= 0) missions[index] = mission;
    else missions.unshift(mission);
    writeLocal(missionKey, missions);

    const db = await getDatabase();
    if (db) {
      await db.execute(
        `INSERT INTO missions (id,title,technical,application,activity,duration,difficulty,status,payload,signature,subject_signature,created_at,completed_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
         ON CONFLICT(id) DO UPDATE SET status=excluded.status,payload=excluded.payload,signature=excluded.signature,subject_signature=excluded.subject_signature,completed_at=excluded.completed_at`,
        [
          mission.id, mission.title, mission.selection.technical.subtopic,
          mission.selection.application.subtopic, mission.selection.activity.subtopic,
          mission.selection.duration, mission.difficulty, mission.status,
          JSON.stringify(mission), mission.signature, mission.subjectSignature,
          mission.createdAt, mission.completedAt ?? null,
        ],
      );
    }
    await this.recordDiscovery(mission);
  },

  async recordDiscovery(input: Mission) {
    const mission = normalizeMission(input);
    const history = this.getHistory();
    const index = history.findIndex((item) => item.signature === mission.signature);
    if (index >= 0) history[index] = { ...history[index], ...mission };
    else history.unshift(mission);
    writeLocal(historyKey, history);

    const db = await getDatabase();
    if (db) {
      await db.execute(
        `INSERT INTO history (id,signature,payload,created_at)
         SELECT $1,$2,$3,$4
         WHERE NOT EXISTS (SELECT 1 FROM history WHERE signature = $2)`,
        [mission.id, mission.signature, JSON.stringify(mission), mission.createdAt],
      );
      await db.execute(
        "UPDATE history SET payload=$1 WHERE signature=$2",
        [JSON.stringify(mission), mission.signature],
      );
    }
  },

  getHistory(): Mission[] {
    return readLocal<unknown[]>(historyKey, []).map(normalizeMission);
  },

  getSignatures() {
    const history = this.getHistory();
    return {
      all: new Set(history.map((item) => item.signature || createSignature(item.selection))),
      subjects: new Set(history.map((item) => item.subjectSignature || createSubjectSignature(item.selection))),
    };
  },

  async resetHistory() {
    writeLocal(historyKey, []);
    const db = await getDatabase();
    if (db) await db.execute("DELETE FROM history");
  },

  getSettings(): RuvaSettings {
    const defaults: RuvaSettings = {
      strictMode: false,
      difficulty: "Adaptive",
      discoveryMode: true,
      softwareInventory: ["Python", "TensorFlow", "Keras", "scikit-learn"],
      hardwareInventory: ["Acer Swift Go 14 Windows laptop", "Robotico Ultimate Mega 2560 R3 starter kit"],
    };
    const stored = readLocal<Partial<RuvaSettings>>(settingsKey, {});
    return {
      ...defaults,
      ...stored,
      softwareInventory: stored.softwareInventory ?? defaults.softwareInventory,
      hardwareInventory: stored.hardwareInventory ?? defaults.hardwareInventory,
    };
  },

  async saveSettings(settings: RuvaSettings) {
    writeLocal(settingsKey, settings);
    const db = await getDatabase();
    if (db) {
      await db.execute(
        "INSERT INTO settings (key,value) VALUES ('ruvalab_settings',$1) ON CONFLICT(key) DO UPDATE SET value=excluded.value",
        [JSON.stringify(settings)],
      );
    }
  },
};
