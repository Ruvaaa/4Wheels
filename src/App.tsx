import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Settings, LockKeyhole, UnlockKeyhole, RotateCw, Bookmark, RefreshCw, Play, ChevronDown, X, Trash2, Clock3, Gauge, CircleAlert, Check } from "lucide-react";
import "./App.css";
import type { Difficulty, Mission, MissionStatus, TaxonomyNode, TopicSelection, WheelSelection } from "./types";
import { technicalTaxonomy, applicationTaxonomy, activityTaxonomy, durationOptions, flattenTaxonomy, useExplorationTimer } from "./data/taxonomies";
import { buildMission, generateSelection } from "./engine/missionGenerator";
import { repository } from "./data/repository";

type TopicWheelKey = "technical" | "application" | "activity";
type RouletteWheel =
  | { key: TopicWheelKey; label: string; options: TopicSelection[] }
  | { key: "duration"; label: string; options: readonly string[] };

const wheels: RouletteWheel[] = [
  { key: "technical", label: "Technical Domain", options: flattenTaxonomy(technicalTaxonomy) },
  { key: "application", label: "Application Domain", options: flattenTaxonomy(applicationTaxonomy) },
  { key: "activity", label: "Activity", options: flattenTaxonomy(activityTaxonomy) },
  { key: "duration", label: "Duration", options: durationOptions },
];

function findInitialTopic(taxonomy: TaxonomyNode[], subtopic: string): TopicSelection {
  const topic = flattenTaxonomy(taxonomy).find((item) => item.subtopic === subtopic);
  if (!topic) throw new Error(`Missing initial taxonomy topic: ${subtopic}`);
  return topic;
}

const initialSelection: WheelSelection = {
  technical: findInitialTopic(technicalTaxonomy, "Prompt Engineering"),
  application: findInitialTopic(applicationTaxonomy, "Exoplanet Detection"),
  activity: findInitialTopic(activityTaxonomy, "Build a Prototype"),
  duration: "1–2 hours",
};

function App() {
  const [selection, setSelection] = useState(initialSelection);
  const [locks, setLocks] = useState<Partial<Record<keyof WheelSelection, boolean>>>({});
  const [spinning, setSpinning] = useState<Partial<Record<keyof WheelSelection, boolean>>>({});
  const [mission, setMission] = useState<Mission | null>(null);
  const [history, setHistory] = useState<Mission[]>([]);
  const [saved, setSaved] = useState<Mission[]>([]);
  const [ready, setReady] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [error, setError] = useState("");
  const [settings, setSettings] = useState(repository.getSettings());
  const [difficulty, setDifficulty] = useState<Difficulty>(
    settings.difficulty === "Adaptive" ? "Intermediate" : settings.difficulty,
  );

  useEffect(() => {
    repository.initialize().then(() => {
      setHistory(repository.getHistory());
      setSaved(repository.getMissions().filter((item) => item.status === "saved"));
      setReady(true);
    }).catch((caught: unknown) => {
      setError(caught instanceof Error ? caught.message : "Could not load saved explorations.");
    });
  }, []);

  const spin = (only?: keyof WheelSelection) => {
    setError("");
    setMission(null);
    setExpanded(false);
    const signatures = repository.getSignatures();
    try {
      const effectiveLocks = { ...locks };
      if (only) {
        for (const wheel of wheels) {
          if (wheel.key !== only) effectiveLocks[wheel.key] = true;
        }
      }
      const next = generateSelection(signatures.all, signatures.subjects, settings.strictMode, effectiveLocks, selection);
      const keys = only ? [only] : wheels.map((wheel) => wheel.key).filter((key) => !locks[key]);
      keys.forEach((key) => setSpinning((current) => ({ ...current, [key]: true })));
      window.setTimeout(() => {
        void (async () => {
          const generated = buildMission(next, difficulty, {
            softwareInventory: settings.softwareInventory,
            hardwareInventory: settings.hardwareInventory,
          });
          await repository.recordDiscovery(generated);
          setSelection(next);
          setSpinning({});
          setMission(generated);
          setHistory(repository.getHistory());
        })().catch((caught: unknown) => {
          setSpinning({});
          setError(caught instanceof Error ? caught.message : "Could not save this discovery.");
        });
      }, 900);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not find a new combination.");
    }
  };

  const regenerate = () => spin();

  const saveMission = async (status: MissionStatus = "saved") => {
    if (!mission) return;
    const updated = { ...mission, status };
    try {
      await repository.saveMission(updated);
      setMission(updated);
      setHistory(repository.getHistory());
      setSaved(repository.getMissions().filter((item) => item.status === "saved"));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save this exploration.");
    }
  };

  const completeMission = async () => {
    if (!mission || mission.status === "completed") return;
    const updated = { ...mission, status: "completed" as const, completedAt: new Date().toISOString() };
    try {
      await repository.saveMission(updated);
      setMission(updated);
      setHistory(repository.getHistory());
      setSaved(repository.getMissions().filter((item) => item.status === "saved"));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not mark this exploration completed.");
    }
  };

  const lockSelections = () => {
    setLocks({ technical: true, application: true, activity: true, duration: true });
  };

  const clearHistory = async () => {
    if (!window.confirm("Clear every generated roulette combination?")) return;
    try {
      await repository.resetHistory();
      setHistory([]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not clear roulette history.");
    }
  };

  const changeSettings = async (next: ReturnType<typeof repository.getSettings>) => {
    try {
      await repository.saveSettings(next);
      setSettings(next);
      if (next.difficulty !== "Adaptive") setDifficulty(next.difficulty);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save settings.");
    }
  };

  const changeDifficulty = (value: Difficulty) => {
    setDifficulty(value);
    void changeSettings({ ...settings, difficulty: value });
  };

  return (
    <div className="four-wheels-app">
      <header className="app-header">
        <div className="wordmark"><span className="wordmark-mark">4</span><strong>4Wheels</strong></div>
        <div className="header-actions">
          {saved.length > 0 && <button className="saved-button" onClick={() => setSavedOpen(true)}>Saved <span>{saved.length}</span></button>}
          <button className="gear-button" aria-label="Open settings" onClick={() => setSettingsOpen(true)}><Settings size={18} /></button>
        </div>
      </header>

      <main className={mission ? "main-content with-result" : "main-content"}>
        <section className="intro">
          <h1>What are we exploring today?</h1>
          <p>Four wheels. Endless possibilities.</p>
        </section>

        {error && <div className="error-line"><CircleAlert size={15} />{error}</div>}

        <section className="roulette" aria-label="Four roulette wheels">
          {wheels.map((wheel, index) => (
            <motion.article className={`dial ${spinning[wheel.key] ? "spinning" : ""}`} key={wheel.key} layout>
              <div className="dial-label">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{wheel.label}</p>
              </div>
              <div className="dial-face">
                <div className="dial-ring">
                  <button
                    className={`lock-button ${locks[wheel.key] ? "locked" : ""}`}
                    aria-label={locks[wheel.key] ? `Unlock ${wheel.label}` : `Lock ${wheel.label}`}
                    onClick={() => setLocks((current) => ({ ...current, [wheel.key]: !current[wheel.key] }))}
                  >
                    {locks[wheel.key] ? <LockKeyhole size={14} /> : <UnlockKeyhole size={14} />}
                  </button>
                  <AnimatePresence mode="wait">
                    <motion.div
                      className="dial-value"
                      key={wheel.key === "duration" ? selection.duration : `${selection[wheel.key].category}:${selection[wheel.key].subtopic}`}
                      initial={{ y: -30, opacity: 0, rotate: -8 }}
                      animate={{ y: 0, opacity: 1, rotate: 0 }}
                      exit={{ y: 30, opacity: 0, rotate: 8 }}
                      transition={{ duration: 0.36, ease: "easeOut" }}
                    >
                      {wheel.key === "duration" ? selection.duration : selection[wheel.key].subtopic}
                    </motion.div>
                  </AnimatePresence>
                  {wheel.key !== "duration" && <div className="dial-category">{selection[wheel.key].category}</div>}
                </div>
              </div>
              <button className="individual-spin" onClick={() => spin(wheel.key)} disabled={!ready || Boolean(locks[wheel.key])}>
                <RotateCw size={14} />{locks[wheel.key] ? "Locked" : ready ? "Spin" : "Loading"}
              </button>
            </motion.article>
          ))}
        </section>

        <div className="ride-action">
          <motion.button whileTap={{ scale: 0.985 }} className="ride-button" onClick={() => spin()} disabled={!ready || Object.values(spinning).some(Boolean)}>
            Let&apos;s Go for a Ride
          </motion.button>
          <p>Lock what you like. Spin what you don&apos;t.</p>
        </div>

        <AnimatePresence>
          {mission && (
            <motion.section className="mission-panel" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}>
              <button className="close-result" aria-label="Close result" onClick={() => setMission(null)}><X size={16} /></button>
              <div className="mission-summary">
                <div className="mission-overline">Your next exploration</div>
                <h2>{mission.title}</h2>
                <p>{mission.explanation}</p>
                <div className="mission-tags">
                  <span>{mission.selection.technical.category} · {mission.selection.technical.subtopic}</span>
                  <span>{mission.selection.application.category} · {mission.selection.application.subtopic}</span>
                  <span>{mission.selection.activity.category} · {mission.selection.activity.subtopic}</span>
                  <span><Gauge size={12} />{mission.difficulty}</span><span><Clock3 size={12} />{mission.selection.duration}</span>
                </div>
              </div>
              <div className="mission-actions">
                <button className="explore-button" onClick={() => saveMission("active")}><Play size={14} />Explore This</button>
                <button onClick={() => saveMission("saved")}><Bookmark size={14} />Save</button>
                <button onClick={regenerate}><RefreshCw size={14} />Regenerate</button>
                <button onClick={lockSelections}><LockKeyhole size={14} />Lock These</button>
                <button className={mission.status === "completed" ? "completed-action" : ""} onClick={completeMission} disabled={mission.status === "completed"}>
                  <Check size={14} />{mission.status === "completed" ? "Completed" : "Mark as completed"}
                </button>
              </div>
              <ExplorationTimer key={mission.id} durationMinutes={mission.durationMinutes} isMultiDay={mission.selection.duration === "Multi-day project"} />
              {mission.completedAt && <div className="completed-note"><Check size={13} />Completed {new Date(mission.completedAt).toLocaleString()}</div>}
              <button className="expand-button" onClick={() => setExpanded((value) => !value)}>
                {expanded ? "Hide details" : "View details"}<ChevronDown size={14} className={expanded ? "rotated" : ""} />
              </button>
              <AnimatePresence>
                {expanded && (
                  <motion.div className="mission-details" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    <div><h3>Why this is interesting</h3><p>{mission.relevance}</p></div>
                    <div><h3>Prerequisites</h3><p>{mission.prerequisites.join(" · ")}</p></div>
                    <div><h3>Resources</h3><p>{mission.software.join(" · ")}</p></div>
                    <div><h3>Hardware</h3><p>{mission.hardware.join(" · ")}</p></div>
                    <div className="detail-steps"><h3>Steps</h3>{mission.steps.map((step, index) => <p key={step}><span>{index + 1}</span>{step}</p>)}</div>
                    <div><h3>Expected outcome</h3><p>{mission.deliverable}</p></div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.section>
          )}
        </AnimatePresence>

        <section className="recent">
          <div className="recent-title">Mission history</div>
          {history.length === 0 ? (
            <div className="recent-empty">Your discoveries will appear here after your first ride.</div>
          ) : (
            <div className="recent-list">
              {history.slice(0, 4).map((item) => (
                <button key={item.id} onClick={() => setSelection(item.selection)}>
                  <span>{item.selection.technical.subtopic}</span>
                  <small>{item.selection.activity.subtopic} · {item.selection.duration}{item.status === "completed" ? " · Completed" : ""}</small>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>

      {settingsOpen && <SettingsModal
        settings={settings}
        difficulty={difficulty}
        onDifficulty={changeDifficulty}
        onClose={() => setSettingsOpen(false)}
        onClear={clearHistory}
        onChange={changeSettings}
      />}
      {savedOpen && <SavedModal saved={saved} onClose={() => setSavedOpen(false)} onOpen={(item) => { setSelection(item.selection); setMission(item); setSavedOpen(false); }} />}
    </div>
  );
}

function SettingsModal({ settings, difficulty, onDifficulty, onClose, onClear, onChange }: {
  settings: ReturnType<typeof repository.getSettings>;
  difficulty: Difficulty;
  onDifficulty: (value: Difficulty) => void;
  onClose: () => void;
  onClear: () => void;
  onChange: (next: ReturnType<typeof repository.getSettings>) => void;
}) {
  const [softwareText, setSoftwareText] = useState(settings.softwareInventory.join(", "));
  const [hardwareText, setHardwareText] = useState(settings.hardwareInventory.join(", "));

  const editInventory = (key: "softwareInventory" | "hardwareInventory", value: string) => {
    onChange({
      ...settings,
      [key]: value.split(",").map((item) => item.trim()).filter(Boolean),
    });
  };

  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <motion.section className="modal" role="dialog" aria-modal="true" initial={{ scale: 0.97, y: 8 }} animate={{ scale: 1, y: 0 }}>
        <header><div><span>Preferences</span><h2>Settings</h2></div><button onClick={onClose}><X size={17} /></button></header>
        <div className="settings-section">
          <h3>Difficulty</h3>
          <div className="choice-row">{(["Beginner","Intermediate","Advanced"] as Difficulty[]).map((value) => <button key={value} className={difficulty === value ? "selected" : ""} onClick={() => onDifficulty(value)}>{value}</button>)}</div>
        </div>
        <div className="settings-section toggle-section">
          <div><h3>Strict duplicate prevention</h3><p>Do not repeat the same subject and activity even when duration changes.</p></div>
          <button className={settings.strictMode ? "switch on" : "switch"} onClick={() => onChange({ ...settings, strictMode: !settings.strictMode })}><span /></button>
        </div>
        <div className="settings-section resource-list">
          <label><h3>Installed software</h3>
            <input value={softwareText} onChange={(event) => setSoftwareText(event.currentTarget.value)} onBlur={() => editInventory("softwareInventory", softwareText)} />
            <small>Separate tools with commas.</small>
          </label>
          <label><h3>Hardware you own</h3>
            <input value={hardwareText} onChange={(event) => setHardwareText(event.currentTarget.value)} onBlur={() => editInventory("hardwareInventory", hardwareText)} />
            <small>Kit contents are not assumed; verify individual parts before a hardware activity.</small>
          </label>
        </div>
        <button className="clear-history" onClick={onClear}><Trash2 size={14} />Clear roulette history</button>
      </motion.section>
    </motion.div>
  );
}

function SavedModal({ saved, onClose, onOpen }: { saved: Mission[]; onClose: () => void; onOpen: (mission: Mission) => void }) {
  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <motion.section className="modal saved-modal" role="dialog" aria-modal="true" initial={{ scale: 0.97, y: 8 }} animate={{ scale: 1, y: 0 }}>
        <header><div><span>For later</span><h2>Saved missions</h2></div><button onClick={onClose}><X size={17} /></button></header>
        {saved.length === 0 ? <div className="saved-empty">Nothing saved yet.</div> : <div className="saved-list">{saved.map((item) => <button key={item.id} onClick={() => onOpen(item)}><span>{item.title}</span><small>{item.selection.duration}</small></button>)}</div>}
      </motion.section>
    </motion.div>
  );
}

function ExplorationTimer({ durationMinutes, isMultiDay }: { durationMinutes: number; isMultiDay: boolean }) {
  const timer = useExplorationTimer(durationMinutes);

  return (
    <section className="exploration-timer" aria-label="Exploration timer">
      <div className="timer-readout">
        <span className="timer-label">{isMultiDay ? "WORK SESSION" : "TIME TO EXPLORE"}</span>
        <strong>{timer.formattedTime}</strong>
        <div className="timer-progress" role="progressbar" aria-valuenow={Math.round(timer.progress * 100)} aria-valuemin={0} aria-valuemax={100}>
          <span style={{ width: `${timer.progress * 100}%` }} />
        </div>
        {isMultiDay && <small>One 60-minute session, not the full project duration.</small>}
      </div>
      <div className="timer-controls">
        {timer.status === "idle" && <button onClick={timer.start}><Play size={13} />Start</button>}
        {timer.status === "running" && <button onClick={timer.pause}>Pause</button>}
        {timer.status === "paused" && <button onClick={timer.resume}><Play size={13} />Resume</button>}
        <button onClick={timer.reset}><RotateCw size={13} />Reset</button>
      </div>
      {timer.hasExpired && (
        <div className="timer-expired" role="status">
          <span>Time&apos;s up! You can keep exploring or reset the timer.</span>
          <button onClick={timer.keepExploring}>Continue exploring</button>
        </div>
      )}
    </section>
  );
}

export default App;
