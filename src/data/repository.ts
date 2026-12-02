import type { Mission } from "../types";
import { createSignature, createSubjectSignature } from "../engine/missionGenerator";
import Database from "@tauri-apps/plugin-sql";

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
  if (!database && "__TAURI_INTERNALS__" in window) {
    database = await Database.load("sqlite:four_wheels.db");
  }
  return database;
}

export interface RuvaSettings {
  strictMode: boolean;
  difficulty: "Adaptive" | "Beginner" | "Intermediate" | "Advanced";
  discoveryMode: boolean;
}

export const repository = {
  async initialize() {
    const db = await getDatabase();
    if (!db) return;
    const rows = await db.select<Array<Record<string, unknown>>>("SELECT payload, status, completed_at FROM missions ORDER BY created_at DESC");
    if (rows.length) {
      const missions = rows.map((row) => ({
        ...(JSON.parse(String(row.payload)) as Mission),
        status: String(row.status) as Mission["status"],
        completedAt: row.completed_at ? String(row.completed_at) : undefined,
      }));
      writeLocal(missionKey, missions);
    }
    const historyRows = await db.select<Array<Record<string, unknown>>>("SELECT payload FROM history ORDER BY created_at DESC");
    if (historyRows.length) {
      writeLocal(historyKey, historyRows.map((row) => JSON.parse(String(row.payload)) as Mission));
    }
  },

  getMissions(): Mission[] {
    return readLocal<Mission[]>(missionKey, []);
  },

  async saveMission(mission: Mission) {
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
         ON CONFLICT(id) DO UPDATE SET status=excluded.status,payload=excluded.payload,completed_at=excluded.completed_at`,
        [mission.id,mission.title,mission.selection.technical,mission.selection.application,mission.selection.activity,mission.selection.duration,
         mission.difficulty,mission.status,JSON.stringify(mission),mission.signature,mission.subjectSignature,mission.createdAt,mission.completedAt ?? null],
      );
    }
    await this.recordDiscovery(mission);
  },

  async recordDiscovery(mission: Mission) {
    const signature = mission.signature || createSignature(mission.selection);
    const history = this.getHistory();
    if (!history.some((item) => item.signature === signature)) {
      history.unshift({ ...mission, signature });
      writeLocal(historyKey, history);
    }
    const db = await getDatabase();
    if (db) {
      await db.execute(
        `INSERT INTO history (id,signature,payload,created_at)
         SELECT $1,$2,$3,$4
         WHERE NOT EXISTS (SELECT 1 FROM history WHERE signature = $2)`,
        [crypto.randomUUID(),signature,JSON.stringify({ ...mission, signature }),mission.createdAt],
      );
    }
  },

  getHistory(): Mission[] {
    return readLocal<Mission[]>(historyKey, []);
  },

  getSignatures() {
    const history = this.getHistory();
    return {
      all: new Set(history.map((item) => item.signature)),
      subjects: new Set(history.map((item) => item.subjectSignature || createSubjectSignature(item.selection))),
    };
  },

  async resetHistory() {
    writeLocal(historyKey, []);
    const db = await getDatabase();
    if (db) await db.execute("DELETE FROM history");
  },

  getSettings(): RuvaSettings {
    return readLocal<RuvaSettings>(settingsKey, {
      strictMode: false,
      difficulty: "Adaptive",
      discoveryMode: true,
    });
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

  getMissionSignatureHistory() {
    return this.getHistory().map((mission) => ({
      signature: mission.signature || createSignature(mission.selection),
      subjectSignature: mission.subjectSignature,
    }));
  },
};
