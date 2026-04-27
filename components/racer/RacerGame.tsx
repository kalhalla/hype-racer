"use client";
import React, { useState, useEffect, useRef } from "react";
import { Trophy, ChevronUp, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";

const HYPE_GREEN = "#A4E132";
const HYPE_GREEN_DEEP = "#7DB322";
const HYPE_BLACK = "#0A0A0A";

const RACE_DURATION = 60;
const STORAGE_KEY = "hype-racer:leaderboard:v3";
const TRACK_WIDTH = 130;
const NUM_NPCS = 6;
const GRID_SPACING = 60;
const GRID_LATERAL = 26;

const CAR = { baseMaxSpeed: 5.6, accel: 0.075, turnRate: 0.052, offTrackDrag: 0.945, size: { w: 22, h: 38 } };

type PowerUpKey = "mfp" | "cherry" | "citric";
const POWERUPS: Record<PowerUpKey, any> = {
  mfp:    { color: "#00B8FF", glow: "#80E0FF", label: "TURBO", effect: { type: "speed", mul: 1.35, duration: 2.5 }, score: 50, timeBonus: 2 },
  cherry: { color: "#FF1F5C", glow: "#FF8FA8", label: "SURGE", effect: { type: "speed", mul: 1.60, duration: 1.4 }, score: 100, timeBonus: 1 },
  citric: { color: "#FFD700", glow: "#FFEC8B", label: "GRIP",  effect: { type: "grip", duration: 3 }, score: 75, timeBonus: 2 },
};

const NPC_LIVERIES = [
  { color: "#E53935", name: "#21" }, { color: "#1E88E5", name: "#04" }, { color: "#FDD835", name: "#11" },
  { color: "#8E24AA", name: "#33" }, { color: "#FB8C00", name: "#55" }, { color: "#00ACC1", name: "#77" },
];

type TrackKey = "lemans" | "silverstone" | "monza";

const TRACKS: Record<TrackKey, any> = {
  lemans: {
    name: "LE MANS", tagline: "The endurance classic", accent: "#FFB700",
    waypoints: [
      { x: -650, y: -350 }, { x: -400, y: -380 }, { x: -150, y: -395 }, { x: 100, y: -400 },
      { x: 350, y: -395 }, { x: 580, y: -380 }, { x: 720, y: -340 }, { x: 770, y: -260 },
      { x: 740, y: -180 }, { x: 670, y: -100 }, { x: 600, y: -30 }, { x: 560, y: 60 },
      { x: 510, y: 130 }, { x: 470, y: 160 }, { x: 530, y: 200 }, { x: 460, y: 250 },
      { x: 320, y: 280 }, { x: 200, y: 250 }, { x: 80, y: 290 }, { x: -80, y: 260 },
      { x: -240, y: 290 }, { x: -420, y: 280 }, { x: -560, y: 240 }, { x: -660, y: 160 },
      { x: -640, y: 80 }, { x: -700, y: 0 }, { x: -650, y: -90 }, { x: -700, y: -180 }, { x: -680, y: -280 },
    ],
    powerUpSpawns: [
      { x: -300, y: -390, type: "mfp" }, { x: 200, y: -400, type: "cherry" },
      { x: 500, y: -390, type: "mfp" }, { x: 750, y: -210, type: "citric" },
      { x: 600, y: 30, type: "mfp" }, { x: 0, y: 280, type: "cherry" },
      { x: -500, y: 280, type: "mfp" }, { x: -680, y: -50, type: "citric" },
    ],
  },
  silverstone: {
    name: "SILVERSTONE", tagline: "British technical", accent: "#1E5DBF",
    waypoints: [
      { x: -500, y: -340 }, { x: -300, y: -340 }, { x: -100, y: -340 }, { x: 120, y: -340 },
      { x: 320, y: -320 }, { x: 480, y: -260 }, { x: 560, y: -180 }, { x: 590, y: -80 },
      { x: 540, y: 0 }, { x: 470, y: 30 }, { x: 510, y: 110 }, { x: 560, y: 200 },
      { x: 470, y: 280 }, { x: 280, y: 320 }, { x: 60, y: 330 }, { x: -140, y: 320 },
      { x: -260, y: 280 }, { x: -310, y: 200 }, { x: -360, y: 130 }, { x: -310, y: 50 },
      { x: -390, y: -10 }, { x: -480, y: -80 }, { x: -560, y: -160 }, { x: -600, y: -240 }, { x: -560, y: -310 },
    ],
    powerUpSpawns: [
      { x: -200, y: -340, type: "mfp" }, { x: 220, y: -340, type: "cherry" },
      { x: 580, y: -130, type: "citric" }, { x: 540, y: 60, type: "mfp" },
      { x: 380, y: 310, type: "cherry" }, { x: -340, y: 90, type: "citric" },
      { x: -120, y: 330, type: "mfp" }, { x: -590, y: -180, type: "mfp" },
    ],
  },
  monza: {
    name: "MONZA", tagline: "Temple of speed", accent: "#DC0000",
    waypoints: [
      { x: -780, y: -300 }, { x: -560, y: -300 }, { x: -340, y: -300 }, { x: -120, y: -300 },
      { x: 100, y: -300 }, { x: 320, y: -300 }, { x: 480, y: -270 }, { x: 510, y: -210 },
      { x: 580, y: -190 }, { x: 690, y: -100 }, { x: 740, y: 20 }, { x: 720, y: 110 },
      { x: 660, y: 150 }, { x: 610, y: 130 }, { x: 580, y: 180 }, { x: 480, y: 220 },
      { x: 380, y: 260 }, { x: 250, y: 280 }, { x: 50, y: 290 }, { x: -150, y: 290 },
      { x: -290, y: 270 }, { x: -320, y: 220 }, { x: -380, y: 250 }, { x: -510, y: 220 },
      { x: -650, y: 160 }, { x: -740, y: 50 }, { x: -790, y: -80 }, { x: -800, y: -200 },
    ],
    powerUpSpawns: [
      { x: -500, y: -300, type: "mfp" }, { x: -100, y: -300, type: "cherry" },
      { x: 280, y: -300, type: "mfp" }, { x: 720, y: 50, type: "citric" },
      { x: 380, y: 270, type: "mfp" }, { x: -50, y: 290, type: "cherry" },
      { x: -700, y: 100, type: "citric" }, { x: -800, y: -160, type: "mfp" },
    ],
  },
};

function computeTrackInfo(track: any[]) {
  const lengths: number[] = []; let total = 0;
  for (let i = 0; i < track.length; i++) {
    const a = track[i], b = track[(i + 1) % track.length];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    lengths.push(len); total += len;
  }
  return { lengths, total };
}
for (const k of Object.keys(TRACKS) as TrackKey[]) (TRACKS[k] as any).info = computeTrackInfo(TRACKS[k].waypoints);

function distanceToPosition(distance: number, track: any[], info: any) {
  let d = ((distance % info.total) + info.total) % info.total;
  let cum = 0;
  for (let i = 0; i < track.length; i++) {
    if (cum + info.lengths[i] >= d) {
      const a = track[i], b = track[(i + 1) % track.length];
      const frac = info.lengths[i] === 0 ? 0 : (d - cum) / info.lengths[i];
      const dx = b.x - a.x, dy = b.y - a.y;
      return { x: a.x + dx * frac, y: a.y + dy * frac, angle: Math.atan2(dx, -dy), dx, dy, segLen: info.lengths[i] };
    }
    cum += info.lengths[i];
  }
  return { x: track[0].x, y: track[0].y, angle: 0, dx: 1, dy: 0, segLen: 1 };
}

function distToSegment(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len2));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function isOnTrack(x: number, y: number, track: any[], halfWidth: number) {
  let m = Infinity;
  for (let i = 0; i < track.length; i++) {
    const a = track[i], b = track[(i + 1) % track.length];
    const d = distToSegment(x, y, a.x, a.y, b.x, b.y);
    if (d < m) m = d;
  }
  return m < halfWidth;
}

function projectToTrack(x: number, y: number, track: any[], info: any) {
  let bd = Infinity, bs = 0, bt = 0;
  for (let i = 0; i < track.length; i++) {
    const a = track[i], b = track[(i + 1) % track.length];
    const dx = b.x - a.x, dy = b.y - a.y;
    const len2 = dx * dx + dy * dy;
    if (len2 === 0) continue;
    const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / len2));
    const d = Math.hypot(x - (a.x + t * dx), y - (a.y + t * dy));
    if (d < bd) { bd = d; bs = i; bt = t; }
  }
  let cum = 0;
  for (let i = 0; i < bs; i++) cum += info.lengths[i];
  return cum + bt * info.lengths[bs];
}

function gridPosition(track: any[], gridIndex: number) {
  const start = track[0], next = track[1];
  const dx = next.x - start.x, dy = next.y - start.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  const px = -uy, py = ux;
  const row = Math.floor(gridIndex / 2);
  const side = gridIndex % 2 === 0 ? 1 : -1;
  const back = -GRID_SPACING * (row + 1);
  const lateral = side * GRID_LATERAL;
  return { x: start.x + ux * back + px * lateral, y: start.y + uy * back + py * lateral, angle: Math.atan2(dx, -dy) };
}

export default function RacerGame() {
  const [screen, setScreen] = useState<"title" | "tracks" | "race" | "gameover">("title");
  const [selectedTrack, setSelectedTrack] = useState<TrackKey | null>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [finalScore, setFinalScore] = useState(0);
  const [finalPosition, setFinalPosition] = useState(7);

  // Local persistence using localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLeaderboard(JSON.parse(raw));
    } catch {}
  }, []);

  const persistScore = (initials: string) => {
    const entry = { initials: initials.toUpperCase().slice(0, 3), score: finalScore, track: selectedTrack, pos: finalPosition, ts: Date.now() };
    const next = [...leaderboard, entry].sort((a, b) => b.score - a.score).slice(0, 10);
    setLeaderboard(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
    // Also store the latest run separately so the Hub page can pick it up
    try { localStorage.setItem("hype-racer:lastRun", JSON.stringify({ ...entry, trackName: selectedTrack ? TRACKS[selectedTrack].name : null })); } catch {}
  };

  const handleRaceEnd = (score: number, position: number) => {
    setFinalScore(score);
    setFinalPosition(position);
    setScreen("gameover");
  };

  return (
    <div className="w-full overflow-hidden relative" style={{ height: "calc(100dvh - 60px)", background: HYPE_GREEN, fontFamily: "'Saira Condensed', system-ui, sans-serif", position: "relative" }}>
      <style>{`
        @keyframes hype-pulse { 0%,100% { transform: scale(1) skewX(-10deg); } 50% { transform: scale(1.04) skewX(-10deg); } }
        @keyframes hype-slide-up { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .saira-italic { font-family: 'Saira Condensed', sans-serif; font-style: italic; font-weight: 900; letter-spacing: 0.02em; }
      `}</style>
      {screen === "title" && <TitleScreen leaderboard={leaderboard} onStart={() => setScreen("tracks")} />}
      {screen === "tracks" && <TrackSelectScreen onPick={(k) => { setSelectedTrack(k); setScreen("race"); }} onBack={() => setScreen("title")} />}
      {screen === "race" && selectedTrack && <RaceScreen trackKey={selectedTrack} onEnd={handleRaceEnd} onQuit={() => setScreen("tracks")} />}
      {screen === "gameover" && <GameOverScreen score={finalScore} position={finalPosition} trackKey={selectedTrack} leaderboard={leaderboard} onPersist={persistScore} onRaceAgain={() => setScreen("race")} onTracks={() => setScreen("tracks")} onTitle={() => setScreen("title")} />}
    </div>
  );
}

function HypeLogo() {
  return <div style={{ background: HYPE_BLACK, color: "white", padding: "8px 16px", fontFamily: "Russo One, sans-serif", fontStyle: "italic", fontSize: 28, transform: "skewX(-10deg)", letterSpacing: "-0.02em" }}>HYPE</div>;
}

function CanIcon({ type, size = 36 }: { type: PowerUpKey; size?: number }) {
  const p = POWERUPS[type];
  return (
    <svg width={size} height={size * 1.5} viewBox="0 0 24 36">
      <ellipse cx="12" cy="34" rx="8" ry="1.5" fill="rgba(0,0,0,0.25)" />
      <rect x="3" y="4" width="18" height="28" rx="2" fill={HYPE_BLACK} />
      <rect x="4" y="5" width="16" height="26" rx="1.5" fill={p.color} />
      <polygon points="4,18 20,14 20,22 4,26" fill={HYPE_BLACK} opacity="0.5" />
      <ellipse cx="12" cy="4" rx="9" ry="2" fill={HYPE_BLACK} />
      <text x="12" y="20" textAnchor="middle" fontFamily="Russo One, sans-serif" fontStyle="italic" fontSize="6" fontWeight="900" fill="white">HYPE</text>
    </svg>
  );
}

function TitleScreen({ leaderboard, onStart }: { leaderboard: any[]; onStart: () => void }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-5 relative" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", padding: 20, height: "100%" }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.3, backgroundImage: `repeating-linear-gradient(45deg, transparent 0, transparent 18px, rgba(0,0,0,0.06) 18px, rgba(0,0,0,0.06) 19px)` }} />
      <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 10 }}><HypeLogo /></div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, zIndex: 10, textAlign: "center" }}>
        <div style={{ fontSize: "clamp(56px, 14vw, 112px)", lineHeight: 0.85, color: HYPE_BLACK, fontFamily: "Russo One, sans-serif", fontStyle: "italic", transform: "skewX(-10deg)", textShadow: `4px 4px 0 ${HYPE_GREEN_DEEP}` }}>RACER</div>
        <div className="saira-italic" style={{ fontSize: "clamp(14px, 3.5vw, 20px)", color: HYPE_BLACK, marginTop: 4 }}>▶ 60 SECONDS · 6 RIVALS · COLLECT THE HYPE</div>
      </div>
      <div style={{ width: "100%", maxWidth: 420, zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 8 }}>
          {(Object.entries(POWERUPS) as [PowerUpKey, any][]).map(([key, p]) => (
            <div key={key} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, animation: "hype-slide-up 0.6s ease-out" }}>
              <CanIcon type={key} size={42} />
              <div className="saira-italic" style={{ fontSize: 11, color: HYPE_BLACK }}>{p.label}</div>
            </div>
          ))}
        </div>
        <button onClick={onStart} style={{ width: "100%", background: HYPE_BLACK, color: HYPE_GREEN, padding: "20px 32px", border: `4px solid ${HYPE_BLACK}`, fontFamily: "Russo One, sans-serif", fontStyle: "italic", fontSize: 32, letterSpacing: "0.02em", transform: "skewX(-10deg)", boxShadow: `6px 6px 0 ${HYPE_GREEN_DEEP}` }}>▶ CHOOSE TRACK</button>
        {leaderboard.length > 0 && (
          <div style={{ width: "100%", background: HYPE_BLACK, padding: 12 }}>
            <div className="saira-italic" style={{ color: HYPE_GREEN, fontSize: 14, display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}><Trophy size={14} /> TOP 5</div>
            {leaderboard.slice(0, 5).map((e: any, i: number) => (
              <div key={i} className="saira-italic" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", color: "white", fontSize: 16 }}>
                <span>{i + 1}. {e.initials} <span style={{ opacity: 0.5, fontSize: 12 }}>{e.track ? `· ${TRACKS[e.track as TrackKey]?.name ?? ""}` : ""}</span></span>
                <span>{e.score.toLocaleString()}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TrackThumbnail({ waypoints, accent }: { waypoints: any[]; accent: string }) {
  const minX = Math.min(...waypoints.map(p => p.x)) - 60;
  const maxX = Math.max(...waypoints.map(p => p.x)) + 60;
  const minY = Math.min(...waypoints.map(p => p.y)) - 60;
  const maxY = Math.max(...waypoints.map(p => p.y)) + 60;
  const path = waypoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ") + " Z";
  return (
    <svg viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`} width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
      <path d={path} stroke={accent} strokeWidth="65" fill="none" strokeLinejoin="round" strokeLinecap="round" opacity="0.25" />
      <path d={path} stroke="#FFF" strokeWidth="55" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={path} stroke="#1A1A1A" strokeWidth="42" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={path} stroke="#FFF" strokeWidth="3" fill="none" strokeDasharray="14 18" />
      <circle cx={waypoints[0].x} cy={waypoints[0].y} r="22" fill={accent} />
    </svg>
  );
}

function TrackSelectScreen({ onPick, onBack }: { onPick: (k: TrackKey) => void; onBack: () => void }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: 16, gap: 12, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.3, backgroundImage: `repeating-linear-gradient(45deg, transparent 0, transparent 18px, rgba(0,0,0,0.06) 18px, rgba(0,0,0,0.06) 19px)` }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 10 }}>
        <HypeLogo />
        <button onClick={onBack} className="saira-italic" style={{ color: HYPE_BLACK, fontSize: 16, background: "transparent", border: "none" }}>✕ BACK</button>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12, zIndex: 10, marginTop: 8 }}>
        <div style={{ fontFamily: "Russo One, sans-serif", fontStyle: "italic", fontSize: "clamp(28px, 7vw, 44px)", color: HYPE_BLACK, transform: "skewX(-10deg)", display: "inline-block", textShadow: `3px 3px 0 ${HYPE_GREEN_DEEP}` }}>SELECT CIRCUIT</div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12, overflow: "auto" }}>
          {(Object.entries(TRACKS) as [TrackKey, any][]).map(([key, track]) => (
            <button key={key} onClick={() => onPick(key)}
              style={{ background: HYPE_BLACK, border: `3px solid ${HYPE_BLACK}`, boxShadow: `6px 6px 0 ${HYPE_GREEN_DEEP}`, padding: 12, display: "flex", gap: 12, alignItems: "center", textAlign: "left" }}>
              <div style={{ width: 100, height: 100, flexShrink: 0, background: "#1A1A1A", padding: 8 }}>
                <TrackThumbnail waypoints={track.waypoints} accent={track.accent} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: "Russo One, sans-serif", fontStyle: "italic", color: HYPE_GREEN, fontSize: 24, transform: "skewX(-10deg)", display: "inline-block" }}>{track.name}</div>
                <div className="saira-italic" style={{ color: "white", fontSize: 14, opacity: 0.8 }}>▶ {track.tagline}</div>
                <div className="saira-italic" style={{ color: track.accent, fontSize: 13, marginTop: 2 }}>RACE</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function RaceScreen({ trackKey, onEnd, onQuit }: { trackKey: TrackKey; onEnd: (score: number, pos: number) => void; onQuit: () => void }) {
  const trackDef = TRACKS[trackKey];
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const inputRef = useRef({ left: false, right: false });
  const stateRef = useRef<any>(null);
  const rafRef = useRef(0);
  const lastTimeRef = useRef(0);
  const [countdown, setCountdown] = useState(3);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const track = trackDef.waypoints;
    const info = trackDef.info;
    const playerStart = gridPosition(track, NUM_NPCS);
    const npcs: any[] = [];
    for (let i = 0; i < NUM_NPCS; i++) {
      const grid = gridPosition(track, i);
      const livery = NPC_LIVERIES[i];
      const lapTime = 18 + i * 0.7;
      const speed = info.total / lapTime;
      const row = Math.floor(i / 2);
      const startDistance = -GRID_SPACING * (row + 1);
      npcs.push({ ...livery, gridIdx: i, x: grid.x, y: grid.y, angle: grid.angle, speed, distance: startDistance, lateralOffset: (i % 2 === 0 ? 1 : -1) * GRID_LATERAL * 0.7 });
    }
    stateRef.current = {
      car: { ...playerStart, speed: 0 },
      track, info, camera: { x: playerStart.x, y: playerStart.y },
      powerUps: trackDef.powerUpSpawns.map((s: any) => ({ ...s, active: true, respawnAt: 0 })),
      effects: [], timeLeft: RACE_DURATION, score: 0, multiplier: 1, multiplierTimer: 0,
      now: 0, particles: [], floatTexts: [], npcs,
      playerProgress: 0, lastPlayerT: 0, playerLap: 0, position: 7, raceStarted: false,
    };
  }, [trackDef]);

  useEffect(() => {
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown(c => c - 1), 800);
      return () => clearTimeout(t);
    } else if (!running) {
      setRunning(true);
      if (stateRef.current) stateRef.current.raceStarted = true;
      lastTimeRef.current = performance.now();
    }
  }, [countdown, running]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => { if (e.key === "ArrowLeft" || e.key === "a") inputRef.current.left = true; if (e.key === "ArrowRight" || e.key === "d") inputRef.current.right = true; };
    const up = (e: KeyboardEvent) => { if (e.key === "ArrowLeft" || e.key === "a") inputRef.current.left = false; if (e.key === "ArrowRight" || e.key === "d") inputRef.current.right = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, []);

  useEffect(() => {
    const onResize = () => {
      const c = canvasRef.current;
      if (!c) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = c.getBoundingClientRect();
      c.width = rect.width * dpr;
      c.height = rect.height * dpr;
      c.getContext("2d")!.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;
      if (running) update(dt, now);
      render();
      rafRef.current = requestAnimationFrame(loop);
    };
    lastTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [running]);

  function update(dt: number, now: number) {
    const s = stateRef.current; if (!s) return;
    s.now = now;
    s.timeLeft -= dt;
    if (s.timeLeft <= 0) { s.timeLeft = 0; setRunning(false); onEnd(Math.floor(s.score), s.position); return; }
    if (s.multiplier > 1) { s.multiplierTimer -= dt; if (s.multiplierTimer <= 0) s.multiplier = 1; }
    s.effects = s.effects.filter((e: any) => { e.duration -= dt; return e.duration > 0; });
    let speedMul = 1, gripBoost = false;
    for (const e of s.effects) { if (e.type === "speed") speedMul *= e.mul; if (e.type === "grip") gripBoost = true; }
    const maxSpeed = CAR.baseMaxSpeed * speedMul;
    const car = s.car;
    let turn = 0;
    if (inputRef.current.left) turn -= 1;
    if (inputRef.current.right) turn += 1;
    const steerScale = Math.min(1, Math.abs(car.speed) / 1.5);
    car.angle += turn * CAR.turnRate * steerScale * (dt * 60);
    car.speed += CAR.accel * (dt * 60);
    if (car.speed > maxSpeed) car.speed = maxSpeed;
    car.x += Math.sin(car.angle) * car.speed * (dt * 60);
    car.y -= Math.cos(car.angle) * car.speed * (dt * 60);
    const onTrack = isOnTrack(car.x, car.y, s.track, TRACK_WIDTH / 2 + CAR.size.h / 2);
    if (!onTrack && !gripBoost) {
      car.speed *= Math.pow(CAR.offTrackDrag, dt * 60);
      if (Math.random() < 0.4) {
        s.particles.push({ x: car.x + (Math.random() - 0.5) * 20, y: car.y + (Math.random() - 0.5) * 20, vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5, life: 0.6, size: 4 + Math.random() * 4, color: "#C8E84A" });
      }
    }
    s.score += (car.speed / CAR.baseMaxSpeed) * 8 * dt * s.multiplier;

    for (const npc of s.npcs) {
      npc.distance += npc.speed * dt;
      npc.lateralOffset *= Math.pow(0.985, dt * 60);
      if (npc.distance < 0) {
        const sw = s.track[0], nw = s.track[1];
        const dx = nw.x - sw.x, dy = nw.y - sw.y;
        const len = Math.hypot(dx, dy) || 1;
        const ux = dx / len, uy = dy / len;
        const px = -uy, py = ux;
        npc.x = sw.x + ux * npc.distance + px * npc.lateralOffset;
        npc.y = sw.y + uy * npc.distance + py * npc.lateralOffset;
        npc.angle = Math.atan2(dx, -dy);
      } else {
        const pos = distanceToPosition(npc.distance, s.track, s.info);
        const segLen = pos.segLen || 1;
        const px = -pos.dy / segLen, py = pos.dx / segLen;
        npc.x = pos.x + px * npc.lateralOffset;
        npc.y = pos.y + py * npc.lateralOffset;
        npc.angle = pos.angle;
      }
    }

    for (const npc of s.npcs) {
      const dx = car.x - npc.x, dy = car.y - npc.y;
      const d = Math.hypot(dx, dy);
      if (d < 34 && d > 0.001) {
        const push = (34 - d) * 0.5;
        const nx = dx / d, ny = dy / d;
        car.x += nx * push; car.y += ny * push;
        car.speed *= 0.94;
        npc.lateralOffset -= nx * push * 0.4;
      }
    }

    s.camera.x += (car.x - s.camera.x) * 0.1;
    s.camera.y += (car.y - s.camera.y) * 0.1;

    for (const pu of s.powerUps) {
      if (!pu.active) { if (now > pu.respawnAt) pu.active = true; continue; }
      if (Math.hypot(car.x - pu.x, car.y - pu.y) < 30) {
        pu.active = false; pu.respawnAt = now + 4000;
        const def = POWERUPS[pu.type as PowerUpKey];
        s.effects.push({ ...def.effect });
        s.timeLeft = Math.min(RACE_DURATION + 30, s.timeLeft + def.timeBonus);
        s.multiplier = Math.min(8, s.multiplier + 1);
        s.multiplierTimer = 5;
        s.score += def.score * s.multiplier;
        for (let i = 0; i < 14; i++) {
          const a = Math.random() * Math.PI * 2;
          const v = 2 + Math.random() * 3;
          s.particles.push({ x: pu.x, y: pu.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.7, size: 4 + Math.random() * 4, color: def.color });
        }
        s.floatTexts.push({ x: pu.x, y: pu.y, text: `+${def.score * s.multiplier}`, color: def.color, life: 1.2, vy: -1 });
      }
    }

    s.particles = s.particles.filter((p: any) => { p.x += p.vx * dt * 60; p.y += p.vy * dt * 60; p.life -= dt; return p.life > 0; });
    s.floatTexts = s.floatTexts.filter((t: any) => { t.y += t.vy; t.life -= dt; return t.life > 0; });

    if (car.speed > CAR.baseMaxSpeed * 0.6 && Math.random() < 0.5) {
      const trailColor = s.effects.find((e: any) => e.type === "speed") ? POWERUPS.cherry.color : "#FFFFFF";
      s.particles.push({ x: car.x - Math.sin(car.angle) * 18 + (Math.random() - 0.5) * 8, y: car.y + Math.cos(car.angle) * 18 + (Math.random() - 0.5) * 8, vx: -Math.sin(car.angle) * 2, vy: Math.cos(car.angle) * 2, life: 0.3, size: 3, color: trailColor });
    }

    const playerT = projectToTrack(car.x, car.y, s.track, s.info);
    if (s.lastPlayerT > s.info.total * 0.7 && playerT < s.info.total * 0.3) s.playerLap++;
    s.lastPlayerT = playerT;
    s.playerProgress = s.playerLap * s.info.total + playerT;
    const allCars = [{ id: "player", progress: s.playerProgress }, ...s.npcs.map((n: any) => ({ id: n.gridIdx, progress: n.distance }))];
    allCars.sort((a, b) => b.progress - a.progress);
    s.position = allCars.findIndex(c => c.id === "player") + 1;
  }

  function render() {
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext("2d")!;
    const s = stateRef.current; if (!s) return;
    const w = c.clientWidth, h = c.clientHeight;
    ctx.fillStyle = HYPE_GREEN;
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2 - s.camera.x, h / 2 - s.camera.y);
    ctx.shadowColor = "rgba(0,0,0,0.25)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    drawStartGrid(ctx, s.track);
    drawTrack(ctx, s.track, TRACK_WIDTH);
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    drawGridMarkings(ctx, s.track);
    ctx.beginPath();
    ctx.moveTo(s.track[0].x, s.track[0].y);
    for (let i = 1; i < s.track.length; i++) ctx.lineTo(s.track[i].x, s.track[i].y);
    ctx.closePath();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.setLineDash([22, 30]);
    ctx.lineDashOffset = -(s.now / 30);
    ctx.stroke();
    ctx.setLineDash([]);
    drawFinishLine(ctx, s.track);
    for (const pu of s.powerUps) { if (pu.active) drawPowerUp(ctx, pu, s.now / 1000); }
    for (const p of s.particles) {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    }
    ctx.globalAlpha = 1;
    for (const t of s.floatTexts) {
      ctx.save();
      ctx.font = "italic 900 22px 'Russo One', sans-serif";
      ctx.textAlign = "center";
      ctx.globalAlpha = Math.min(1, t.life);
      ctx.fillStyle = HYPE_BLACK;
      ctx.fillText(t.text, t.x + 2, t.y + 2);
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, t.x, t.y);
      ctx.restore();
    }
    for (const npc of s.npcs) drawNpcCar(ctx, npc);
    drawPlayerCar(ctx, s.car, s.effects);
    ctx.restore();
    drawHud(ctx, w, h, s);
  }

  const onZone = (side: "left" | "right", on: boolean) => () => { inputRef.current[side] = on; };

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", touchAction: "none" }}>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      <div onPointerDown={onZone("left", true)} onPointerUp={onZone("left", false)} onPointerLeave={onZone("left", false)} onPointerCancel={onZone("left", false)} style={{ position: "absolute", left: 0, bottom: 0, width: "50%", height: "60%" }} />
      <div onPointerDown={onZone("right", true)} onPointerUp={onZone("right", false)} onPointerLeave={onZone("right", false)} onPointerCancel={onZone("right", false)} style={{ position: "absolute", right: 0, bottom: 0, width: "50%", height: "60%" }} />
      <div style={{ position: "absolute", left: 16, bottom: 32, pointerEvents: "none", opacity: 0.5 }}><div style={{ fontFamily: "Russo One", fontStyle: "italic", fontSize: 56, color: HYPE_BLACK, transform: "skewX(-10deg)" }}>◀</div></div>
      <div style={{ position: "absolute", right: 16, bottom: 32, pointerEvents: "none", opacity: 0.5 }}><div style={{ fontFamily: "Russo One", fontStyle: "italic", fontSize: 56, color: HYPE_BLACK, transform: "skewX(-10deg)" }}>▶</div></div>
      {countdown > 0 && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
          <div style={{ fontFamily: "Russo One, sans-serif", fontStyle: "italic", fontSize: "clamp(120px, 30vw, 220px)", color: HYPE_BLACK, textShadow: `8px 8px 0 ${HYPE_GREEN_DEEP}`, transform: "skewX(-10deg)", animation: "hype-pulse 0.8s ease-out" }}>{countdown}</div>
        </div>
      )}
      <button onClick={() => { setRunning(false); onQuit(); }} className="saira-italic" style={{ position: "absolute", top: 12, right: 12, padding: "8px 12px", background: HYPE_BLACK, color: HYPE_GREEN, fontSize: 14, letterSpacing: "0.05em", border: "none" }}>✕ QUIT</button>
    </div>
  );
}

function drawStartGrid(ctx: CanvasRenderingContext2D, track: any[]) {
  const start = track[0], next = track[1];
  const dx = next.x - start.x, dy = next.y - start.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  const px = -uy, py = ux;
  const totalRows = Math.ceil((NUM_NPCS + 1) / 2);
  const gridLength = GRID_SPACING * totalRows + 80;
  const gridHalfWidth = TRACK_WIDTH / 2;
  ctx.fillStyle = "#1A1A1A";
  ctx.beginPath();
  ctx.moveTo(start.x - ux * gridLength + px * gridHalfWidth, start.y - uy * gridLength + py * gridHalfWidth);
  ctx.lineTo(start.x - ux * gridLength - px * gridHalfWidth, start.y - uy * gridLength - py * gridHalfWidth);
  ctx.lineTo(start.x + ux * 8 - px * gridHalfWidth, start.y + uy * 8 - py * gridHalfWidth);
  ctx.lineTo(start.x + ux * 8 + px * gridHalfWidth, start.y + uy * 8 + py * gridHalfWidth);
  ctx.closePath();
  ctx.fill();
}

function drawGridMarkings(ctx: CanvasRenderingContext2D, track: any[]) {
  const start = track[0], next = track[1];
  const dx = next.x - start.x, dy = next.y - start.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  const px = -uy, py = ux;
  const angle = Math.atan2(dx, -dy);
  for (let i = 0; i < NUM_NPCS + 1; i++) {
    const row = Math.floor(i / 2);
    const side = i % 2 === 0 ? 1 : -1;
    const back = -GRID_SPACING * (row + 1);
    const lateral = side * GRID_LATERAL;
    const cx = start.x + ux * back + px * lateral;
    const cy = start.y + uy * back + py * lateral;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 2;
    const boxW = CAR.size.w + 12, boxH = CAR.size.h + 6;
    ctx.strokeRect(-boxW / 2, -boxH / 2, boxW, boxH);
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.font = "italic 900 11px 'Saira Condensed', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`P${i + 1}`, 0, -boxH / 2 - 9);
    ctx.restore();
  }
}

function drawTrack(ctx: CanvasRenderingContext2D, track: any[], width: number) {
  ctx.beginPath();
  ctx.moveTo(track[0].x, track[0].y);
  for (let i = 1; i < track.length; i++) ctx.lineTo(track[i].x, track[i].y);
  ctx.closePath();
  ctx.lineWidth = width + 14; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
  ctx.lineWidth = width; ctx.strokeStyle = "#1A1A1A"; ctx.stroke();
  ctx.lineWidth = width - 8; ctx.strokeStyle = "#202020"; ctx.stroke();
}

function drawFinishLine(ctx: CanvasRenderingContext2D, track: any[]) {
  const a = track[0], b = track[1];
  const dx = b.x - a.x, dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  const px = -uy, py = ux;
  const half = TRACK_WIDTH / 2;
  ctx.save();
  const sq = 14;
  for (let i = 0; i < 2; i++) {
    for (let j = -Math.floor(half / sq) - 1; j < Math.floor(half / sq) + 1; j++) {
      const cx = a.x + ux * (i * sq) + px * (j * sq);
      const cy = a.y + uy * (i * sq) + py * (j * sq);
      ctx.fillStyle = ((i + j) % 2 === 0) ? "#FFFFFF" : HYPE_BLACK;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.atan2(dx, -dy));
      ctx.fillRect(-sq / 2, -sq / 2, sq, sq);
      ctx.restore();
    }
  }
  ctx.restore();
}

function drawPowerUp(ctx: CanvasRenderingContext2D, pu: any, time: number) {
  const def = POWERUPS[pu.type as PowerUpKey];
  ctx.save();
  ctx.translate(pu.x, pu.y);
  const pulse = 1 + Math.sin(time * 5) * 0.15;
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 50 * pulse);
  grad.addColorStop(0, def.glow + "AA");
  grad.addColorStop(1, def.glow + "00");
  ctx.fillStyle = grad;
  ctx.fillRect(-50, -50, 100, 100);
  const bob = Math.sin(time * 3) * 3;
  ctx.translate(0, bob);
  const xScale = Math.abs(Math.cos(time * 1.5)) * 0.6 + 0.4;
  ctx.scale(xScale, 1);
  const cw = 18, ch = 32;
  ctx.fillStyle = "rgba(0,0,0,0.4)";
  ctx.fillRect(-cw / 2 + 2, ch / 2 - 2, cw, 4);
  ctx.fillStyle = HYPE_BLACK;
  ctx.fillRect(-cw / 2, -ch / 2, cw, ch);
  ctx.fillStyle = def.color;
  ctx.fillRect(-cw / 2 + 1, -ch / 2 + 6, cw - 2, ch - 12);
  ctx.save();
  ctx.beginPath();
  ctx.rect(-cw / 2 + 1, -ch / 2 + 6, cw - 2, ch - 12);
  ctx.clip();
  ctx.fillStyle = HYPE_BLACK;
  ctx.beginPath();
  ctx.moveTo(-cw / 2, ch / 4);
  ctx.lineTo(cw / 2, ch / 4 - 10);
  ctx.lineTo(cw / 2, ch / 2);
  ctx.lineTo(-cw / 2, ch / 2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#333";
  ctx.fillRect(-cw / 2, -ch / 2, cw, 5);
  ctx.fillStyle = "#666";
  ctx.fillRect(-cw / 2 + 2, -ch / 2 + 1, cw - 4, 2);
  ctx.restore();
}

function rRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  if ((ctx as any).roundRect) (ctx as any).roundRect(x, y, w, h, r);
  else { ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
}

function drawCarShape(ctx: CanvasRenderingContext2D, w: number, h: number, bodyColor: string, isPlayer: boolean, number?: string) {
  ctx.fillStyle = "rgba(0,0,0,0.45)"; rRect(ctx, -w / 2 + 1, -h / 2 + 2, w, h, 5); ctx.fill();
  ctx.fillStyle = HYPE_BLACK; rRect(ctx, -w / 2, -h / 2, w, h, 5); ctx.fill();
  ctx.fillStyle = bodyColor; rRect(ctx, -w / 2 + 2, -h / 2 + 2, w - 4, h - 4, 4); ctx.fill();
  ctx.save();
  rRect(ctx, -w / 2 + 2, -h / 2 + 2, w - 4, h - 4, 4); ctx.clip();
  ctx.fillStyle = HYPE_BLACK;
  ctx.beginPath();
  ctx.moveTo(-w / 2, h / 4); ctx.lineTo(w / 2, h / 4 - 8); ctx.lineTo(w / 2, h / 4 + 4); ctx.lineTo(-w / 2, h / 4 + 12);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.fillStyle = HYPE_BLACK; rRect(ctx, -w / 2 + 4, -h / 2 + 8, w - 8, 13, 2); ctx.fill();
  ctx.fillStyle = "rgba(150, 230, 255, 0.55)"; rRect(ctx, -w / 2 + 5, -h / 2 + 9, w - 10, 6, 1.5); ctx.fill();
  ctx.fillStyle = "#FFF";
  rRect(ctx, -w / 2 - 1, -h / 2 - 1, w + 2, 3, 1); ctx.fill();
  rRect(ctx, -w / 2 - 1, h / 2 - 2, w + 2, 3, 1); ctx.fill();
  ctx.fillStyle = "#181818";
  rRect(ctx, -w / 2 - 2, -h / 2 + 5, 2.5, 8, 1); ctx.fill();
  rRect(ctx, w / 2 - 0.5, -h / 2 + 5, 2.5, 8, 1); ctx.fill();
  rRect(ctx, -w / 2 - 2, h / 2 - 13, 2.5, 8, 1); ctx.fill();
  rRect(ctx, w / 2 - 0.5, h / 2 - 13, 2.5, 8, 1); ctx.fill();
  if (number && !isPlayer) {
    ctx.fillStyle = "#FFF";
    ctx.font = "italic 900 8px 'Russo One', sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(number, 0, h / 2 - 8);
  }
  if (isPlayer) {
    ctx.fillStyle = HYPE_BLACK;
    ctx.font = "italic 900 6px 'Russo One', sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("HYPE", 0, h / 2 - 8);
  }
}

function drawPlayerCar(ctx: CanvasRenderingContext2D, car: any, effects: any[]) {
  ctx.save();
  ctx.translate(car.x, car.y);
  ctx.rotate(car.angle);
  const w = CAR.size.w, h = CAR.size.h;
  const speedFx = effects.find(e => e.type === "speed");
  if (speedFx) {
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 36);
    const auraColor = speedFx.mul > 1.5 ? POWERUPS.cherry.glow : POWERUPS.mfp.glow;
    grad.addColorStop(0, auraColor + "AA"); grad.addColorStop(1, auraColor + "00");
    ctx.fillStyle = grad; ctx.fillRect(-36, -36, 72, 72);
  }
  const gripFx = effects.find(e => e.type === "grip");
  if (gripFx) {
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 30);
    grad.addColorStop(0, POWERUPS.citric.glow + "AA"); grad.addColorStop(1, POWERUPS.citric.glow + "00");
    ctx.fillStyle = grad; ctx.fillRect(-30, -30, 60, 60);
  }
  drawCarShape(ctx, w, h, HYPE_GREEN, true);
  ctx.restore();
}

function drawNpcCar(ctx: CanvasRenderingContext2D, npc: any) {
  ctx.save();
  ctx.translate(npc.x, npc.y);
  ctx.rotate(npc.angle);
  drawCarShape(ctx, CAR.size.w, CAR.size.h, npc.color, false, npc.name);
  ctx.restore();
}

function positionColor(pos: number) {
  if (pos === 1) return "#FFD700";
  if (pos === 2) return "#C0C0C0";
  if (pos === 3) return "#CD7F32";
  return HYPE_GREEN;
}

function drawHud(ctx: CanvasRenderingContext2D, w: number, h: number, s: any) {
  const pad = 10, barH = 8;
  const timePct = s.timeLeft / RACE_DURATION;
  ctx.fillStyle = HYPE_BLACK; ctx.fillRect(0, 0, w, barH);
  ctx.fillStyle = timePct < 0.2 ? POWERUPS.cherry.color : HYPE_GREEN;
  ctx.fillRect(0, 0, w * timePct, barH);

  ctx.fillStyle = HYPE_BLACK; ctx.fillRect(pad, barH + pad, 132, 60);
  ctx.fillStyle = HYPE_GREEN; ctx.fillRect(pad + 3, barH + pad + 3, 126, 54);
  ctx.font = "italic 900 14px 'Saira Condensed', sans-serif";
  ctx.textBaseline = "top";
  ctx.fillStyle = HYPE_BLACK;
  ctx.fillText("TIME", pad + 12, barH + pad + 6);
  ctx.font = "italic 900 40px 'Russo One', sans-serif";
  ctx.fillText(s.timeLeft.toFixed(1), pad + 12, barH + pad + 18);

  const sw = 180;
  ctx.fillStyle = HYPE_BLACK; ctx.fillRect(w - pad - sw, barH + pad, sw, 60);
  ctx.fillStyle = "#FFF"; ctx.fillRect(w - pad - sw + 3, barH + pad + 3, sw - 6, 54);
  ctx.font = "italic 900 14px 'Saira Condensed', sans-serif";
  ctx.fillStyle = HYPE_BLACK;
  ctx.fillText("SCORE", w - pad - sw + 12, barH + pad + 6);
  ctx.font = "italic 900 36px 'Russo One', sans-serif";
  ctx.fillText(Math.floor(s.score).toLocaleString(), w - pad - sw + 12, barH + pad + 22);

  const posW = 110;
  const posX = (w - posW) / 2;
  const posY = barH + pad;
  ctx.fillStyle = HYPE_BLACK; ctx.fillRect(posX, posY, posW, 60);
  ctx.fillStyle = positionColor(s.position);
  ctx.fillRect(posX + 3, posY + 3, posW - 6, 14);
  ctx.fillStyle = HYPE_BLACK;
  ctx.font = "italic 900 11px 'Saira Condensed', sans-serif";
  ctx.fillText("POSITION", posX + 12, posY + 5);
  ctx.fillStyle = "#FFF";
  ctx.font = "italic 900 36px 'Russo One', sans-serif";
  ctx.fillText(`P${s.position}`, posX + 12, posY + 22);
  ctx.fillStyle = HYPE_GREEN;
  ctx.font = "italic 900 14px 'Saira Condensed', sans-serif";
  ctx.fillText(`/ ${1 + s.npcs.length}`, posX + posW - 36, posY + 38);

  if (s.multiplier > 1) {
    const mx = w - pad - 70;
    const my = barH + pad + 60 + 8;
    ctx.fillStyle = POWERUPS.cherry.color;
    ctx.fillRect(mx, my, 70, 36);
    ctx.font = "italic 900 22px 'Russo One', sans-serif";
    ctx.fillStyle = "#FFF";
    ctx.fillText(`x${s.multiplier}`, mx + 12, my + 8);
  }

  const sbw = Math.min(w - 2 * pad, 360);
  const sbx = (w - sbw) / 2;
  const sby = h - 28;
  ctx.fillStyle = HYPE_BLACK; ctx.fillRect(sbx, sby, sbw, 14);
  const speedFrac = Math.min(1, s.car.speed / (CAR.baseMaxSpeed * 1.6));
  ctx.fillStyle = HYPE_GREEN;
  ctx.fillRect(sbx + 2, sby + 2, (sbw - 4) * speedFrac, 10);
  ctx.font = "italic 900 11px 'Saira Condensed', sans-serif";
  ctx.fillStyle = HYPE_GREEN;
  ctx.fillText("▶ SPEED", sbx, sby - 14);

  let efY = barH + pad + 60 + 50;
  for (const e of s.effects) {
    let label = "", color = HYPE_BLACK;
    if (e.type === "speed" && e.mul > 1.5) { label = "SURGE"; color = POWERUPS.cherry.color; }
    else if (e.type === "speed") { label = "TURBO"; color = POWERUPS.mfp.color; }
    else if (e.type === "grip") { label = "GRIP"; color = POWERUPS.citric.color; }
    ctx.fillStyle = color;
    ctx.fillRect(w - pad - 110, efY, 110, 22);
    ctx.font = "italic 900 14px 'Russo One', sans-serif";
    ctx.fillStyle = HYPE_BLACK;
    ctx.fillText(`${label} ${e.duration.toFixed(1)}s`, w - pad - 102, efY + 4);
    efY += 26;
  }
}

function GameOverScreen({ score, position, trackKey, leaderboard, onPersist, onRaceAgain, onTracks, onTitle }: any) {
  const router = useRouter();
  const [step, setStep] = useState<"score" | "signup" | "anonymous" | "confirmed">("score");
  const [email, setEmail] = useState("");
  const [agreed16, setAgreed16] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [letters, setLetters] = useState(["A", "A", "A"]);
  const [activeSlot, setActiveSlot] = useState(0);
  const trackName = trackKey ? TRACKS[trackKey as TrackKey]?.name : "";

  const cycle = (slot: number, dir: number) => {
    const next = [...letters];
    const code = next[slot].charCodeAt(0);
    let n = code + dir;
    if (n > 90) n = 65;
    if (n < 65) n = 90;
    next[slot] = String.fromCharCode(n);
    setLetters(next);
  };

  const submitSignup = () => {
    onPersist(letters.join(""));
    setStep("confirmed");
  };

  const submitAnon = () => {
    onPersist(letters.join(""));
    setStep("confirmed");
  };

  const isEmailValid = email.includes("@") && email.includes(".") && agreed16;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", padding: 16, position: "relative", overflow: "auto" }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.3, backgroundImage: `repeating-linear-gradient(45deg, transparent 0, transparent 18px, rgba(0,0,0,0.06) 18px, rgba(0,0,0,0.06) 19px)` }} />
      {step === "score" && (
        <>
          <div style={{ zIndex: 10, width: "100%", textAlign: "center", paddingTop: 8 }}>
            <div style={{ fontFamily: "Russo One, sans-serif", fontStyle: "italic", fontSize: "clamp(40px, 11vw, 80px)", color: HYPE_BLACK, transform: "skewX(-10deg)", display: "inline-block", textShadow: `4px 4px 0 ${HYPE_GREEN_DEEP}` }}>FINISH!</div>
            {trackName && <div className="saira-italic" style={{ fontSize: 16, color: HYPE_BLACK, opacity: 0.7, marginTop: 4 }}>▶ {trackName}</div>}
          </div>
          <div style={{ zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, marginTop: 16 }}>
            <div style={{ display: "flex", gap: 24, alignItems: "flex-end" }}>
              <div style={{ textAlign: "center" }}>
                <div className="saira-italic" style={{ fontSize: 14, color: HYPE_BLACK, opacity: 0.7 }}>POSITION</div>
                <div style={{ fontFamily: "Russo One, sans-serif", fontStyle: "italic", fontSize: "clamp(56px, 14vw, 100px)", color: positionColor(position), transform: "skewX(-10deg)", display: "inline-block", textShadow: `3px 3px 0 ${HYPE_BLACK}` }}>P{position}</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div className="saira-italic" style={{ fontSize: 14, color: HYPE_BLACK, opacity: 0.7 }}>SCORE</div>
                <div style={{ fontFamily: "Russo One, sans-serif", fontStyle: "italic", fontSize: "clamp(48px, 12vw, 88px)", color: HYPE_BLACK, transform: "skewX(-10deg)", display: "inline-block" }}>{score.toLocaleString()}</div>
              </div>
            </div>
          </div>
          <div style={{ zIndex: 10, marginTop: 24, width: "100%", maxWidth: 420, display: "flex", flexDirection: "column", gap: 8 }}>
            <button onClick={() => setStep("signup")} style={{ background: HYPE_BLACK, color: HYPE_GREEN, padding: "16px 24px", fontFamily: "Russo One, sans-serif", fontStyle: "italic", fontSize: 22, transform: "skewX(-10deg)", border: `4px solid ${HYPE_BLACK}`, boxShadow: `5px 5px 0 ${HYPE_GREEN_DEEP}` }}>▶ SAVE YOUR PLACE</button>
            <button onClick={() => setStep("anonymous")} className="saira-italic" style={{ color: HYPE_BLACK, padding: 6, background: "transparent", border: "none", fontSize: 14 }}>Just enter initials, no email</button>
            <button onClick={onRaceAgain} className="saira-italic" style={{ color: HYPE_BLACK, padding: 6, background: "transparent", border: "none", fontSize: 14, opacity: 0.8 }}>Race again without saving</button>
          </div>
        </>
      )}

      {step === "signup" && (
        <div style={{ zIndex: 10, width: "100%", maxWidth: 460, marginTop: 16 }}>
          <div className="italic-russo" style={{ fontSize: 32, color: HYPE_BLACK, transform: "skewX(-10deg)", display: "inline-block" }}>SAVE YOUR SPOT</div>
          <div className="saira-italic" style={{ fontSize: 14, color: HYPE_BLACK, opacity: 0.8, marginTop: 4 }}>Get 20% off your first hype.com order. Be notified if your score gets beaten.</div>
          <div style={{ background: HYPE_BLACK, padding: 16, marginTop: 16 }}>
            <label style={{ display: "block", marginBottom: 12 }}>
              <span className="saira-italic" style={{ color: HYPE_GREEN, fontSize: 13, display: "block", marginBottom: 4 }}>EMAIL</span>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" style={{ width: "100%", padding: 10, fontSize: 16, fontFamily: "inherit", border: "none", background: "#FFF" }} />
            </label>
            <label style={{ display: "block", marginBottom: 8, color: "#FFF", fontSize: 13 }}>
              <input type="checkbox" checked={agreed16} onChange={e => setAgreed16(e.target.checked)} style={{ marginRight: 8 }} />
              I confirm I am 16 or older
            </label>
            <label style={{ display: "block", marginBottom: 12, color: "#FFF", fontSize: 13 }}>
              <input type="checkbox" checked={marketingConsent} onChange={e => setMarketingConsent(e.target.checked)} style={{ marginRight: 8 }} />
              Send me Hype updates and offers (optional)
            </label>
            <div className="saira-italic" style={{ color: HYPE_GREEN, fontSize: 13, marginBottom: 12 }}>YOUR LEADERBOARD INITIALS</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
              {letters.map((l, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <button onClick={() => { setActiveSlot(i); cycle(i, 1); }} style={{ background: HYPE_GREEN, color: HYPE_BLACK, padding: 4, border: "none" }}><ChevronUp size={16} /></button>
                  <div onClick={() => setActiveSlot(i)} style={{ width: 40, height: 50, background: activeSlot === i ? HYPE_GREEN : "#222", color: activeSlot === i ? HYPE_BLACK : HYPE_GREEN, fontFamily: "Russo One", fontStyle: "italic", fontSize: 32, display: "flex", alignItems: "center", justifyContent: "center", transform: "skewX(-10deg)", cursor: "pointer" }}>{l}</div>
                  <button onClick={() => { setActiveSlot(i); cycle(i, -1); }} style={{ background: HYPE_GREEN, color: HYPE_BLACK, padding: 4, border: "none" }}><ChevronDown size={16} /></button>
                </div>
              ))}
            </div>
            <button onClick={submitSignup} disabled={!isEmailValid} style={{ width: "100%", background: isEmailValid ? HYPE_GREEN : "#444", color: HYPE_BLACK, padding: "12px 20px", fontFamily: "Russo One, sans-serif", fontStyle: "italic", fontSize: 20, transform: "skewX(-10deg)", border: "none", opacity: isEmailValid ? 1 : 0.6 }}>CLAIM MY SPOT ▶</button>
            <div style={{ color: "#888", fontSize: 11, marginTop: 8, fontStyle: "italic" }}>Prototype demo — no email is actually captured. Numbers shown are illustrative.</div>
          </div>
          <button onClick={() => setStep("score")} className="saira-italic" style={{ color: HYPE_BLACK, padding: 8, background: "transparent", border: "none", fontSize: 14, marginTop: 8 }}>← Back</button>
        </div>
      )}

      {step === "anonymous" && (
        <div style={{ zIndex: 10, width: "100%", maxWidth: 420, marginTop: 32, textAlign: "center" }}>
          <div className="italic-russo" style={{ fontSize: 28, color: HYPE_BLACK, transform: "skewX(-10deg)", display: "inline-block" }}>ENTER INITIALS</div>
          <div style={{ display: "flex", gap: 12, marginTop: 16, justifyContent: "center" }}>
            {letters.map((l, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <button onClick={() => { setActiveSlot(i); cycle(i, 1); }} style={{ background: HYPE_BLACK, color: HYPE_GREEN, padding: 4, border: "none" }}><ChevronUp size={20} /></button>
                <div onClick={() => setActiveSlot(i)} style={{ width: 56, height: 64, background: activeSlot === i ? HYPE_BLACK : "rgba(0,0,0,0.15)", color: activeSlot === i ? HYPE_GREEN : HYPE_BLACK, fontFamily: "Russo One", fontStyle: "italic", fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center", transform: "skewX(-10deg)", cursor: "pointer" }}>{l}</div>
                <button onClick={() => { setActiveSlot(i); cycle(i, -1); }} style={{ background: HYPE_BLACK, color: HYPE_GREEN, padding: 4, border: "none" }}><ChevronDown size={20} /></button>
              </div>
            ))}
          </div>
          <button onClick={submitAnon} style={{ marginTop: 16, background: HYPE_BLACK, color: HYPE_GREEN, padding: "12px 28px", fontFamily: "Russo One", fontStyle: "italic", fontSize: 22, transform: "skewX(-10deg)", border: "none", boxShadow: `4px 4px 0 ${HYPE_GREEN_DEEP}` }}>SUBMIT ▶</button>
          <button onClick={() => setStep("score")} className="saira-italic" style={{ color: HYPE_BLACK, padding: 8, background: "transparent", border: "none", fontSize: 14, marginTop: 12, display: "block", margin: "12px auto 0" }}>← Back</button>
        </div>
      )}

      {step === "confirmed" && (
        <div style={{ zIndex: 10, width: "100%", maxWidth: 460, marginTop: 24, textAlign: "center" }}>
          <div className="italic-russo" style={{ fontSize: 36, color: HYPE_BLACK, transform: "skewX(-10deg)", display: "inline-block" }}>YOU&rsquo;RE IN!</div>
          <div className="saira-italic" style={{ fontSize: 16, color: HYPE_BLACK, marginTop: 8 }}>▶ WELCOME TO HYPE RACER</div>
          <div style={{ background: HYPE_BLACK, padding: 20, marginTop: 16 }}>
            <div className="saira-italic" style={{ color: HYPE_GREEN, fontSize: 13, letterSpacing: "0.06em" }}>YOUR DISCOUNT CODE</div>
            <div className="italic-russo" style={{ color: "#FFF", fontSize: 26, marginTop: 4, transform: "skewX(-10deg)", display: "inline-block" }}>HYPE20-RACER-X8K9</div>
            <div style={{ color: "#888", fontSize: 12, marginTop: 8, fontStyle: "italic" }}>Illustrative code — prototype only.</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 16 }}>
            <button onClick={() => router.push("/hub")} style={{ background: HYPE_BLACK, color: HYPE_GREEN, padding: "14px 24px", fontFamily: "Russo One", fontStyle: "italic", fontSize: 20, transform: "skewX(-10deg)", border: "none", boxShadow: `5px 5px 0 ${HYPE_GREEN_DEEP}` }}>▶ GO TO HUB</button>
            <button onClick={onRaceAgain} className="saira-italic" style={{ color: HYPE_BLACK, padding: 6, background: "transparent", border: "none", fontSize: 15 }}>Race again</button>
            <button onClick={onTracks} className="saira-italic" style={{ color: HYPE_BLACK, padding: 6, background: "transparent", border: "none", fontSize: 14, opacity: 0.7 }}>Choose track</button>
          </div>
        </div>
      )}
    </div>
  );
}
