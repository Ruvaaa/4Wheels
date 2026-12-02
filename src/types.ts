export type Difficulty = "Beginner" | "Intermediate" | "Advanced";
export type MissionStatus = "active" | "saved" | "completed" | "abandoned";
export type Page =
  | "Discover"
  | "My Missions"
  | "Research Library"
  | "Exploration History"
  | "My Progress"
  | "Hardware Lab"
  | "Settings";

export interface TaxonomyNode {
  category: string;
  subtopics: string[];
}

export interface TopicSelection {
  category: string;
  subtopic: string;
}

export interface WheelSelection {
  technical: TopicSelection;
  application: TopicSelection;
  activity: TopicSelection;
  duration: string;
}

export interface Mission {
  id: string;
  title: string;
  selection: WheelSelection;
  durationMinutes: number;
  difficulty: Difficulty;
  explanation: string;
  relevance: string;
  prerequisites: string[];
  software: string[];
  hardware: string[];
  dataset: string;
  deliverable: string;
  steps: string[];
  learningOutcomes: string[];
  resources: string[];
  status: MissionStatus;
  signature: string;
  subjectSignature: string;
  createdAt: string;
  completedAt?: string;
}

export interface HardwareItem {
  id: string;
  name: string;
  kind: "hardware" | "software";
  owned: boolean;
}
