import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Settings, LockKeyhole, UnlockKeyhole, RotateCw, Bookmark, RefreshCw, Play, ChevronDown, X, Trash2, Clock3, Gauge, Cpu, CircleAlert } from "lucide-react";
import "./App.css";
import type { Difficulty, Mission, MissionStatus, WheelSelection } from "./types";
import { technicalTaxonomy, applicationTaxonomy, activityTaxonomy, durationOptions, flattenTaxonomy } from "./data/taxonomies";
import { buildMission, generateSelection } from "./engine/missionGenerator";
import { repository } from "./data/repository";

const wheels: { key: keyof WheelSelection; label: string; options: string[] }[] = [
  { key: "technical", label: "Technical Domain", options: flattenTaxonomy(technicalTaxonomy) },
  { key: "application", label: "Application Domain", options: flattenTaxonomy(applicationTaxonomy) },
  { key: "activity", label: "Activity", options: flattenTaxonomy(activityTaxonomy) },
  { key: "duration", label: "Duration", options: durationOptions },
];

const initialSelection: WheelSelection = {
  technical: "Prompt Engineering",
  application: "Scientific Research",
  activity: "Build a Prototype",
  duration: "1–2 hours",
};

function App() {
  const [selection, setSelection] = useState(initialSelection);
  const [locks, setLocks] = useState<Partial<Record<keyof WheelSelection, boolean>>>({});
  const [spinning, setSpinning] = useState<Partial<Record<keyof WheelSelection, boolean>>>({});
  const [mission, setMission] = useState<Mission | null>(null);
  const [history, setHistory] = useState<Mission[]>([]);
  const [saved, setSaved] = useState<Mission[]>([]);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [error, setError] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("Intermediate");
  const [settings, setSettings] = useState(repository.getSettings());

  useEffect(() => {
    repository.initialize().finally(() => {
      setHistory(repository.getHistory());
      setSaved(repository.getMissions().filter((item) => item.status === "saved"));
    });
  }, []);

  const spin = (only?: keyof WheelSelection) => {
    setError("");
    setMission(null);
    setExpanded(false);
    const signatures = repository.getSignatures();
    try {
      const next = generateSelection(signatures.all, signatures.subjects, settings.strictMode, locks, selection);
      const keys = only ? [only] : wheels.map((wheel) => wheel.key).filter((key) => !locks[key]);
      keys.forEach((key) => setSpinning((current) => ({ ...current, [key]: true })));
      window.setTimeout(() => {
        void (async () => {
          const generated = buildMission(next, difficulty);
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
    setMission(updated);
    await repository.saveMission(updated);
    setHistory(repository.getHistory());
    setSaved(repository.getMissions().filter((item) => item.status === "saved"));
  };

  const lockSelections = () => {
    setLocks({ technical: true, application: true, activity: true, duration: true });
  };

  const clearHistory = async () => {
    if (!window.confirm("Clear every generated roulette combination?")) return;
    await repository.resetHistory();
    setHistory([]);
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
                      key={selection[wheel.key]}
                      initial={{ y: -30, opacity: 0, rotate: -8 }}
                      animate={{ y: 0, opacity: 1, rotate: 0 }}
                      exit={{ y: 30, opacity: 0, rotate: 8 }}
                      transition={{ duration: 0.36, ease: "easeOut" }}
                    >
                      {selection[wheel.key]}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              <button className="individual-spin" onClick={() => spin(wheel.key)} disabled={Boolean(locks[wheel.key])}>
                <RotateCw size={14} />{locks[wheel.key] ? "Locked" : "Spin"}
              </button>
            </motion.article>
          ))}
        </section>

        <div className="ride-action">
          <motion.button whileTap={{ scale: 0.985 }} className="ride-button" onClick={() => spin()} disabled={Object.values(spinning).some(Boolean)}>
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
                  <span>{mission.selection.technical}</span><span>{mission.selection.application}</span>
                  <span><Gauge size={12} />{mission.difficulty}</span><span><Clock3 size={12} />{mission.selection.duration}</span>
                </div>
              </div>
              <div className="mission-actions">
                <button className="explore-button" onClick={() => saveMission("active")}><Play size={14} />Explore This</button>
                <button onClick={() => saveMission("saved")}><Bookmark size={14} />Save</button>
                <button onClick={regenerate}><RefreshCw size={14} />Regenerate</button>
                <button onClick={lockSelections}><LockKeyhole size={14} />Lock These</button>
              </div>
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
                  <span>{item.selection.technical}</span>
                  <small>{item.selection.activity} · {item.selection.duration}</small>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>

      {settingsOpen && <SettingsModal
        settings={settings}
        difficulty={difficulty}
        onDifficulty={setDifficulty}
        onClose={() => setSettingsOpen(false)}
        onClear={clearHistory}
        onChange={async (next) => { setSettings(next); await repository.saveSettings(next); }}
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
  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <motion.section className="modal" role="dialog" aria-modal="true" initial={{ scale: 0.97, y: 8 }} animate={{ scale: 1, y: 0 }}>
        <header><div><span>Preferences</span><h2>Settings</h2></div><button onClick={onClose}><X size={17} /></button></header>
        <div className="settings-section">
          <h3>Difficulty</h3>
          <div className="choice-row">{(["Beginner","Intermediate","Advanced"] as Difficulty[]).map((value) => <button key={value} className={difficulty === value ? "selected" : ""} onClick={() => onDifficulty(value)}>{value}</button>)}</div>
        </div>
        <div className="settings-section">
          <h3>Interest preferences</h3>
          <div className="choice-row"><button className="selected">Balanced</button><button>Curious discovery</button><button>Familiar topics</button></div>
        </div>
        <div className="settings-section toggle-section">
          <div><h3>Strict duplicate prevention</h3><p>Do not repeat the same subject and activity even when duration changes.</p></div>
          <button className={settings.strictMode ? "switch on" : "switch"} onClick={() => onChange({ ...settings, strictMode: !settings.strictMode })}><span /></button>
        </div>
        <div className="settings-section resource-list">
          <h3>Installed tools</h3>
          <p>Python · TensorFlow · Keras · scikit-learn · Windows</p>
          <h3>Hardware</h3>
          <p><Cpu size={14} /> Acer Swift Go 14 · Robotico Ultimate Mega 2560 R3</p>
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

export default App;
